import { NextResponse } from "next/server";
import { getLlmConfigStatus } from "@/services/ai/llm";

export const runtime = "nodejs";

export async function GET() {
  const llm = getLlmConfigStatus();
  const mlConfigured = Boolean(process.env.ML_SERVICE_URL?.trim());

  return NextResponse.json({
    ok: true,
    llmConfigured: llm.configured,
    llmProvider: llm.provider,
    mlConfigured,
  });
}
