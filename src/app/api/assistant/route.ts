import { NextRequest, NextResponse } from "next/server";
import { checkAiRateLimit, getClientIpFromHeaders } from "@/lib/ai-security";
import { sanitizeText } from "@/lib/contact-security";
import {
  answerPortfolioQuestion,
  buildVerifiedPortfolioContext,
} from "@/services/ai/assistant";
import { generateLlmResponse, getLlmConfigStatus } from "@/services/ai/llm";

export const runtime = "nodejs";

interface HistoryTurn {
  role: "user" | "assistant";
  text: string;
}

export async function POST(req: NextRequest) {
  const clientIp = getClientIpFromHeaders(req.headers);
  const rate = checkAiRateLimit(`assistant:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit reached. Please retry in ${rate.retryAfterSeconds ?? 60}s.`,
      },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  const body = await req.json().catch(() => null);
  const question = sanitizeText(
    body && typeof body === "object" ? (body as Record<string, unknown>).question : "",
    600
  );

  if (question.length < 2) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please ask a question about Akshitha's experience, projects, or skills.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rawHistory =
    body && typeof body === "object" && Array.isArray((body as Record<string, unknown>).history)
      ? ((body as Record<string, unknown>).history as unknown[])
      : [];

  const sanitizedHistory: HistoryTurn[] = rawHistory
    .slice(-6)
    .filter(
      (item): item is { role: "user" | "assistant"; text: string } =>
        Boolean(item) &&
        typeof item === "object" &&
        ((item as HistoryTurn).role === "user" || (item as HistoryTurn).role === "assistant") &&
        typeof (item as HistoryTurn).text === "string"
    )
    .map((item) => ({
      role: item.role,
      text: sanitizeText(item.text, 500),
    }));

  const llmStatus = getLlmConfigStatus();
  let llmFallbackReason: string | undefined;

  if (llmStatus.configured) {
    const context = buildVerifiedPortfolioContext();
    const systemPrompt = [
      "You are Akshitha Anand's verified portfolio assistant.",
      "Answer ONLY using the verified JSON context provided below.",
      "Never invent achievements, metrics, dates, links, or technologies.",
      "If something is not in the context, state clearly that it has not been provided.",
      "Keep answers concise, factual, and recruiter-friendly.",
      `VERIFIED_PORTFOLIO_CONTEXT:\n${context}`,
    ].join("\n\n");

    const historyText =
      sanitizedHistory.length > 0
        ? `Recent conversation:\n${sanitizedHistory.map((h) => `${h.role}: ${h.text}`).join("\n")}\n\n`
        : "";

    const llmResult = await generateLlmResponse({
      systemPrompt,
      userPrompt: `${historyText}Current question: ${question}`,
      temperature: 0.15,
    });

    if (llmResult.ok && llmResult.text) {
      return NextResponse.json(
        {
          ok: true,
          answer: llmResult.text,
          mode: "llm-live",
          provider: llmResult.provider,
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    llmFallbackReason = llmResult.error || "Live LLM provider failed; answered via grounded local engine.";
  }

  const fallbackAnswer = answerPortfolioQuestion(question);
  return NextResponse.json(
    {
      ok: true,
      answer: fallbackAnswer,
      mode: "grounded-local",
      provider: "none",
      llmFallbackReason,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
