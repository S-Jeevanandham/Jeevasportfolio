"use client";

import { CSSProperties, ReactNode, useEffect, useState } from "react";
import styles from "./TowerLoader.module.css";

const Ico = ({ children }: { children: ReactNode }) => (
  <svg
    className={styles.ico}
    viewBox="-12 -12 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const JavaIcon = (
  <Ico>
    <path pathLength={1} d="M-4-5C-5.5-6.5-2.5-7.5-4-10" />
    <path pathLength={1} d="M0-5C-1.5-6.5 1.5-7.5 0-10" />
    <path pathLength={1} d="M-7-2H5V4A5 5 0 0 1 0 9H-2A5 5 0 0 1-7 4Z" />
    <path pathLength={1} d="M5 0H6.5A2.5 2.5 0 0 1 6.5 5H5" />
    <path pathLength={1} d="M-9 11.5H8" />
  </Ico>
);

const SqlIcon = (
  <Ico>
    <ellipse pathLength={1} cx="0" cy="-6" rx="8" ry="3" />
    <path pathLength={1} d="M-8-6V6C-8 9 8 9 8 6V-6" />
    <path pathLength={1} d="M-8 0C-8 3 8 3 8 0" />
  </Ico>
);

const SpringIcon = (
  <Ico>
    <path pathLength={1} d="M-8 6C-8-6 2-10 9-9C9-2 6 8-8 6Z" />
    <path pathLength={1} d="M-8 6L2-3" />
  </Ico>
);

const ReactIcon = (
  <Ico>
    <circle pathLength={1} r="1.8" />
    <ellipse pathLength={1} rx="10" ry="4" />
    <ellipse pathLength={1} rx="10" ry="4" transform="rotate(60)" />
    <ellipse pathLength={1} rx="10" ry="4" transform="rotate(120)" />
  </Ico>
);

const LAYERS = [
  {
    title: "Strong Foundation",
    sub: "Where everything runs",
    tech: "Java",
    color: "#f89820",
    icon: JavaIcon,
  },
  {
    title: "Safe Memory",
    sub: "Keeps your data secure",
    tech: "SQL",
    color: "#5b9bd5",
    icon: SqlIcon,
  },
  {
    title: "Smart Brain",
    sub: "Makes every decision",
    tech: "Spring Boot",
    color: "#6db33f",
    icon: SpringIcon,
  },
  {
    title: "Friendly Face",
    sub: "What you see and click",
    tech: "React",
    color: "#61dafb",
    icon: ReactIcon,
  },
] as const;

const STATUS = [
  "Welcome, honored guest",
  "Building a strong foundation",
  "Keeping your data safe",
  "Adding the smart brain",
  "Crafting your experience",
  "Ready · Welcome aboard",
] as const;

const SESSION_KEY = "jeeva-tower-loader-seen";

/**
 * Full-stack tower intro loader.
 * Skips automatically for bots (webdriver), reduced-motion users, and repeat
 * within-session visits so portfolio performance and SEO stay unaffected.
 */
export function TowerLoader({
  name = "Jeevanandham",
  role = "Full Stack Java Developer",
}: {
  name?: string;
  role?: string;
}) {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "gone">("loading");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isBot = Boolean(navigator.webdriver);
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || isBot || alreadySeen) {
      setPhase("gone");
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private mode
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let dead = false;
    let onLoad: (() => void) | undefined;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const loaded = new Promise<void>((res) => {
      if (document.readyState === "complete") res();
      else {
        onLoad = () => res();
        window.addEventListener("load", onLoad, { once: true });
      }
    });

    (async () => {
      await sleep(160);
      for (let s = 1; s <= 3; s++) {
        if (dead) return;
        setStep(s);
        await sleep(360);
      }
      await Promise.race([loaded, sleep(4000)]);
      if (dead) return;
      setStep(4);
      await sleep(600);
      if (dead) return;
      setStep(5);
      await sleep(650);
      if (dead) return;
      setPhase("exit");
      document.body.style.overflow = prevOverflow;
      await sleep(950);
      if (dead) return;
      setPhase("gone");
    })();

    return () => {
      dead = true;
      if (onLoad) window.removeEventListener("load", onLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "exit" ? styles.exit : ""} ${
        step === 5 ? styles.done : ""
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className={styles.stage}>
        <div className={styles.head}>
          <div className={styles.name}>{name}</div>
          <div className={styles.role}>{role}</div>
        </div>

        <div className={styles.towerWrap}>
          <div className={styles.tower}>
            {LAYERS.map((l, i) => (
              <div key={l.tech} className={styles.slot}>
                <div
                  className={`${styles.block} ${step > i ? styles.in : ""} ${
                    i === 3 && step === 3 ? styles.hover : ""
                  }`}
                  style={
                    {
                      "--c": l.color,
                      "--from": i === 3 ? "-34px" : "-320px",
                      "--o0": i === 3 ? 1 : 0,
                      "--ex": i % 2 === 0 ? "-120vw" : "120vw",
                      "--exd": `${(3 - i) * 0.06}s`,
                      "--g": `${i * 0.08}s`,
                    } as CSSProperties
                  }
                >
                  <div className={styles.face}>
                    <span className={styles.iconBox}>{l.icon}</span>
                    <span className={styles.info}>
                      <span className={styles.title}>{l.title}</span>
                      <span className={styles.sub}>{l.sub}</span>
                    </span>
                    <span className={styles.tag}>{l.tech}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.ground} />
          <div className={styles.jvm}>Full stack, top to bottom</div>
        </div>

        <div className={styles.status}>
          <span
            key={step}
            className={`${styles.statusText} ${step === 5 ? styles.ok : ""}`}
          >
            {step === 5 && (
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            )}
            {STATUS[step]}
          </span>
        </div>
      </div>
    </div>
  );
}
