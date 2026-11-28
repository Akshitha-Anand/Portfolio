import { NextRequest, NextResponse } from "next/server";
import { checkAiRateLimit, getClientIpFromHeaders } from "@/lib/ai-security";
import { sanitizeText } from "@/lib/contact-security";
import { generateLlmResponse, getLlmConfigStatus } from "@/services/ai/llm";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const clientIp = getClientIpFromHeaders(req.headers);
  const rate = checkAiRateLimit(`code-explain:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit reached. Please retry in ${rate.retryAfterSeconds ?? 60}s.`,
      },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const code = sanitizeText(
    body && typeof body === "object" ? (body as Record<string, unknown>).code : "",
    6000
  );
  const language = sanitizeText(
    body && typeof body === "object" ? (body as Record<string, unknown>).language : "",
    40
  );

  if (code.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Please paste a valid code snippet (at least 8 characters)." },
      { status: 400 }
    );
  }

  const llmStatus = getLlmConfigStatus();
  if (!llmStatus.configured) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Live AI Code Intelligence requires GEMINI_API_KEY or OPENAI_API_KEY in .env.local.",
      },
      { status: 503 }
    );
  }

  const systemPrompt = [
    "You are a senior software engineer analyzing a user-submitted code snippet.",
    "Respond ONLY with valid JSON matching this exact schema:",
    "{",
    '  "explanation": "Concise overview of what the code does",',
    '  "logicBreakdown": ["Step 1...", "Step 2..."],',
    '  "importantFunctions": ["fnName: role..."],',
    '  "improvements": ["Improvement 1..."],',
    '  "complexity": "Time and space complexity discussion"',
    "}",
    "Do not wrap the JSON in markdown fences.",
  ].join("\n");

  const userPrompt = `Language: ${language || "Auto-detect"}\n\nCode:\n${code}`;

  const result = await generateLlmResponse({
    systemPrompt,
    userPrompt,
    temperature: 0.2,
  });

  if (!result.ok || !result.text) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: result.error || "AI provider failed to analyze the code snippet.",
      },
      { status: 502 }
    );
  }

  try {
    const cleaned = result.text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    const parsed = JSON.parse(cleaned);
    return NextResponse.json({
      ok: true,
      configured: true,
      provider: result.provider,
      analysis: parsed,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      configured: true,
      provider: result.provider,
      analysis: {
        explanation: result.text,
        logicBreakdown: [],
        importantFunctions: [],
        improvements: [],
        complexity: "See explanation above.",
      },
    });
  }
}
