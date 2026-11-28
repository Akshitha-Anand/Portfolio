import { Resend } from "resend";

export interface ContactEmailPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  submissionId: string;
  submittedAt: string;
}

export interface EmailSendResult {
  sent: boolean;
  providerId?: string;
  error?: string;
  missingConfig?: boolean;
}

export function getEmailConfigStatus(): {
  configured: boolean;
  missing: string[];
} {
  const missing: string[] = [];
  if (!process.env.RESEND_API_KEY?.trim()) missing.push("RESEND_API_KEY");
  if (!process.env.CONTACT_FROM_EMAIL?.trim()) missing.push("CONTACT_FROM_EMAIL");
  if (!process.env.CONTACT_TO_EMAIL?.trim()) missing.push("CONTACT_TO_EMAIL");
  return {
    configured: missing.length === 0,
    missing,
  };
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendContactNotificationEmail(
  payload: ContactEmailPayload
): Promise<EmailSendResult> {
  const status = getEmailConfigStatus();
  if (!status.configured) {
    return {
      sent: false,
      missingConfig: true,
      error: `Email provider not configured. Missing: ${status.missing.join(", ")}`,
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY!.trim());
  const fromEmail = process.env.CONTACT_FROM_EMAIL!.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL!.trim();

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: payload.email,
      subject: `[Portfolio Contact] ${payload.subject}`,
      text: [
        `New portfolio contact message`,
        ``,
        `Name: ${payload.fullName}`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        `Submitted At: ${payload.submittedAt}`,
        `Submission ID: ${payload.submissionId}`,
        ``,
        `Message:`,
        payload.message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #090d16; color: #f8fafc; padding: 24px; border-radius: 12px; border: 1px solid #1e293b;">
          <h2 style="color: #00d2ff; margin-top: 0;">New Portfolio Contact Message</h2>
          <p style="margin: 6px 0;"><strong>From:</strong> ${escapeHtml(payload.fullName)} (${escapeHtml(payload.email)})</p>
          <p style="margin: 6px 0;"><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
          <p style="margin: 6px 0; color: #94a3b8; font-size: 12px;">Submitted: ${escapeHtml(payload.submittedAt)} | ID: ${escapeHtml(payload.submissionId)}</p>
          <hr style="border: none; border-top: 1px solid #1e293b; margin: 16px 0;" />
          <div style="white-space: pre-wrap; line-height: 1.6; color: #e2e8f0;">${escapeHtml(payload.message)}</div>
        </div>
      `,
    });

    if (error) {
      return {
        sent: false,
        error: error.message || "Resend API returned an error.",
      };
    }

    return {
      sent: true,
      providerId: data?.id,
    };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Unexpected email delivery failure.",
    };
  }
}
