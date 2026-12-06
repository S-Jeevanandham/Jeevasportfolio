"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Maximize2, X } from "lucide-react";
import { CERTIFICATES, CertificateItem, withBasePath } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";

const CERT_CATEGORIES = ["All", "Web Development", "Backend"] as const;
type CertFilter = (typeof CERT_CATEGORIES)[number];

/**
 * Filterable Certificates showcase with bottom-right expand button
 * and a theme-matched preview modal.
 */
export function Certificates() {
  const [filter, setFilter] = useState<CertFilter>("All");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filtered =
    filter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <SectionWrapper id="certificates" ariaLabelledBy="certificates-heading">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Credentials
          </p>
          <h2
            id="certificates-heading"
            className="font-display heading-section mt-3 font-bold text-[var(--text)]"
          >
            Certifications &amp; achievements.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter certificates by category"
          className="inline-flex flex-wrap gap-2"
        >
          {CERT_CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={filter}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate={shouldReduceMotion ? undefined : "visible"}
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((cert, index) => (
          <motion.div
            key={cert.id}
            variants={
              shouldReduceMotion
                ? undefined
                : {
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.4,
                        delay: index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }
            }
            className="card-surface group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:-translate-y-0.5 hover:border-[var(--accent)]"
          >
            <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
              <Image
                src={withBasePath(cert.image)}
                alt={`${cert.title} certificate`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                {cert.category}
              </span>

              {/* Bottom-right expand button matching reference */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`View ${cert.title} details`}
                title="View certificate"
                className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 text-[var(--accent)] shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:border-[var(--accent)]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-between gap-3 p-4"
            >
              <div className="flex items-center gap-2.5">
                <Award
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-sm font-bold text-[var(--text)]">
                  {cert.title}
                </h3>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        ))}
      </motion.div>

      {/* Theme-matched Certificate Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-[var(--text)] sm:text-xl"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent)] sm:text-sm">
                    {selectedCert.issuer ?? selectedCert.category}
                    {selectedCert.issued ? ` · Issued: ${selectedCert.issued}` : ""}
                    {selectedCert.credentialId
                      ? ` · ID: ${selectedCert.credentialId}`
                      : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="my-4 border-t border-[var(--border)]" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg)]">
                <Image
                  src={withBasePath(selectedCert.image)}
                  alt={`${selectedCert.title} certificate full view`}
                  fill
                  sizes="(max-width: 640px) 92vw, 500px"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex justify-end">
                <a
                  href={selectedCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
                >
                  Verify Credential
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
