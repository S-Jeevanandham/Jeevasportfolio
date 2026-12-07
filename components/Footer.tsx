"use client";

import { ArrowUp, Github, Linkedin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

/**
 * Editorial footer with real-color social icons and back-to-top anchor.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-[var(--text)]">
            {SITE_CONFIG.fullName}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            &copy; {year} · All Rights Reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] transition-transform hover:scale-105 hover:border-[var(--border-accent)] sm:h-11 sm:w-11"
          >
            <Github className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[#0A66C2] transition-transform hover:scale-105 hover:border-[#0A66C2] sm:h-11 sm:w-11"
          >
            <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.socials.googleCloud}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Cloud Skills Boost"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] transition-transform hover:scale-105 hover:border-[#4285F4] sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true">
              <path
                d="M16.5 18H7.2a4.2 4.2 0 0 1-.4-8.38A5.5 5.5 0 0 1 17.3 8.5a4.5 4.5 0 0 1-.8 9.5z"
                fill="#4285F4"
              />
              <path
                d="M12 6.5a5.5 5.5 0 0 1 5.3 2 4.5 4.5 0 0 1 3.7 4.4c0 .3-.03.6-.08.9A4.5 4.5 0 0 0 16.5 18H12V6.5z"
                fill="#34A853"
              />
              <circle cx="9" cy="13.5" r="2.2" fill="#FBBC05" />
            </svg>
          </a>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[#25D366] transition-transform hover:scale-105 hover:border-[#25D366] sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
            </svg>
          </a>

          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] transition-transform hover:scale-105 hover:border-[#E4405F] sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F58529" />
                  <stop offset="50%" stopColor="#DD2A7B" />
                  <stop offset="100%" stopColor="#515BD4" />
                </linearGradient>
              </defs>
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#ig-grad)" strokeWidth="2" />
              <circle cx="12" cy="12" r="4.2" stroke="url(#ig-grad)" strokeWidth="2" />
              <circle cx="17.3" cy="6.7" r="1.2" fill="#DD2A7B" />
            </svg>
          </a>

          <a
            href={SITE_CONFIG.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[#1877F2] transition-transform hover:scale-105 hover:border-[#1877F2] sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" aria-hidden="true">
              <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:ml-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
