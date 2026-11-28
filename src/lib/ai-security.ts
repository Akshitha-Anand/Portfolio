interface RateEntry {
  count: number;
  resetAt: number;
}

const aiRateStore = new Map<string, RateEntry>();
const AI_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const AI_MAX_REQUESTS = 15;

export function checkAiRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const existing = aiRateStore.get(clientKey);

  if (!existing || now > existing.resetAt) {
    aiRateStore.set(clientKey, { count: 1, resetAt: now + AI_WINDOW_MS });
    return { allowed: true };
  }

  if (existing.count >= AI_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  return { allowed: true };
}

export function getClientIpFromHeaders(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}
