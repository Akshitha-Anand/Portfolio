export type LlmProvider = "gemini" | "openai" | "none";

export function getLlmConfigStatus(): {
  configured: boolean;
  provider: LlmProvider;
} {
  if (process.env.GEMINI_API_KEY?.trim()) {
    return { configured: true, provider: "gemini" };
  }
  if (process.env.OPENAI_API_KEY?.trim()) {
    return { configured: true, provider: "openai" };
  }
  return { configured: false, provider: "none" };
}

export async function generateLlmResponse(params: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  timeoutMs?: number;
}): Promise<{ ok: boolean; text?: string; provider: LlmProvider; error?: string }> {
  const status = getLlmConfigStatus();
  if (!status.configured) {
    return {
      ok: false,
      provider: "none",
      error: "No server-side LLM API key configured (GEMINI_API_KEY or OPENAI_API_KEY).",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), params.timeoutMs ?? 15000);

  if (status.provider === "gemini") {
    const apiKey = process.env.GEMINI_API_KEY!.trim();
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: params.systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: params.userPrompt }] }],
            generationConfig: {
              temperature: params.temperature ?? 0.2,
              maxOutputTokens: 900,
            },
          }),
        }
      );

      if (!res.ok) {
        return {
          ok: false,
          provider: "gemini",
          error: `Gemini API returned HTTP ${res.status}.`,
        };
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text || "")
          .join("")
          .trim() || "";

      if (!text) {
        return {
          ok: false,
          provider: "gemini",
          error: "Gemini API returned an empty response.",
        };
      }

      return { ok: true, text, provider: "gemini" };
    } catch (err) {
      return {
        ok: false,
        provider: "gemini",
        error:
          err instanceof Error && err.name === "AbortError"
            ? "Gemini API request timed out."
            : "Failed to reach Gemini API.",
      };
    } finally {
      clearTimeout(timeout);
    }
  }

  // OpenAI provider
  const openAiKey = process.env.OPENAI_API_KEY!.trim();
  const openAiModel = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: openAiModel,
        temperature: params.temperature ?? 0.2,
        max_tokens: 900,
        messages: [
          { role: "system", content: params.systemPrompt },
          { role: "user", content: params.userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        provider: "openai",
        error: `OpenAI API returned HTTP ${res.status}.`,
      };
    }

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim() || "";
    if (!text) {
      return {
        ok: false,
        provider: "openai",
        error: "OpenAI API returned an empty response.",
      };
    }

    return { ok: true, text, provider: "openai" };
  } catch (err) {
    return {
      ok: false,
      provider: "openai",
      error:
        err instanceof Error && err.name === "AbortError"
          ? "OpenAI API request timed out."
          : "Failed to reach OpenAI API.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
