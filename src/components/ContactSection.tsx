"use client";

import { FormEvent, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactSection() {
  const { contact, location } = PORTFOLIO_PROFILE;

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "warning" | "error";
    text: string;
  } | null>(null);

  const validateFrontend = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);

    if (!validateFrontend()) {
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.saved && data.emailSent) {
        setStatusBanner({
          type: "success",
          text:
            data.message ||
            "Thank you! Your message was saved in MongoDB and an email notification was sent.",
        });
        setForm(INITIAL_FORM);
        setFieldErrors({});
        return;
      }

      if (data.fieldErrors && typeof data.fieldErrors === "object") {
        setFieldErrors(data.fieldErrors);
      }

      if (data.saved && !data.emailSent) {
        setStatusBanner({
          type: "warning",
          text:
            data.error ||
            "Database persistence succeeded (your message is saved), but email notification failed. Please also reach out directly at akshithaanand.1306@gmail.com.",
        });
        return;
      }

      setStatusBanner({
        type: "error",
        text: data.error || "Failed to send message. Please try again or email directly.",
      });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setStatusBanner({
          type: "error",
          text: "Request timed out after 15 seconds. Please check your connection or email akshithaanand.1306@gmail.com directly.",
        });
      } else {
        setStatusBanner({
          type: "error",
          text: "Network error while sending your message. Please try again.",
        });
      }
    } finally {
      window.clearTimeout(timeout);
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-500">
          Connect
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Reach out for Software Development Engineer, Full-Stack, or AI/ML opportunities and collaborations.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Public Contact Info */}
        <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-2">
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-white">Contact Details</h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-electric-500/30 bg-electric-600/15 text-electric-400">
                  <User className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Name</p>
                  <p className="font-medium text-white">{contact.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-electric-500/30 bg-electric-600/15 text-electric-400">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <a
                    href={contact.phoneHref}
                    className="font-mono font-medium text-slate-200 transition hover:text-electric-400"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-electric-500/30 bg-electric-600/15 text-electric-400">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email</p>
                  <a
                    href={contact.emailHref}
                    className="break-all font-medium text-slate-200 transition hover:text-electric-400"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-electric-500/30 bg-electric-600/15 text-electric-400">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="font-medium text-slate-200">{location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800/90 pt-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              Profiles
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-obsidian-950/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-500/50 hover:text-electric-400"
              >
                <Linkedin className="h-4 w-4 text-electric-400" />
                LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-obsidian-950/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-electric-500/50 hover:text-electric-400"
              >
                <Github className="h-4 w-4 text-electric-400" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="obsidian-card rounded-2xl p-6 lg:col-span-3"
        >
          <h3 className="text-lg font-semibold text-white">Send a Message</h3>
          <p className="mt-1 text-xs text-slate-400">
            Messages are persisted securely and trigger an instant email notification.
          </p>

          {/* Honeypot field hidden from human visitors */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-xs font-medium text-slate-300">
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-electric-500"
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-electric-500"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="subject" className="block text-xs font-medium text-slate-300">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Role inquiry, collaboration, or project discussion"
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-electric-500"
            />
            {fieldErrors.subject && (
              <p className="mt-1 text-xs text-rose-400">{fieldErrors.subject}</p>
            )}
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="block text-xs font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your message here..."
              className="mt-1.5 w-full resize-y rounded-xl border border-slate-700/80 bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-electric-500"
            />
            {fieldErrors.message && (
              <p className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>
            )}
          </div>

          {statusBanner && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                statusBanner.type === "success"
                  ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                  : statusBanner.type === "warning"
                    ? "border-amber-500/35 bg-amber-500/10 text-amber-200"
                    : "border-rose-500/35 bg-rose-500/10 text-rose-200"
              }`}
            >
              {statusBanner.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{statusBanner.text}</span>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="electric-glow inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500 hover:text-obsidian-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
