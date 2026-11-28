"use client";

import { FormEvent, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, MessageSquare, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";

interface FormStatus {
  type: "idle" | "loading" | "success" | "error";
  message: string;
}

/**
 * Contact section with client-side validation, aria-live status announcements,
 * full-height message textarea, static Send button with paper-plane launch animation,
 * and EmailJS delivery (with mailto fallback).
 */
export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const [launching, setLaunching] = useState(false);

  const triggerLaunch = () => {
    if (shouldReduceMotion) return;
    setLaunching(true);
    window.setTimeout(() => setLaunching(false), 900);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: "error", message: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus({
        type: "error",
        message: "Please write a brief message (at least 10 characters).",
      });
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    triggerLaunch();
    setStatus({ type: "loading", message: "Sending your message..." });

    if (!serviceId || !templateId || !publicKey || !formRef.current) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(`${trimmedMessage}\n\nReply to: ${trimmedEmail}`);
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: "success",
        message: "Opening your email client to send the message.",
      });
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      setStatus({
        type: "success",
        message: "Message sent! Thanks for reaching out — I will reply soon.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        message: `Could not send right now. Please email ${SITE_CONFIG.email} directly.`,
      });
    }
  };

  return (
    <SectionWrapper id="contact" ariaLabelledBy="contact-heading">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left: Direct channels */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="font-display heading-section mt-3 font-extrabold text-[var(--text)]"
            >
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Open to full-time Full Stack Java / Linux Administrator / React roles, internships, and
              freelance web projects. Drop a note or reach out directly.
            </p>
          </div>

          <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="card-surface flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 hover:border-[var(--accent)] sm:gap-4 sm:p-4"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[var(--text-muted)]">Email</p>
                <p className="truncate text-sm font-semibold text-[var(--text)]">
                  {SITE_CONFIG.email}
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 hover:border-[var(--accent)] sm:gap-4 sm:p-4"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[var(--text-muted)]">WhatsApp</p>
                <p className="text-sm font-semibold text-[var(--text)]">
                  {SITE_CONFIG.phone}
                </p>
              </div>
            </a>

            <div className="card-surface flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 sm:gap-4 sm:p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[var(--text-muted)]">Location</p>
                <p className="text-sm font-semibold text-[var(--text)]">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form (textarea extends down to right above the Send button) */}
        <div className="min-w-0 lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="card-surface flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-1 flex-col">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="subject"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role or project..."
                className="mt-2 min-h-[150px] w-full flex-1 resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {/* Accessible live region for form status */}
            <div aria-live="polite" className="mt-4 min-h-[1.5rem]">
              {status.message && (
                <p
                  className={`flex items-center gap-2 text-sm font-medium ${status.type === "error"
                    ? "text-rose-500"
                    : status.type === "success"
                      ? "text-emerald-500"
                      : "text-[var(--text-muted)]"
                    }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  {status.message}
                </p>
              )}
            </div>

            <div className="mt-3">
              <button
                type="submit"
                disabled={status.type === "loading"}
                className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-md shadow-[var(--accent)]/20 transition-opacity hover:opacity-90 disabled:opacity-75 sm:w-auto"
              >
                <motion.span
                  animate={
                    launching
                      ? { x: -24, opacity: 0 }
                      : { x: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.35, ease: "easeIn" }}
                >
                  {status.type === "loading" ? "Sending..." : "Send Message"}
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  animate={
                    launching
                      ? { x: 36, y: -26, rotate: -20, scale: 1.15, opacity: 0 }
                      : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center"
                >
                  <Send className="h-4 w-4" />
                </motion.span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
