"use client";

import { useState } from "react";
import { ChevronDown, Code2, Globe, Server } from "lucide-react";
import { FAQ_ITEMS, FREELANCE_SERVICES } from "@/lib/config";
import { SectionWrapper } from "./SectionWrapper";

const SERVICE_ICONS = [Code2, Server, Globe];

/**
 * Freelance Services & AEO-friendly FAQ section for client inquiries
 * and answer-engine visibility.
 */
export function ServicesAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWrapper id="services" ariaLabelledBy="services-heading">
      {/* Freelance Services */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Freelance Services
        </p>
        <h2
          id="services-heading"
          className="font-display heading-section mt-3 font-bold text-[var(--text)]"
        >
          How I can help your project.
        </h2>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
        {FREELANCE_SERVICES.map((service, idx) => {
          const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
          return (
            <div
              key={service.id}
              className="card-surface flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-[var(--text)]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.description}
                </p>
              </div>
              <p className="mt-5 inline-flex w-fit rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {service.delivery}
              </p>
            </div>
          );
        })}
      </div>

      {/* AEO FAQ Accordion */}
      <div id="faq" className="mt-20 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            FAQ
          </p>
          <h3 className="font-display mt-3 text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Common client questions.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            Clear answers on tech stack, remote freelance availability, and how
            to start a project together.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="card-surface rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--border-accent)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-sm font-bold text-[var(--text)] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[var(--accent)] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border)] px-5 py-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
