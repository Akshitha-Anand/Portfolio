"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Bot,
  Code2,
  Cpu,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";

type LabTab = "assistant" | "code" | "ml";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
  mode?: string;
}

interface CodeAnalysis {
  explanation: string;
  logicBreakdown: string[];
  importantFunctions: string[];
  improvements: string[];
  complexity: string;
}

const SUGGESTED_QUESTIONS = [
  "What technologies does Akshitha work with?",
  "Tell me about her full-stack projects.",
  "What AI/ML experience does she have?",
  "What did she develop during her Hexaware internship?",
  "What kind of roles is she interested in?",
];

const INITIAL_CHAT: ChatMessage[] = [
  {
    role: "assistant",
    text: "Welcome to the AI Portfolio Assistant. Ask me anything about Akshitha's verified experience, projects, technical skills, education, or certifications.",
    mode: "verified-context",
  },
];

export default function AiLabSection() {
  const [activeTab, setActiveTab] = useState<LabTab>("assistant");
  const [llmConfigured, setLlmConfigured] = useState<boolean | null>(null);
  const [mlConfigured, setMlConfigured] = useState<boolean | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Assistant state
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, chatLoading]);

  // Code Intelligence state
  const [codeInput, setCodeInput] = useState("");
  const [codeLang, setCodeLang] = useState("TypeScript");
  const [codeLoading, setCodeLoading] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeAnalysis, setCodeAnalysis] = useState<CodeAnalysis | null>(null);

  // ML Playground state
  const [mlModelName, setMlModelName] = useState("ChemGuard Hazard Classifier");
  const [mlFeatureA, setMlFeatureA] = useState("");
  const [mlFeatureB, setMlFeatureB] = useState("");
  const [mlFeatureC, setMlFeatureC] = useState("");
  const [mlLoading, setMlLoading] = useState(false);
  const [mlError, setMlError] = useState<string | null>(null);
  const [mlResult, setMlResult] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    fetch("/api/ai/status")
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok) {
          setLlmConfigured(Boolean(data.llmConfigured));
          setMlConfigured(Boolean(data.mlConfigured));
        }
      })
      .catch(() => {
        setLlmConfigured(false);
        setMlConfigured(false);
      });
  }, []);

  const sendAssistantQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || chatLoading) return;

    setChatError(null);
    const nextHistory = messages.slice(-6).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setChatInput("");
    setChatLoading(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ question: trimmed, history: nextHistory }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || typeof data.answer !== "string") {
        setChatError(data.error || "Unable to fetch assistant response.");
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
          mode: data.llmFallbackReason
            ? `${data.mode} (LLM fallback)`
            : data.mode,
        },
      ]);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setChatError("Request timed out after 15 seconds. Please try again.");
      } else {
        setChatError("Network error while reaching the AI assistant.");
      }
    } finally {
      window.clearTimeout(timeout);
      setChatLoading(false);
    }
  };

  const handleAssistantSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendAssistantQuestion(chatInput);
  };

  const handleCodeAnalyze = async (e: FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    setCodeAnalysis(null);

    if (codeInput.trim().length < 8) {
      setCodeError("Please paste at least 8 characters of code to analyze.");
      return;
    }

    setCodeLoading(true);
    try {
      const res = await fetch("/api/ai/code-explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeInput, language: codeLang }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setCodeError(data.error || "Code analysis request failed.");
        return;
      }
      setCodeAnalysis(data.analysis);
    } catch {
      setCodeError("Network error while reaching the Code Intelligence API.");
    } finally {
      setCodeLoading(false);
    }
  };

  const handleMlPredict = async (e: FormEvent) => {
    e.preventDefault();
    setMlError(null);
    setMlResult(null);

    if (!mlFeatureA.trim() || !mlFeatureB.trim()) {
      setMlError("Please enter valid model input values.");
      return;
    }

    setMlLoading(true);
    try {
      const res = await fetch("/api/ai/ml-predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          modelName: mlModelName,
          inputs: {
            featureA: mlFeatureA.trim(),
            featureB: mlFeatureB.trim(),
            featureC: mlFeatureC.trim(),
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setMlError(data.error || "ML prediction request failed.");
        return;
      }
      setMlResult(data.prediction);
    } catch {
      setMlError("Network error while reaching the ML prediction endpoint.");
    } finally {
      setMlLoading(false);
    }
  };

  return (
    <section id="ai-lab" className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      {/* Subtle Neural Network SVG Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-12 -z-10 h-64 overflow-hidden rounded-3xl opacity-30"
      >
        <svg viewBox="0 0 800 200" className="h-full w-full">
          <line x1="80" y1="50" x2="260" y2="130" stroke="#00d2ff" strokeWidth="0.8" />
          <line x1="260" y1="130" x2="480" y2="45" stroke="#2563eb" strokeWidth="0.8" />
          <line x1="480" y1="45" x2="700" y2="140" stroke="#00d2ff" strokeWidth="0.8" />
          <circle cx="80" cy="50" r="3" fill="#00d2ff" />
          <circle cx="260" cy="130" r="3" fill="#38bdf8" />
          <circle cx="480" cy="45" r="3" fill="#00d2ff" />
          <circle cx="700" cy="140" r="3" fill="#2563eb" />
        </svg>
      </div>

      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
            <Terminal className="h-3.5 w-3.5" />
            AI Engineering Laboratory
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Beyond Traditional Software.{" "}
            <span className="bg-gradient-to-r from-sky-200 to-electric-500 bg-clip-text text-transparent">
              Into Intelligent Systems.
            </span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Interactive server-side AI demonstrations with transparent integration
            status, input validation, and rate limiting.
          </p>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-2 text-[11px] font-mono">
          <span
            className={`rounded-full border px-3 py-1 ${
              llmConfigured
                ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                : "border-amber-500/35 bg-amber-500/10 text-amber-300"
            }`}
          >
            LLM API: {llmConfigured === null ? "Checking..." : llmConfigured ? "Configured" : "Unconfigured (Grounded Local Active)"}
          </span>
          <span
            className={`rounded-full border px-3 py-1 ${
              mlConfigured
                ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                : "border-slate-700 bg-obsidian-900 text-slate-400"
            }`}
          >
            FastAPI ML: {mlConfigured === null ? "Checking..." : mlConfigured ? "Connected" : "Awaiting ML_SERVICE_URL"}
          </span>
        </div>
      </div>

      {/* Lab Tabs */}
      <div role="tablist" aria-label="AI Lab modules" className="mb-6 flex flex-wrap gap-2.5">
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === "assistant"}
          onClick={() => setActiveTab("assistant")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === "assistant"
              ? "border border-electric-500 bg-electric-600/25 text-white shadow-electric-glow"
              : "border border-slate-700/80 bg-obsidian-900/75 text-slate-300 hover:border-electric-500/40"
          }`}
        >
          <Bot className="h-4 w-4 text-electric-400" />
          1. AI Portfolio Assistant
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === "code"}
          onClick={() => setActiveTab("code")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === "code"
              ? "border border-electric-500 bg-electric-600/25 text-white shadow-electric-glow"
              : "border border-slate-700/80 bg-obsidian-900/75 text-slate-300 hover:border-electric-500/40"
          }`}
        >
          <Code2 className="h-4 w-4 text-electric-400" />
          2. Code Intelligence
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={activeTab === "ml"}
          onClick={() => setActiveTab("ml")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === "ml"
              ? "border border-electric-500 bg-electric-600/25 text-white shadow-electric-glow"
              : "border border-slate-700/80 bg-obsidian-900/75 text-slate-300 hover:border-electric-500/40"
          }`}
        >
          <Cpu className="h-4 w-4 text-electric-400" />
          3. ML Playground
        </button>
      </div>

      {/* Tab 1: AI Portfolio Assistant */}
      {activeTab === "assistant" && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="obsidian-card rounded-3xl p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-electric-400" />
              <h3 className="font-display text-base font-semibold text-white">
                Verified Profile Assistant
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setMessages(INITIAL_CHAT);
                setChatError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-obsidian-950/70 px-3 py-1.5 text-xs text-slate-300 transition hover:border-electric-500/50 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Conversation
            </button>
          </div>

          {/* Suggested Questions */}
          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendAssistantQuestion(q)}
                disabled={chatLoading}
                className="rounded-xl border border-electric-500/25 bg-obsidian-950/75 px-3 py-1.5 text-left text-xs text-sky-200 transition hover:border-electric-500/60 hover:text-white disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Conversation History */}
          <div
            ref={chatScrollRef}
            className="mt-5 h-72 space-y-3 overflow-y-auto rounded-2xl border border-slate-800/90 bg-obsidian-950/70 p-4"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`whitespace-pre-line rounded-xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                  msg.role === "user"
                    ? "ml-auto max-w-[85%] bg-electric-600/25 text-white"
                    : "mr-auto max-w-[90%] border border-slate-800 bg-obsidian-900/90 text-slate-200"
                }`}
              >
                {msg.text}
                {msg.mode && msg.role === "assistant" && (
                  <p className="mt-2 font-mono text-[10px] text-slate-500">
                    source: {msg.mode}
                  </p>
                )}
              </div>
            ))}
            {chatLoading && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-obsidian-900/90 px-4 py-2.5 text-xs text-electric-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-electric-500" />
                Analyzing verified portfolio context...
              </div>
            )}
          </div>

          {chatError && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{chatError}</span>
            </div>
          )}

          <form onSubmit={handleAssistantSubmit} className="mt-4 flex gap-2.5">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about Akshitha's experience, projects, or skills..."
              className="flex-1 rounded-xl border border-slate-700/80 bg-obsidian-950/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-electric-500"
            />
            <button
              type="submit"
              disabled={chatLoading}
              className="electric-glow inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              Ask
            </button>
          </form>
        </motion.div>
      )}

      {/* Tab 2: Code Intelligence */}
      {activeTab === "code" && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="obsidian-card rounded-3xl p-5 sm:p-7"
        >
          <form onSubmit={handleCodeAnalyze} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  AI Code Explanation &amp; Review
                </h3>
                <p className="text-xs text-slate-400">
                  Requires server-side <code>GEMINI_API_KEY</code> or{" "}
                  <code>OPENAI_API_KEY</code>.
                </p>
              </div>

              <select
                aria-label="Code language"
                value={codeLang}
                onChange={(e) => setCodeLang(e.target.value)}
                className="rounded-xl border border-slate-700/80 bg-obsidian-950 px-3 py-1.5 font-mono text-xs text-slate-200 outline-none focus:border-electric-500"
              >
                <option value="TypeScript">TypeScript</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
              </select>
            </div>

            <textarea
              rows={7}
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Paste a function, algorithm, or React component here..."
              className="w-full rounded-2xl border border-slate-700/80 bg-obsidian-950/90 p-4 font-mono text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-electric-500"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={codeLoading}
                className="electric-glow inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950 disabled:opacity-50"
              >
                <Code2 className="h-4 w-4" />
                {codeLoading ? "Analyzing..." : "Explain Code"}
              </button>
            </div>
          </form>

          {codeError && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{codeError}</span>
            </div>
          )}

          {codeAnalysis && (
            <div className="mt-6 space-y-4 rounded-2xl border border-electric-500/25 bg-obsidian-950/80 p-5 text-xs text-slate-300 sm:text-sm">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-electric-400">
                  Explanation
                </h4>
                <p className="mt-1.5">{codeAnalysis.explanation}</p>
              </div>
              {codeAnalysis.logicBreakdown.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-electric-400">
                    Logic Breakdown
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    {codeAnalysis.logicBreakdown.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              )}
              {codeAnalysis.importantFunctions.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-electric-400">
                    Important Functions
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    {codeAnalysis.importantFunctions.map((fn, i) => (
                      <li key={i}>{fn}</li>
                    ))}
                  </ul>
                </div>
              )}
              {codeAnalysis.improvements.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-electric-400">
                    Potential Improvements
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    {codeAnalysis.improvements.map((imp, i) => (
                      <li key={i}>{imp}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-electric-400">
                  Complexity Discussion
                </h4>
                <p className="mt-1.5">{codeAnalysis.complexity}</p>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Tab 3: Machine Learning Playground */}
      {activeTab === "ml" && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="obsidian-card rounded-3xl p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                ML Inference Playground
              </h3>
              <p className="text-xs text-slate-400">
                Connects directly to a Python FastAPI model endpoint via{" "}
                <code>ML_SERVICE_URL</code> — never displays fabricated predictions.
              </p>
            </div>
          </div>

          <form onSubmit={handleMlPredict} className="mt-5 space-y-4">
            <div>
              <label htmlFor="ml-model" className="block text-xs font-medium text-slate-300">
                Target Model Service
              </label>
              <select
                id="ml-model"
                value={mlModelName}
                onChange={(e) => setMlModelName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-electric-500"
              >
                <option value="ChemGuard Hazard Classifier">
                  ChemGuard Hazard Classifier (FastAPI)
                </option>
                <option value="Environmental Waste Predictor">
                  Environmental Waste Predictor (FastAPI)
                </option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="ml-f1" className="block text-xs font-medium text-slate-300">
                  Input Feature 1
                </label>
                <input
                  id="ml-f1"
                  type="text"
                  value={mlFeatureA}
                  onChange={(e) => setMlFeatureA(e.target.value)}
                  placeholder="Numeric or categorical value"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950/85 px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-electric-500"
                />
              </div>
              <div>
                <label htmlFor="ml-f2" className="block text-xs font-medium text-slate-300">
                  Input Feature 2
                </label>
                <input
                  id="ml-f2"
                  type="text"
                  value={mlFeatureB}
                  onChange={(e) => setMlFeatureB(e.target.value)}
                  placeholder="Numeric or categorical value"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950/85 px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-electric-500"
                />
              </div>
              <div>
                <label htmlFor="ml-f3" className="block text-xs font-medium text-slate-300">
                  Input Feature 3 (Optional)
                </label>
                <input
                  id="ml-f3"
                  type="text"
                  value={mlFeatureC}
                  onChange={(e) => setMlFeatureC(e.target.value)}
                  placeholder="Optional parameter"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950/85 px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-electric-500"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={mlLoading}
                className="electric-glow inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950 disabled:opacity-50"
              >
                <Cpu className="h-4 w-4" />
                {mlLoading ? "Running Inference..." : "Submit Prediction Request"}
              </button>
            </div>
          </form>

          {mlError && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{mlError}</span>
            </div>
          )}

          {mlResult && (
            <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-obsidian-950/80 p-4 font-mono text-xs text-emerald-200">
              <pre className="overflow-x-auto">{JSON.stringify(mlResult, null, 2)}</pre>
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
}
