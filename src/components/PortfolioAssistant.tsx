"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, Bot, RotateCcw, Send, X } from "lucide-react";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
  mode?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    text: "Hi! I'm Akshitha's Portfolio Assistant. Ask me about her internships (Hexaware, Edunet Foundation, Oasis Infobyte, Drumbuffer Analytics), projects, skills, or contact details.",
    mode: "verified-context",
  },
];

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const askQuestion = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const history = messages.slice(-6).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ question: trimmed, history }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || typeof data.answer !== "string") {
        setErrorMsg(data.error || "Sorry, I could not process that question.");
        return;
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
          mode: data.mode,
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.name === "AbortError"
          ? "Request timed out. Please try again."
          : "Unable to reach the assistant right now."
      );
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="obsidian-card flex h-[430px] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-electric-500/35">
          <div className="flex items-center justify-between border-b border-slate-800 bg-obsidian-950/90 px-4 py-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-electric-500" />
              <span className="text-xs font-semibold tracking-wide text-white">
                AI Portfolio Assistant
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMessages(INITIAL_MESSAGES);
                  setErrorMsg(null);
                }}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`whitespace-pre-line rounded-xl px-3.5 py-2.5 leading-relaxed ${
                  msg.role === "user"
                    ? "ml-8 bg-electric-600/25 text-white"
                    : "mr-6 border border-slate-800 bg-obsidian-950/80 text-slate-200"
                }`}
              >
                {msg.text}
                {msg.mode && msg.role === "assistant" && (
                  <p className="mt-1.5 font-mono text-[10px] text-slate-500">
                    {msg.mode}
                  </p>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-obsidian-950/80 px-3 py-2 text-[11px] text-electric-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-electric-500" />
                Thinking...
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mx-3 mb-2 flex items-center gap-2 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-200">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form
            onSubmit={askQuestion}
            className="flex items-center gap-2 border-t border-slate-800 bg-obsidian-950/90 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Hexaware, projects..."
              className="flex-1 rounded-lg border border-slate-700/80 bg-obsidian-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-electric-500"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send question"
              className="rounded-lg bg-electric-600 p-2 text-white transition hover:bg-electric-500 hover:text-obsidian-950 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="electric-glow inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-obsidian-900/95 px-4 py-2.5 text-xs font-semibold text-electric-400 backdrop-blur-md transition hover:bg-electric-600 hover:text-white"
        >
          <Bot className="h-4 w-4" />
          Ask AI Assistant
        </button>
      )}
    </div>
  );
}
