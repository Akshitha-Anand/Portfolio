import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { DEFAULT_COLLECTION_NAME, getMongoDb, isMongoConfigured } from "@/lib/db/mongodb";
import { sendContactNotificationEmail } from "@/lib/email";

export const runtime = "nodejs";

function isAuthorized(req: NextRequest): { ok: boolean; reason?: string } {
  const secret = process.env.CONTACT_RETRY_SECRET?.trim();
  if (!secret) {
    return {
      ok: false,
      reason: "CONTACT_RETRY_SECRET is not configured on the server.",
    };
  }

  const authHeader = req.headers.get("authorization");
  const headerSecret = req.headers.get("x-retry-secret");
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;

  if (bearerToken === secret || headerSecret === secret) {
    return { ok: true };
  }

  return { ok: false, reason: "Unauthorized." };
}

export async function POST(req: NextRequest) {
  const auth = isAuthorized(req);
  if (!auth.ok) {
    const status = auth.reason?.includes("not configured") ? 503 : 401;
    return NextResponse.json({ ok: false, error: auth.reason }, { status });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const specificId =
      body && typeof body === "object" && typeof (body as Record<string, unknown>).submissionId === "string"
        ? (body as Record<string, unknown>).submissionId as string
        : null;

    const db = await getMongoDb();
    const collection = db.collection(DEFAULT_COLLECTION_NAME);

    const query: Record<string, unknown> = {
      emailStatus: "failed",
      retryCount: { $lt: 5 },
    };

    if (specificId && ObjectId.isValid(specificId)) {
      query._id = new ObjectId(specificId);
    }

    const failedMessages = await collection.find(query).limit(20).toArray();

    const results: Array<{
      submissionId: string;
      sent: boolean;
      error?: string;
    }> = [];

    for (const doc of failedMessages) {
      const submissionId = doc._id.toString();
      const sendResult = await sendContactNotificationEmail({
        fullName: String(doc.fullName || ""),
        email: String(doc.email || ""),
        subject: String(doc.subject || ""),
        message: String(doc.message || ""),
        submissionId,
        submittedAt:
          doc.createdAt instanceof Date
            ? doc.createdAt.toISOString()
            : new Date().toISOString(),
      });

      if (sendResult.sent) {
        await collection.updateOne(
          { _id: doc._id },
          {
            $set: {
              emailStatus: "sent",
              emailProviderId: sendResult.providerId ?? null,
              emailError: null,
              sentAt: new Date(),
              updatedAt: new Date(),
            },
            $inc: { retryCount: 1 },
          }
        );
        results.push({ submissionId, sent: true });
      } else {
        await collection.updateOne(
          { _id: doc._id },
          {
            $set: {
              emailError: sendResult.error ?? "Retry failed.",
              updatedAt: new Date(),
            },
            $inc: { retryCount: 1 },
          }
        );
        results.push({ submissionId, sent: false, error: sendResult.error });
      }
    }

    return NextResponse.json({
      ok: true,
      processed: results.length,
      results,
    });
  } catch (err) {
    console.error("Contact retry API error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to process retry queue." },
      { status: 500 }
    );
  }
}
