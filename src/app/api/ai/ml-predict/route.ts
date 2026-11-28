import { NextRequest, NextResponse } from "next/server";
import { checkAiRateLimit, getClientIpFromHeaders } from "@/lib/ai-security";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const clientIp = getClientIpFromHeaders(req.headers);
  const rate = checkAiRateLimit(`ml-predict:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit reached. Please retry in ${rate.retryAfterSeconds ?? 60}s.`,
      },
      { status: 429 }
    );
  }

  const mlServiceUrl = process.env.ML_SERVICE_URL?.trim();
  if (!mlServiceUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Machine Learning prediction service is not connected yet. Set ML_SERVICE_URL (e.g. FastAPI endpoint) in .env.local and supply the trained model artifact.",
      },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, configured: true, error: "Invalid prediction payload." },
      { status: 400 }
    );
  }

  try {
    const upstream = await fetch(mlServiceUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await upstream.json().catch(() => null);
    if (!upstream.ok || !data) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: `ML service returned HTTP ${upstream.status}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      prediction: data,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Unable to reach the configured FastAPI ML service.",
      },
      { status: 502 }
    );
  }
}
