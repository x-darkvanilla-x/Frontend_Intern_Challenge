"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { LucideProps } from "lucide-react";
import type { Course } from "@/lib/supabase";

/* ─── Colour palettes per card index ─── */
const PALETTES = [
  {
    from: "rgba(139,92,246,0.12)",
    to: "rgba(59,130,246,0.06)",
    accent: "#8b5cf6",
    glow: "rgba(139,92,246,0.25)",
  },
  {
    from: "rgba(6,182,212,0.12)",
    to: "rgba(16,185,129,0.06)",
    accent: "#06b6d4",
    glow: "rgba(6,182,212,0.25)",
  },
  {
    from: "rgba(236,72,153,0.12)",
    to: "rgba(239,68,68,0.06)",
    accent: "#ec4899",
    glow: "rgba(236,72,153,0.25)",
  },
  {
    from: "rgba(234,179,8,0.12)",
    to: "rgba(249,115,22,0.06)",
    accent: "#eab308",
    glow: "rgba(234,179,8,0.25)",
  },
];

/* ─── Animated progress bar ─── */
function ProgressBar({ target, color }: { target: number; color: string }) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: 6,
        borderRadius: 100,
        background: "rgba(255,255,255,0.05)",
      }}
    >
      {/* Filled bar (using scaleX transform to avoid repaints/layout shifts) */}
      <motion.div
        className="absolute inset-y-0 left-0 w-full"
        style={{
          borderRadius: 100,
          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
          transformOrigin: "left",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: target / 100 }}
        transition={{ duration: 1.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.25 }}
      />
      {/* Shimmer highlight container */}
      <motion.div
        className="absolute inset-y-0 left-0 w-full overflow-hidden"
        style={{
          borderRadius: 100,
          transformOrigin: "left",
          pointerEvents: "none",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: target / 100 }}
        transition={{ duration: 1.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.25 }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "linear",
            delay: 1.65,
          }}
        />
      </motion.div>
    </div>
  );
}

/* ─── Dynamic Lucide icon ─── */
function DynamicIcon({
  name,
  size = 20,
  color,
}: {
  name: string;
  size?: number;
  color: string;
}) {
  // Convert kebab-case to PascalCase
  const pascalName = name
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("") as keyof typeof LucideIcons;

  const Icon = LucideIcons[pascalName] as
    | React.ComponentType<LucideProps>
    | undefined;

  if (!Icon) {
    return <LucideIcons.BookOpen size={size} color={color} />;
  }
  return <Icon size={size} color={color} />;
}

/* ─── Helpers ─── */
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "255,255,255";
  return `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`;
}

function progressLabel(p: number): string {
  if (p < 25) return "Just started";
  if (p < 50) return "In progress";
  if (p < 75) return "More than halfway!";
  if (p < 100) return "Almost there!";
  return "Completed 🎉";
}

/* ─── Component ─── */
interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const palette = PALETTES[index % PALETTES.length];
  const cardRef = useRef<HTMLElement>(null);

  // 3D tilt on mouse move
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [5, -5]),
    { stiffness: 300, damping: 30 }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-5, 5]),
    { stiffness: 300, damping: 30 }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rgb = hexToRgb(palette.accent);

  return (
    <motion.article
      ref={cardRef}
      id={`course-card-${index}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: 0.15 + index * 0.1,
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 8px 40px ${palette.glow}, 0 0 0 1px ${palette.glow}`,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 800,
        borderRadius: "var(--radius-xl)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden grain cursor-pointer"
    >
      {/* Radial gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          borderRadius: "var(--radius-xl)",
          background: `radial-gradient(ellipse at top left, ${palette.from} 0%, ${palette.to} 60%, transparent 100%)`,
        }}
      />
      {/* Dark fill */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          borderRadius: "var(--radius-xl)",
          background: "rgba(12, 12, 20, 0.82)",
        }}
      />

      <div
        className="relative z-10 flex flex-col gap-4"
        style={{ padding: "1.5rem" }}
      >
        {/* Icon + badge */}
        <div className="flex items-start justify-between">
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 42,
              height: 42,
              borderRadius: "var(--radius-md)",
              background: `rgba(${rgb}, 0.12)`,
              border: `1px solid rgba(${rgb}, 0.2)`,
            }}
          >
            <DynamicIcon
              name={course.icon_name}
              size={20}
              color={palette.accent}
            />
          </div>
          <span
            className="text-xs font-bold"
            style={{
              padding: "3px 10px",
              borderRadius: 100,
              background: `rgba(${rgb}, 0.1)`,
              color: palette.accent,
              border: `1px solid rgba(${rgb}, 0.18)`,
            }}
          >
            {course.progress}%
          </span>
        </div>

        {/* Title */}
        <div>
          <h2
            className="text-sm font-semibold leading-snug"
            style={{ color: "#f1f5f9" }}
          >
            {course.title}
          </h2>
          <p className="text-xs mt-1" style={{ color: "#475569" }}>
            {progressLabel(course.progress)}
          </p>
        </div>

        {/* Progress bar */}
        <div>
          <ProgressBar target={course.progress} color={palette.accent} />
          <div
            className="flex justify-between"
            style={{ marginTop: "0.5rem" }}
          >
            <span className="text-xs" style={{ color: "#334155" }}>
              Progress
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: palette.accent }}
            >
              {course.progress}%
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
