"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Code2, Database, Server } from "lucide-react";
import { SITE_CONFIG, withBasePath } from "@/lib/config";

/** 5 skill icon chips traveling along the outer pentagon path. */
const ORBIT_CHIPS = [
  { label: "React", offset: 0 },
  { label: "Node.js", offset: 0.2 },
  { label: "Java", offset: 0.4 },
  { label: "Database", offset: 0.6 },
  { label: "Code", offset: 0.8 },
] as const;

/**
 * Generates an SVG path string for a regular 6-sided polygon (matching the reference
 * shield/hexagon badge) with smoothly rounded corners.
 */
function createRoundedPolygonPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  roundness = 0.22
): string {
  const sides = 6;
  const pts = Array.from({ length: sides }, (_, i) => {
    const angle = (-90 + i * (360 / sides)) * (Math.PI / 180);
    return {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
    };
  });

  const segments: string[] = [];
  for (let i = 0; i < sides; i++) {
    const prev = pts[(i - 1 + sides) % sides];
    const curr = pts[i];
    const next = pts[(i + 1) % sides];

    const startX = curr.x + (prev.x - curr.x) * roundness;
    const startY = curr.y + (prev.y - curr.y) * roundness;
    const endX = curr.x + (next.x - curr.x) * roundness;
    const endY = curr.y + (next.y - curr.y) * roundness;

    if (i === 0) {
      segments.push(`M ${startX.toFixed(4)} ${startY.toFixed(4)}`);
    } else {
      segments.push(`L ${startX.toFixed(4)} ${startY.toFixed(4)}`);
    }
    segments.push(
      `Q ${curr.x.toFixed(4)} ${curr.y.toFixed(4)} ${endX.toFixed(4)} ${endY.toFixed(4)}`
    );
  }
  segments.push("Z");
  return segments.join(" ");
}

/**
 * Generates an objectBoundingBox (0..1) clip-path that leaves the upper region
 * open so the head pops out above the frame, while clipping the shoulders/body
 * cleanly to the lower polygon boundary.
 */
function createPopoutClipPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  roundness = 0.22
): string {
  const sides = 6;
  const pts = Array.from({ length: sides }, (_, i) => {
    const angle = (-90 + i * (360 / sides)) * (Math.PI / 180);
    return {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
    };
  });

  const rightX = pts[1].x;
  const leftX = pts[5].x;
  const upperY = pts[1].y;

  const corner = (i: number) => {
    const prev = pts[(i - 1 + sides) % sides];
    const curr = pts[i];
    const next = pts[(i + 1) % sides];
    return {
      sx: curr.x + (prev.x - curr.x) * roundness,
      sy: curr.y + (prev.y - curr.y) * roundness,
      cx: curr.x,
      cy: curr.y,
      ex: curr.x + (next.x - curr.x) * roundness,
      ey: curr.y + (next.y - curr.y) * roundness,
    };
  };

  const c2 = corner(2);
  const c3 = corner(3);
  const c4 = corner(4);

  return [
    "M 0 0",
    "L 1 0",
    `L 1 ${upperY.toFixed(4)}`,
    `L ${rightX.toFixed(4)} ${upperY.toFixed(4)}`,
    `L ${c2.sx.toFixed(4)} ${c2.sy.toFixed(4)}`,
    `Q ${c2.cx.toFixed(4)} ${c2.cy.toFixed(4)} ${c2.ex.toFixed(4)} ${c2.ey.toFixed(4)}`,
    `L ${c3.sx.toFixed(4)} ${c3.sy.toFixed(4)}`,
    `Q ${c3.cx.toFixed(4)} ${c3.cy.toFixed(4)} ${c3.ex.toFixed(4)} ${c3.ey.toFixed(4)}`,
    `L ${c4.sx.toFixed(4)} ${c4.sy.toFixed(4)}`,
    `Q ${c4.cx.toFixed(4)} ${c4.cy.toFixed(4)} ${c4.ex.toFixed(4)} ${c4.ey.toFixed(4)}`,
    `L ${leftX.toFixed(4)} ${upperY.toFixed(4)}`,
    `L 0 ${upperY.toFixed(4)}`,
    "Z",
  ].join(" ");
}

function ChipIcon({ label }: { label: string }) {
  switch (label) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--accent)]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Node.js":
      return <Server className="h-4 w-4 text-emerald-500" aria-hidden="true" />;
    case "Java":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 12h9v4a4.5 4.5 0 0 1-9 0v-4z" className="text-[#EA2D2E]" />
          <path d="M15 13h1.5a2 2 0 0 1 0 4H15" className="text-[#EA2D2E]" />
          <path d="M8.5 8.5c0-1.2 1.5-1.8 1.5-3M12 8.5c0-1.2 1.5-1.8 1.5-3" className="text-[#5382A1]" />
          <path d="M4.5 20.5h12" className="text-[#5382A1]" />
        </svg>
      );
    case "Database":
      return <Database className="h-4 w-4 text-sky-500" aria-hidden="true" />;
    default:
      return <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
  }
}

/**
 * Profile image stage with a rounded pentagon portrait frame, matching outer
 * dashed pentagon orbit path, 5 skill chips traveling along the pentagon line,
 * desktop-only inverse parallax, and scroll shrink/fade.
 */
export function SpotlightStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const orbitPathRef = useRef<SVGPathElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [hovered, setHovered] = useState(false);

  const outerOrbitPath = useMemo(() => createRoundedPolygonPath(50, 52, 49.5, 49.5, 0.22), []);
  const innerFramePath = useMemo(() => createRoundedPolygonPath(50, 62.8, 49, 49, 0.22), []);
  const innerClipPath = useMemo(
    () => createRoundedPolygonPath(0.5, 0.5567, 0.49, 0.4344, 0.22),
    []
  );
  const popoutClipPath = useMemo(
    () => createPopoutClipPath(0.5, 0.5567, 0.49, 0.4344, 0.22),
    []
  );

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  // Position chips on mount (and keep static if reduced motion is enabled)
  useEffect(() => {
    const path = orbitPathRef.current;
    if (!path || typeof path.getTotalLength !== "function") return;
    const totalLen = path.getTotalLength();
    if (!totalLen) return;
    ORBIT_CHIPS.forEach((chip, i) => {
      const el = chipRefs.current[i];
      if (!el) return;
      const pt = path.getPointAtLength(chip.offset * totalLen);
      el.style.left = `${pt.x}%`;
      el.style.top = `${pt.y}%`;
    });
  }, [outerOrbitPath]);

  // Smoothly travel the 5 skill chips along the outer rounded pentagon perimeter
  useAnimationFrame((time) => {
    if (shouldReduceMotion) return;
    const path = orbitPathRef.current;
    if (!path || typeof path.getTotalLength !== "function") return;
    const totalLen = path.getTotalLength();
    if (!totalLen) return;
    const cycleMs = 18000;

    ORBIT_CHIPS.forEach((chip, i) => {
      const el = chipRefs.current[i];
      if (!el) return;
      const progress = ((time / cycleMs) + chip.offset) % 1;
      const pt = path.getPointAtLength(progress * totalLen);
      el.style.left = `${pt.x}%`;
      el.style.top = `${pt.y}%`;
    });
  });

  // Desktop-only mouse parallax (backdrop max ±18px, photo max ±8px, opposite directions)
  const rawPhotoX = useMotionValue(0);
  const rawPhotoY = useMotionValue(0);
  const rawBackdropX = useMotionValue(0);
  const rawBackdropY = useMotionValue(0);

  const springCfg = { stiffness: 150, damping: 20 };
  const photoX = useSpring(rawPhotoX, springCfg);
  const photoY = useSpring(rawPhotoY, springCfg);
  const backdropX = useSpring(rawBackdropX, springCfg);
  const backdropY = useSpring(rawBackdropY, springCfg);

  // Scroll-linked shrink (1 -> 0.88) and fade (1 -> 0.5) past hero
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || isTouchDevice || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      rawPhotoX.set(nx * 8);
      rawPhotoY.set(ny * 8);
      rawBackdropX.set(-nx * 18);
      rawBackdropY.set(-ny * 18);
    },
    [isTouchDevice, rawBackdropX, rawBackdropY, rawPhotoX, rawPhotoY, shouldReduceMotion]
  );

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    rawPhotoX.set(0);
    rawPhotoY.set(0);
    rawBackdropX.set(0);
    rawBackdropY.set(0);
  }, [rawBackdropX, rawBackdropY, rawPhotoX, rawPhotoY]);

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="stage-container relative mx-auto flex items-center justify-center"
    >
      {/* Hidden SVG clipPath definitions for the polygon backdrop and pop-out portrait */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="pentagon-backdrop-clip" clipPathUnits="objectBoundingBox">
            <path d={innerClipPath} />
          </clipPath>
          <clipPath id="pentagon-portrait-clip" clipPathUnits="objectBoundingBox">
            <path d={popoutClipPath} />
          </clipPath>
        </defs>
      </svg>

      {/* Animated Backdrop: Ambient glow + outer dashed pentagon line + 5 traveling chips */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
        animate={{
          opacity: 1,
          scale: hovered && !shouldReduceMotion ? 1.04 : 1,
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={shouldReduceMotion ? undefined : { x: backdropX, y: backdropY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {/* Soft centered ambient glow */}
        <div
          className={`absolute h-[80cqw] w-[80cqw] rounded-full blur-2xl transition-opacity duration-300 ${
            hovered ? "opacity-45" : "opacity-20"
          }`}
          style={{
            background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />

        {/* Outer dashed pentagon orbit line + chips traveling along its perimeter */}
        <div className="relative h-full w-full">
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            <path
              ref={orbitPathRef}
              d={outerOrbitPath}
              stroke="var(--border-accent)"
              strokeWidth="0.6"
              strokeDasharray="2.2 2.2"
              strokeLinecap="round"
            />
          </svg>

          {ORBIT_CHIPS.map((chip, index) => (
            <div
              key={chip.label}
              ref={(el) => {
                chipRefs.current[index] = el;
              }}
              style={{ backgroundColor: "var(--stage-chip-bg)" }}
              className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[var(--border)] shadow-sm transition-colors duration-300 sm:h-9 sm:w-9"
              title={chip.label}
            >
              <ChipIcon label={chip.label} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Rounded Pentagon Portrait Frame integrated into the website theme */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: photoX,
                y: photoY,
                scale: scrollScale,
                opacity: scrollOpacity,
              }
        }
        className="relative z-10 flex items-center justify-center"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: hovered ? -6 : [0, -5, 0],
                  scale: hovered ? 1.03 : 1,
                }
          }
          transition={
            hovered
              ? { type: "spring", stiffness: 220, damping: 20 }
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
          className="stage-portrait-frame relative"
          style={{
            filter: hovered
              ? "drop-shadow(0 16px 32px rgba(79, 70, 229, 0.25))"
              : "drop-shadow(0 12px 24px rgba(0, 0, 0, 0.18))",
          }}
        >
          {/* Clipped polygon backdrop behind the portrait */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: "url(#pentagon-backdrop-clip)",
              background:
                "radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 20%, var(--bg-elevated)) 0%, var(--bg-elevated) 82%)",
            }}
          >
            {/* Subtle decorative line-art inside the polygon behind the portrait */}
            <svg
              viewBox="0 0 100 112.8"
              aria-hidden="true"
              className="pointer-events-none h-full w-full opacity-25"
              fill="none"
            >
              <path
                d="M 6 66 Q 22 38 35 60 T 62 56 T 94 48"
                stroke="var(--accent)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M 10 75 Q 26 47 39 69 T 68 65 T 96 57"
                stroke="var(--text-muted)"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Crisp polygon border stroke */}
          <svg
            viewBox="0 0 100 112.8"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            fill="none"
          >
            <path
              d={innerFramePath}
              stroke="var(--border-accent)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>

          {/* Pop-out portrait: head rises above the polygon top, body clipped cleanly inside */}
          <div
            className="relative z-20 h-full w-full overflow-hidden"
            style={{ clipPath: "url(#pentagon-portrait-clip)" }}
          >
            <Image
              src={withBasePath(SITE_CONFIG.profileImage)}
              alt={`${SITE_CONFIG.fullName}, ${SITE_CONFIG.role}`}
              width={880}
              height={968}
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 60vw, 320px"
              className={`h-full w-full object-contain object-bottom transition-transform duration-500 ${
                hovered ? "scale-[1.04]" : "scale-100"
              }`}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
