"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import styles from "./BoardingLoader.module.css";

const Ico = ({ children }: { children: ReactNode }) => (
  <svg
    className={styles.ico}
    viewBox="-12 -12 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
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

const SqlIcon = (
  <Ico>
    <ellipse pathLength={1} cx="0" cy="-6" rx="8" ry="3" />
    <path pathLength={1} d="M-8-6V6C-8 9 8 9 8 6V-6" />
    <path pathLength={1} d="M-8 0C-8 3 8 3 8 0" />
  </Ico>
);

const PlaneIcon = (
  <svg viewBox="-14 -12 28 24" fill="currentColor" aria-hidden="true">
    <path d="M10.5-1.5H-1L-6-9H-8.5L-6-1.5H-10L-11.5-4H-13L-11.5 0L-13 4H-11.5L-10 1.5H-6L-8.5 9H-6L-1 1.5H10.5C12 1.5 12 -1.5 10.5-1.5Z" />
  </svg>
);

const FIELDS = [
  { k: "Passenger", v: "Honored Guest" },
  { k: "Flight", v: "FS-2026" },
  { k: "Class", v: "Full Stack" },
] as const;

const TOOLS = [
  { name: "Java", icon: JavaIcon, color: "#f89820" },
  { name: "Spring Boot", icon: SpringIcon, color: "#6db33f" },
  { name: "React", icon: ReactIcon, color: "#61dafb" },
  { name: "SQL", icon: SqlIcon, color: "#5b9bd5" },
] as const;

const STATUS = [
  "Welcome, honored guest",
  "Checking you in",
  "Packing the tech stack",
  "Boarding in progress",
  "Cleared · Welcome aboard",
] as const;

const SESSION_KEY = "jeeva-boarding-loader-seen";

/**
 * Boarding-pass intro loader.
 * Skips automatically for search bots (webdriver), reduced-motion users,
 * and repeat within-session visits so portfolio performance and SEO stay fast.
 */
export function BoardingLoader({
  name = "Jeevanandham",
  role = "Full Stack Java Developer",
}: {
  name?: string;
  role?: string;
}) {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "gone">("loading");
  const trackRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLSpanElement>(null);
  const trailRef = useRef<HTMLSpanElement>(null);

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

    const flight = { start: null as number | null, p: 0, landing: false };
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      let target = 0;
      if (flight.start !== null) {
        const t = (now - flight.start) / 1000;
        target = flight.landing ? 1 : Math.min(0.88, (t / 1.0) * 0.88);
      }
      flight.p += (target - flight.p) * (1 - Math.exp(-dt * (flight.landing ? 7 : 5.5)));
      if (flight.p > 0.997) flight.p = 1;

      const track = trackRef.current;
      const plane = planeRef.current;
      const trail = trailRef.current;
      if (track && plane && trail) {
        const T = track.offsetWidth;
        const x = 14 + flight.p * (T - 28);
        plane.style.transform = `translateX(${x}px)`;
        trail.style.transform = `scaleX(${x / T})`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const until = async (cond: () => boolean) => {
      while (!cond() && !dead) await sleep(35);
    };

    (async () => {
      await sleep(180);
      if (dead) return;
      setStep(1);
      await sleep(450);
      if (dead) return;
      setStep(2);
      await sleep(600);
      if (dead) return;
      setStep(3);
      flight.start = performance.now();

      await Promise.all([
        Promise.race([loaded, sleep(4000)]),
        until(() => flight.p >= 0.84),
      ]);
      if (dead) return;
      flight.landing = true;
      await until(() => flight.p >= 1);
      if (dead) return;
      setStep(4);
      await sleep(750);
      if (dead) return;
      setPhase("exit");
      document.body.style.overflow = prevOverflow;
      await sleep(1050);
      if (dead) return;
      setPhase("gone");
    })();

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      if (onLoad) window.removeEventListener("load", onLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "exit" ? styles.exit : ""} ${
        step === 4 ? styles.done : ""
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className={styles.stage}>
        <div className={styles.ticket}>
          <div className={styles.main}>
            <div className={styles.top}>
              <span className={styles.brand}>{name}</span>
              <span className={styles.pass}>Boarding Pass</span>
            </div>
            <div className={styles.role}>{role}</div>

            <div className={styles.route}>
              <div className={styles.city}>
                <b>YOU</b>
                <span>Curious visitor</span>
              </div>

              <div
                className={`${styles.track} ${step === 3 ? styles.fly : ""}`}
                ref={trackRef}
              >
                <span className={styles.line} />
                <span ref={trailRef} className={styles.trail} />
                <span ref={planeRef} className={styles.plane}>
                  {PlaneIcon}
                </span>
              </div>

              <div className={`${styles.city} ${styles.right}`}>
                <b>APP</b>
                <span>Full Stack Environment</span>
              </div>
            </div>

            <div className={`${styles.fields} ${step >= 1 ? styles.show : ""}`}>
              {FIELDS.map((f, i) => (
                <div
                  key={f.k}
                  className={styles.field}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span>{f.k}</span>
                  <b>{f.v}</b>
                </div>
              ))}
            </div>

            <div className={styles.bag}>
              <div className={styles.bagLabel}>Tools in my bag</div>
              <div className={styles.chips}>
                {TOOLS.map((t, i) => (
                  <span
                    key={t.name}
                    className={`${styles.chip} ${step >= 2 ? styles.on : ""}`}
                    style={{ "--c": t.color, "--i": i } as CSSProperties}
                  >
                    {t.icon}
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.stub}>
            <div
              className={`${styles.badge} ${step >= 3 ? styles.boarding : ""}`}
            >
              {step === 4 ? "Cleared" : step === 3 ? "Boarding" : "Check-in"}
            </div>
            <div className={styles.gate}>
              <span>Gate</span>
              <b>1A</b>
            </div>
            <div className={styles.barcode}>
              <span className={styles.scan} />
            </div>
            <div className={styles.stamp}>
              <span>CLEARED</span>
              <small>WELCOME ABOARD</small>
            </div>
          </div>
        </div>

        <div className={styles.status}>
          <span
            key={step}
            className={`${styles.statusText} ${step === 4 ? styles.ok : ""}`}
          >
            {step === 4 && (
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
