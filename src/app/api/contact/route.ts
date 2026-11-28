import { NextRequest, NextResponse } from "next/server";
import {
  ContactSubmissionDocument,
  DEFAULT_COLLECTION_NAME,
  getMongoDb,
  isMongoConfigured,
  validateContactDocument,
} from "@/lib/db/mongodb";
import { sendContactNotificationEmail } from "@/lib/email";
import {
  checkRateLimit,
  computeSubmissionHash,
  hasRecentDuplicateInMemory,
  isValidEmail,
  recordSubmissionInMemory,
  sanitizeText,
} from "@/lib/contact-security";

export const runtime = "nodejs";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function jsonNoStore(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return jsonNoStore({ ok: false, error: "Invalid JSON request body." }, 400);
    }

    // Honeypot spam check: legitimate users leave `website` empty
    const honeypot = sanitizeText((body as Record<string, unknown>).website, 100);
    if (honeypot.length > 0) {
      return jsonNoStore({ ok: false, error: "Submission rejected." }, 400);
    }

    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return jsonNoStore(
        {
          ok: false,
          error: `Too many requests. Please try again in ${rateCheck.retryAfterSeconds ?? 60} seconds.`,
        },
        429
      );
    }

    const fullName = sanitizeText((body as Record<string, unknown>).fullName, 120);
    const email = sanitizeText((body as Record<string, unknown>).email, 160).toLowerCase();
    const subject = sanitizeText((body as Record<string, unknown>).subject, 200);
    const message = sanitizeText((body as Record<string, unknown>).message, 4000);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (subject.length < 3) {
      fieldErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (message.length < 10) {
      fieldErrors.message = "Please enter a message (at least 10 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return jsonNoStore(
        {
          ok: false,
          error: "Please fix the highlighted fields.",
          fieldErrors,
        },
        400
      );
    }

    const submissionHash = computeSubmissionHash(email, subject, message);
    if (hasRecentDuplicateInMemory(submissionHash)) {
      return jsonNoStore(
        {
          ok: false,
          saved: false,
          emailSent: false,
          error: "Duplicate submission detected. Your message was already received recently.",
        },
        409
      );
    }

    if (!isMongoConfigured()) {
      return jsonNoStore(
        {
          ok: false,
          saved: false,
          emailSent: false,
          error:
            "Contact backend database is not configured yet (MONGODB_URI missing). Please reach out directly via email or phone.",
        },
        503
      );
    }

    const db = await getMongoDb();
    const collection = db.collection<ContactSubmissionDocument>(DEFAULT_COLLECTION_NAME);

    // DB-level duplicate check within the last 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const existingDuplicate = await collection.findOne({
      submissionHash,
      createdAt: { $gte: fiveMinutesAgo },
    });

    if (existingDuplicate) {
      return jsonNoStore(
        {
          ok: false,
          error: "Duplicate submission detected. Your message was already saved recently.",
        },
        409
      );
    }

    const now = new Date();
    const doc: ContactSubmissionDocument = {
      fullName,
      email,
      subject,
      message,
      submissionHash,
      emailStatus: "pending",
      emailError: null,
      emailProviderId: null,
      retryCount: 0,
      createdAt: now,
      updatedAt: now,
      sentAt: null,
    };

    validateContactDocument(doc);

    const insertResult = await collection.insertOne(doc);
    const submissionId = insertResult.insertedId.toString();
    recordSubmissionInMemory(submissionHash);

    const emailResult = await sendContactNotificationEmail({
      fullName,
      email,
      subject,
      message,
      submissionId,
      submittedAt: now.toISOString(),
    });

    if (emailResult.sent) {
      await collection.updateOne(
        { _id: insertResult.insertedId },
        {
          $set: {
            emailStatus: "sent",
            emailProviderId: emailResult.providerId ?? null,
            emailError: null,
            sentAt: new Date(),
            updatedAt: new Date(),
          },
        }
      );

      return jsonNoStore(
        {
          ok: true,
          saved: true,
          emailSent: true,
          submissionId,
          message:
            "Thank you! Your message has been saved and an email notification has been sent.",
        },
        201
      );
    }

    await collection.updateOne(
      { _id: insertResult.insertedId },
      {
        $set: {
          emailStatus: "failed",
          emailError: emailResult.error ?? "Unknown email delivery failure.",
          updatedAt: new Date(),
        },
      }
    );

    return jsonNoStore(
      {
        ok: false,
        saved: true,
        emailSent: false,
        submissionId,
        error:
          "Your message was saved in the database, but the email notification could not be delivered. Please also feel free to email akshithaanand.1306@gmail.com directly.",
      },
      502
    );
  } catch (err) {
    console.error(
      "Contact API error:",
      err instanceof Error ? err.message : "Unexpected error"
    );
    return jsonNoStore(
      {
        ok: false,
        saved: false,
        emailSent: false,
        error: "An unexpected server error occurred while processing your message.",
      },
      500
    );
  }
}
