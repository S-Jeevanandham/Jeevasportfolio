"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, MessageSquare, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";

interface FormStatus {
  type: "idle" | "loading" | "success" | "error";
  message: string;
}

const DARK_TAIL_STOPS = [
  [224, 242, 254],
  [34, 211, 238],
  [129, 140, 248],
  [168, 85, 247],
  [253, 224, 71],
] as const;

const LIGHT_TAIL_STOPS = [
  [79, 70, 229],
  [124, 58, 237],
  [236, 72, 153],
  [245, 158, 11],
] as const;

function getTailColorAtProgress(t: number, dark: boolean): string {
  const stops = dark ? DARK_TAIL_STOPS : LIGHT_TAIL_STOPS;
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(Math.floor(scaled), stops.length - 2);
  const localT = scaled - idx;
  const c1 = stops[idx];
  const c2 = stops[idx + 1];
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * localT);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * localT);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * localT);
  return `rgb(${r}, ${g}, ${b})`;
}

function emitSkyStarTailParticle(
  x: number,
  y: number,
  headingRad: number,
  t: number,
  dark: boolean
) {
  const color = getTailColorAtProgress(t, dark);
  const tailOffset = 13;
  const originX = x - Math.cos(headingRad) * tailOffset + (Math.random() - 0.5) * 4;
  const originY = y - Math.sin(headingRad) * tailOffset + (Math.random() - 0.5) * 4;

  const driftAngle = headingRad + Math.PI + (Math.random() - 0.5) * 1.4;
  const driftDist = 10 + Math.random() * 18;
  const endX = originX + Math.cos(driftAngle) * driftDist;
  const endY = originY + Math.sin(driftAngle) * driftDist;

  const isStar = Math.random() < 0.34;
  const el = document.createElement("div");
  el.style.position = "fixed";
  el.style.left = "0";
  el.style.top = "0";
  el.style.pointerEvents = "none";
  el.style.willChange = "transform, opacity";

  if (isStar) {
    const size = 6 + Math.random() * 5;
    el.className = "blast-star";
    el.style.zIndex = "9993";
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.backgroundColor = color;
    el.style.filter = `drop-shadow(0 0 6px ${color})`;
    document.body.appendChild(el);

    const startRot = Math.random() * 45;
    const endRot = startRot + (Math.random() > 0.5 ? 90 : -90);
    const half = size / 2;

    const anim = el.animate(
      [
        {
          transform: `translate3d(${originX - half}px, ${originY - half}px, 0) scale(0.5) rotate(${startRot}deg)`,
          opacity: 1,
        },
        {
          transform: `translate3d(${(originX + endX) / 2 - half}px, ${(originY + endY) / 2 - half}px, 0) scale(1.15) rotate(${(startRot + endRot) / 2}deg)`,
          opacity: 0.95,
          offset: 0.35,
        },
        {
          transform: `translate3d(${endX - half}px, ${endY - half}px, 0) scale(0.1) rotate(${endRot}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 420 + Math.random() * 140,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
    anim.onfinish = () => el.remove();
  } else {
    const size = 3 + Math.random() * 3;
    el.style.zIndex = "9992";
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.borderRadius = "1px";
    el.style.backgroundColor = color;
    el.style.boxShadow = `0 0 ${dark ? 8 : 5}px ${color}`;
    document.body.appendChild(el);

    const half = size / 2;
    const anim = el.animate(
      [
        {
          transform: `translate3d(${originX - half}px, ${originY - half}px, 0) scale(1)`,
          opacity: 0.95,
        },
        {
          transform: `translate3d(${endX - half}px, ${endY - half}px, 0) scale(0.15)`,
          opacity: 0,
        },
      ],
      {
        duration: 320 + Math.random() * 130,
        easing: "ease-out",
        fill: "forwards",
      }
    );
    anim.onfinish = () => el.remove();
  }
}

function triggerCenterPartyBlast(dark: boolean) {
  const ring = document.createElement("div");
  ring.className = "blast-shockwave";
  document.body.appendChild(ring);
  window.setTimeout(() => ring.remove(), 620);

  const palette = dark
    ? ["#e0f2fe", "#22d3ee", "#818cf8", "#a855f7", "#fde047", "#34d399"]
    : ["#4f46e5", "#7c3aed", "#ec4899", "#f59e0b", "#0ea5e9", "#10b981"];

  const count = 26;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.style.position = "fixed";
    el.style.left = "50%";
    el.style.top = "50%";
    el.style.pointerEvents = "none";
    el.style.zIndex = "9996";
    el.style.willChange = "transform, opacity";

    const color = palette[i % palette.length];
    const type = i % 3;

    if (type === 0) {
      const size = 5 + Math.random() * 4;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.borderRadius = "1px";
      el.style.backgroundColor = color;
      el.style.boxShadow = `0 0 8px ${color}`;
    } else if (type === 1) {
      const size = 9 + Math.random() * 5;
      el.className = "blast-star";
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.backgroundColor = color;
      el.style.filter = `drop-shadow(0 0 6px ${color})`;
    } else {
      el.style.width = "10px";
      el.style.height = "4px";
      el.style.borderRadius = "2px";
      el.style.backgroundColor = color;
    }

    document.body.appendChild(el);

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const dist = 90 + Math.random() * 125;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist + 14;
    const rot = (Math.random() - 0.5) * 440;

    const anim = el.animate(
      [
        {
          transform: "translate3d(-50%, -50%, 0) scale(0.35) rotate(0deg)",
          opacity: 1,
        },
        {
          transform: `translate3d(calc(-50% + ${tx * 0.72}px), calc(-50% + ${ty * 0.72}px), 0) scale(1.05) rotate(${rot * 0.7}deg)`,
          opacity: 1,
          offset: 0.65,
        },
        {
          transform: `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), 0) scale(0.75) rotate(${rot}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 640 + Math.random() * 80,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "forwards",
      }
    );
    anim.onfinish = () => el.remove();
  }
}

const AUTO_CLOSE_MS = 4500;

/**
 * Contact section with client-side validation, 360° paper-rocket send animation
 * with shooting-star pixel tail, center party blast, auto-closing confirmation modal,
 * and Next.js Nodemailer API delivery.
 */
export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const rocketBtnRef = useRef<SVGSVGElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const [rocketHidden, setRocketHidden] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalPaused, setModalPaused] = useState(false);
  const modalPausedRef = useRef(false);
  const modalRemainingRef = useRef(AUTO_CLOSE_MS);

  const closeConfirmationModal = useCallback(() => {
    setModalOpen(false);
    setModalPaused(false);
    modalPausedRef.current = false;
    setName("");
    setEmail("");
    setMessage("");
    setRocketHidden(false);
    setStatus({ type: "idle", message: "" });
  }, []);

  useEffect(() => {
    if (!modalOpen) return;

    modalRemainingRef.current = AUTO_CLOSE_MS;
    let lastTick = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = now - lastTick;
      lastTick = now;

      if (!modalPausedRef.current) {
        modalRemainingRef.current = Math.max(0, modalRemainingRef.current - dt);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${
            modalRemainingRef.current / AUTO_CLOSE_MS
          })`;
        }
        if (modalRemainingRef.current <= 0) {
          closeConfirmationModal();
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeConfirmationModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeConfirmationModal, modalOpen]);

  const launchPaperRocket = useCallback(
    (onDone: () => void) => {
      if (shouldReduceMotion || !rocketBtnRef.current) {
        onDone();
        return;
      }

      setRocketHidden(true);
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      const rect = rocketBtnRef.current.getBoundingClientRect();
      const startX = rect.left + rect.width / 2;
      const startY = rect.top + rect.height / 2;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const flyer = document.createElement("div");
      flyer.style.position = "fixed";
      flyer.style.left = "0";
      flyer.style.top = "0";
      flyer.style.width = "36px";
      flyer.style.height = "36px";
      flyer.style.zIndex = "9999";
      flyer.style.pointerEvents = "none";
      flyer.style.willChange = "transform, opacity";
      flyer.style.display = "grid";
      flyer.style.placeItems = "center";
      flyer.style.color = dark ? "#f0f9ff" : "#4f46e5";
      flyer.style.filter = dark
        ? "drop-shadow(0 0 12px rgba(34, 211, 238, 0.9))"
        : "drop-shadow(0 4px 12px rgba(124, 58, 237, 0.55))";
      flyer.innerHTML = `
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.8 11.1L3.4 3.2C2.6 2.85 1.8 3.65 2.15 4.45L5.3 11.5L2.15 18.55C1.8 19.35 2.6 20.15 3.4 19.8L21.8 11.9C22.45 11.62 22.45 11.38 21.8 11.1Z" fill="currentColor" />
          <path d="M5.3 11.5H15.5" stroke="rgba(15, 23, 42, 0.35)" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      `;
      document.body.appendChild(flyer);

      const duration = 800;
      const startTime = performance.now();
      const radius = Math.max(
        52,
        Math.min(window.innerWidth, window.innerHeight) * 0.14
      );

      let prevX = startX;
      let prevY = startY;
      let lastEmitTime = 0;

      const animateFlight = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const bx = startX + (centerX - startX) * ease;
        const by = startY + (centerY - startY) * ease;

        const envelope = Math.sin(Math.PI * t);
        const loopAngle = t * Math.PI * 2;
        const x = bx + Math.sin(loopAngle) * radius * envelope;
        const y = by - (1 - Math.cos(loopAngle)) * radius * envelope;

        const dx = x - prevX;
        const dy = y - prevY;
        const headingRad = t < 0.02 ? (-22 * Math.PI) / 180 : Math.atan2(dy, dx);
        const headingDeg = headingRad * (180 / Math.PI);
        const scale = 1 + 0.45 * ease;

        flyer.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0) rotate(${headingDeg}deg) scale(${scale})`;

        if (now - lastEmitTime >= 16 && t > 0.02 && t < 0.97) {
          emitSkyStarTailParticle(x, y, headingRad, t, dark);
          lastEmitTime = now;
        }

        prevX = x;
        prevY = y;

        if (t < 1) {
          requestAnimationFrame(animateFlight);
        } else {
          flyer.remove();
          triggerCenterPartyBlast(dark);
          onDone();
        }
      };

      requestAnimationFrame(animateFlight);
    },
    [shouldReduceMotion]
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.type === "loading" || modalOpen) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const errors: { name?: string; email?: string; message?: string } = {};
    if (trimmedName.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 10) {
      errors.message = "Please write a brief message (at least 10 characters).";
    }

    if (errors.name || errors.email || errors.message) {
      setFieldErrors(errors);
      setShakeKey((prev) => prev + 1);
      setStatus({ type: "error", message: "Please fix the highlighted fields above." });
      return;
    }

    setFieldErrors({});
    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setStatus({
          type: "error",
          message:
            data.error ||
            `Could not send right now. Please email ${SITE_CONFIG.email} directly.`,
        });
        return;
      }

      setStatus({ type: "success", message: "" });
      launchPaperRocket(() => {
        setModalOpen(true);
      });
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
              Open to full-time Full Stack Java / React roles, internships, and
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

        {/* Right: Form */}
        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="card-surface flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <motion.div
                animate={
                  fieldErrors.name && !shouldReduceMotion
                    ? { x: [0, -6, 6, -4, 4, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.35 }}
              >
                <label
                  htmlFor="contact-name"
                  className={`block text-xs font-semibold uppercase tracking-wider ${
                    fieldErrors.name ? "text-rose-500" : "text-[var(--text-muted)]"
                  }`}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) {
                      setFieldErrors((prev) => ({ ...prev, name: undefined }));
                    }
                    if (status.type === "error") {
                      setStatus({ type: "idle", message: "" });
                    }
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`mt-2 w-full rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                    fieldErrors.name
                      ? "border-rose-500 ring-4 ring-rose-500/20"
                      : "border-[var(--border)] focus:border-[var(--accent)]"
                  }`}
                />
                {fieldErrors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {fieldErrors.name}
                  </p>
                )}
              </motion.div>

              <motion.div
                animate={
                  fieldErrors.email && !shouldReduceMotion
                    ? { x: [0, -6, 6, -4, 4, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.35 }}
              >
                <label
                  htmlFor="contact-email"
                  className={`block text-xs font-semibold uppercase tracking-wider ${
                    fieldErrors.email ? "text-rose-500" : "text-[var(--text-muted)]"
                  }`}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    }
                    if (status.type === "error") {
                      setStatus({ type: "idle", message: "" });
                    }
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`mt-2 w-full rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                    fieldErrors.email
                      ? "border-rose-500 ring-4 ring-rose-500/20"
                      : "border-[var(--border)] focus:border-[var(--accent)]"
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {fieldErrors.email}
                  </p>
                )}
              </motion.div>
            </div>

            <motion.div
              animate={
                fieldErrors.message && !shouldReduceMotion
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.35 }}
              className="mt-5 flex flex-1 flex-col"
            >
              <label
                htmlFor="contact-message"
                className={`block text-xs font-semibold uppercase tracking-wider ${
                  fieldErrors.message ? "text-rose-500" : "text-[var(--text-muted)]"
                }`}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="subject"
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (fieldErrors.message) {
                    setFieldErrors((prev) => ({ ...prev, message: undefined }));
                  }
                  if (status.type === "error") {
                    setStatus({ type: "idle", message: "" });
                  }
                }}
                placeholder="Tell me about the role or project..."
                aria-invalid={Boolean(fieldErrors.message)}
                className={`mt-2 min-h-[150px] w-full flex-1 resize-y rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                  fieldErrors.message
                    ? "border-rose-500 ring-4 ring-rose-500/20"
                    : "border-[var(--border)] focus:border-[var(--accent)]"
                }`}
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-xs font-medium text-rose-500">
                  {fieldErrors.message}
                </p>
              )}
            </motion.div>

            {/* Accessible live region for validation / error status */}
            <div aria-live="polite" className="mt-4 min-h-[1.5rem]">
              {status.message && status.type === "error" && (
                <p className="text-sm font-medium text-rose-500">{status.message}</p>
              )}
            </div>

            <div className="mt-3">
              <button
                type="submit"
                disabled={status.type === "loading" || rocketHidden}
                className={`group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all sm:w-auto ${
                  status.type === "loading" || rocketHidden
                    ? "cursor-wait border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                    : "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-md shadow-[var(--accent)]/20 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0"
                }`}
              >
                {/* Empty-to-fill accent progress bar while sending */}
                {(status.type === "loading" || rocketHidden) && (
                  <motion.span
                    aria-hidden="true"
                    initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: rocketHidden ? 1 : 0.88 }}
                    transition={
                      rocketHidden
                        ? { duration: 0.25, ease: "easeOut" }
                        : { duration: 1.4, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="absolute inset-0 origin-left bg-[var(--accent)]"
                  />
                )}

                <span
                  className={`relative z-10 ${
                    status.type === "loading" || rocketHidden
                      ? "text-[var(--accent-contrast)] mix-blend-normal"
                      : ""
                  }`}
                >
                  {status.type === "loading" || rocketHidden
                    ? "Sending..."
                    : "Send Message"}
                </span>
                <span
                  className="relative z-10 inline-flex h-5 w-5 items-center justify-center"
                  aria-hidden="true"
                >
                  <svg
                    ref={rocketBtnRef}
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 -rotate-[22deg] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:-rotate-[28deg] group-hover:scale-110 ${
                      rocketHidden ? "opacity-0" : "opacity-100"
                    } ${
                      status.type === "loading"
                        ? "text-[var(--accent-contrast)]"
                        : ""
                    }`}
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21.8 11.1L3.4 3.2C2.6 2.85 1.8 3.65 2.15 4.45L5.3 11.5L2.15 18.55C1.8 19.35 2.6 20.15 3.4 19.8L21.8 11.9C22.45 11.62 22.45 11.38 21.8 11.1Z"
                      fill="currentColor"
                    />
                    <path
                      d="M5.3 11.5H15.5"
                      stroke="rgba(15, 23, 42, 0.35)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Auto-Closing Confirmation Popup Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeConfirmationModal}
            className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/55 p-5 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => {
                setModalPaused(true);
                modalPausedRef.current = true;
              }}
              onMouseLeave={() => {
                setModalPaused(false);
                modalPausedRef.current = false;
              }}
              className="relative w-full max-w-[430px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] px-7 pb-8 pt-9 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={closeConfirmationModal}
                aria-label="Close confirmation"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-xl text-[var(--text-muted)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className="mx-auto mb-5 grid h-[72px] w-[72px] place-items-center rounded-full shadow-[0_0_28px_var(--accent-soft)]"
                aria-hidden="true"
              >
                <svg width="68" height="68" viewBox="0 0 56 56" fill="none">
                  <defs>
                    <linearGradient
                      id="contactCheckGrad"
                      x1="6"
                      y1="6"
                      x2="50"
                      y2="50"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#10b981" />
                      <stop offset="1" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                  <circle
                    className="check-circle-anim"
                    cx="28"
                    cy="28"
                    r="25"
                    stroke="url(#contactCheckGrad)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    className="check-mark-anim"
                    d="M18 28.5L24.8 35.2L38.5 21.5"
                    stroke="url(#contactCheckGrad)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3
                id="contact-modal-title"
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)]"
              >
                Message Sent!
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                Thank you for visiting and reaching out. Your message has been
                delivered — I&apos;ll respond shortly.
              </p>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {modalPaused ? "Paused while reading" : "Closing automatically..."}
              </p>

              <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--border)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[var(--accent)]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
