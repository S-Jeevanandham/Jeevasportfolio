"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import styles from "./BoardingLoader.module.css";

const Ico = ({ children }: { children: ReactNode }) => (
  <svg
    className={styles.ico}
    viewBox="-12 -12 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ReactIcon = (
  <Ico>
    <circle pathLength={1} r="1.8" />
    <ellipse pathLength={1} rx="10" ry="4" />
    <ellipse pathLength={1} rx="10" ry="4" transform="rotate(60)" />
    <ellipse pathLength={1} rx="10" ry="4" transform="rotate(120)" />
  </Ico>
);

const SpringIcon = (
  <Ico>
    <path pathLength={1} d="M-8 6C-8-6 2-10 9-9C9-2 6 8-8 6Z" />
    <path pathLength={1} d="M-8 6L2-3" />
  </Ico>
);

const MavenIcon = (
  <Ico>
    <rect pathLength={1} x="-9" y="-9" width="18" height="18" rx="4" />
    <path pathLength={1} d="M-5 5V-5L0 1L5-5V5" />
  </Ico>
);

const SqlIcon = (
  <Ico>
    <ellipse pathLength={1} cx="0" cy="-6" rx="8" ry="3" />
    <path pathLength={1} d="M-8-6V6C-8 9 8 9 8 6V-6" />
    <path pathLength={1} d="M-8 0C-8 3 8 3 8 0" />
  </Ico>
);

const WebIcon = (
  <Ico>
    <circle pathLength={1} r="9" />
    <ellipse pathLength={1} rx="4" ry="9" />
    <path pathLength={1} d="M-9 0H9" />
  </Ico>
);

const PlaneIcon = (
  <svg viewBox="-14 -12 28 24" fill="currentColor" aria-hidden="true">
    <path d="M10.5-1.5H-1L-6-9H-8.5L-6-1.5H-10L-11.5-4H-13L-11.5 0L-13 4H-11.5L-10 1.5H-6L-8.5 9H-6L-1 1.5H10.5C12 1.5 12 -1.5 10.5-1.5Z" />
  </svg>
);

const STATIONS = [
  { name: "React", color: "#61dafb", icon: ReactIcon },
  { name: "Spring Boot", color: "#6db33f", icon: SpringIcon },
  { name: "Maven", color: "#e0475b", icon: MavenIcon },
  { name: "SQL", color: "#5b9bd5", icon: SqlIcon },
  { name: "Website", color: "#3ddc97", icon: WebIcon },
] as const;

const N = STATIONS.length;
const DONE = N;

const STATUS = [
  "Welcome, honored guest",
  "Crafting your interface",
  "Powering the logic",
  "Building the project",
  "Storing the data",
  "Website live · Welcome aboard",
] as const;

const currentYear = new Date().getFullYear();

const FIELDS = [
  { k: "Passenger", v: "Honored Guest" },
  { k: "Flight", v: `FS-${currentYear}` },
  { k: "Class", v: "Full Stack" },
] as const;

const SESSION_KEY = "jeeva-boarding-loader-v2-seen";

const threshold = (step: number) =>
  step === 1 ? 0.02 : (step - 1) / (N - 1) - 0.02;

/**
 * Station-based Boarding Pass intro loader (React > Spring Boot > Maven > SQL > Website).
 * Skips automatically for search bots, reduced-motion users, and repeat within-session visits.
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

    const flight = { start: null as number | null, p: 0, v: 0, landing: false };
    let raf = 0;
    let last = performance.now();
    let T = 0;

    const measure = () => {
      if (trackRef.current) T = trackRef.current.offsetWidth;
    };
    measure();
    window.addEventListener("resize", measure);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!T) measure();

      if (flight.start !== null && flight.p < 1) {
        const want = flight.landing
          ? Math.max(0.14, Math.min(0.9, (1 - flight.p) * 3.2))
          : 0.42 * Math.max(0.12, Math.min(1, (0.95 - flight.p) / 0.15));
        flight.v += (want - flight.v) * (1 - Math.exp(-dt * 6));
        flight.p = Math.min(1, flight.p + flight.v * dt);
        if (flight.p > 0.998) flight.p = 1;
      }

      const plane = planeRef.current;
      const trail = trailRef.current;
      if (plane && trail && T) {
        const x = 14 + flight.p * (T - 28);
        plane.style.transform = `translate3d(${x}px, 0, 0)`;
        trail.style.clipPath = `inset(0 ${(1 - flight.p) * 100}% 0 0)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const until = async (cond: () => boolean) => {
      while (!cond() && !dead) await sleep(35);
    };

    (async () => {
      await sleep(200);
      if (dead) return;
      flight.start = performance.now();
      for (let s = 1; s < N; s++) {
        await until(() => flight.p >= threshold(s));
        if (dead) return;
        setStep(s);
      }
      await Promise.all([
        Promise.race([loaded, sleep(4000)]),
        until(() => flight.p >= 0.8),
      ]);
      if (dead) return;
      flight.landing = true;
      await until(() => flight.p >= 1);
      if (dead) return;
      setStep(DONE);
      await sleep(850);
      if (dead) return;
      setPhase("exit");
      document.body.style.overflow = prevOverflow;
      await sleep(1100);
      if (dead) return;
      setPhase("gone");
    })();

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      if (onLoad) window.removeEventListener("load", onLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`${styles.overlay} ${phase === "exit" ? styles.exit : ""} ${
        step === DONE ? styles.done : ""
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
              <div
                className={`${styles.track} ${step < DONE ? styles.fly : ""}`}
                ref={trackRef}
              >
                <span className={styles.line} />
                <span ref={trailRef} className={styles.trail} />

                {STATIONS.map((s, i) => (
                  <div
                    key={s.name}
                    className={`${styles.station} ${step > i ? styles.hit : ""}`}
                    style={
                      {
                        "--c": s.color,
                        "--f": i / (N - 1),
                      } as CSSProperties
                    }
                  >
                    <span className={styles.dot} />
                    <span className={styles.label}>
                      {s.icon}
                      <b>{s.name}</b>
                    </span>
                  </div>
                ))}

                <span ref={planeRef} className={styles.plane}>
                  {PlaneIcon}
                </span>
              </div>
            </div>

            <div className={`${styles.fields} ${styles.show}`}>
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
          </div>

          <div className={styles.stub}>
            <div
              className={`${styles.badge} ${step >= 1 ? styles.boarding : ""}`}
            >
              {step === DONE ? "Landed" : step >= 1 ? "In flight" : "Check-in"}
            </div>
            <div className={styles.gate}>
              <span>Gate</span>
              <b>1A</b>
            </div>
            <div className={styles.barcode}>
              <span className={styles.scan} />
            </div>
            <div className={styles.stamp}>
              <span>DEPLOYED</span>
              <small>WELCOME ABOARD</small>
            </div>
          </div>
        </div>

        <div className={styles.status}>
          <span
            key={step}
            className={`${styles.statusText} ${step === DONE ? styles.ok : ""}`}
          >
            {step === DONE && (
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
