import crypto from "crypto";

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateEntry>();
const duplicateStore = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const existing = rateLimitStore.get(clientKey);

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  return { allowed: true };
}

export function computeSubmissionHash(
  email: string,
  subject: string,
  message: string
): string {
  return crypto
    .createHash("sha256")
    .update(`${email.toLowerCase()}|${subject.toLowerCase()}|${message.toLowerCase()}`)
    .digest("hex");
}

export function hasRecentDuplicateInMemory(hash: string): boolean {
  const now = Date.now();
  const expiresAt = duplicateStore.get(hash);
  if (expiresAt && now < expiresAt) {
    return true;
  }
  if (expiresAt && now >= expiresAt) {
    duplicateStore.delete(hash);
  }
  return false;
}

export function recordSubmissionInMemory(hash: string): void {
  duplicateStore.set(hash, Date.now() + DUPLICATE_WINDOW_MS);
}
