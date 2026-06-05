"use client";

import { motion } from "framer-motion";
import { Flame, Zap, Target, Award, TrendingUp } from "lucide-react";

/* ─── Static data ─── */
const STREAK_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

const STATS = [
  { label: "Day Streak", value: "14", icon: Flame, color: "#f97316" },
  { label: "XP Today", value: "340", icon: Zap, color: "#eab308" },
  { label: "Goals Met", value: "3/5", icon: Target, color: "#8b5cf6" },
  { label: "Rank", value: "#42", icon: Award, color: "#06b6d4" },
];

function getTimeOfDay(): string {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}

interface HeroTileProps {
  index: number;
}

export default function HeroTile({ index }: HeroTileProps) {
  const currentDay = new Date().getDay(); // 0=Sun
  const todayIdx = (currentDay + 6) % 7; // shift so Mon=0

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: index * 0.08,
      }}
      whileHover={{
        scale: 1.005,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="relative overflow-hidden grain"
      style={{
        borderRadius: "var(--radius-xl)",
        padding: "1.75rem 2rem",
        background:
          "linear-gradient(135deg, #0c0c18 0%, #120e24 40%, #0d1520 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
        minHeight: 240,
      }}
      aria-label="Welcome hero section"
    >
      {/* Ambient glow orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -60,
          left: -40,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(139, 92, 246, 0.1)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: -40,
          right: 40,
          width: 240,
          height: 180,
          borderRadius: "50%",
          background: "rgba(59, 130, 246, 0.06)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute pointer-events-none float-slow"
        style={{
          top: 20,
          right: 80,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "rgba(6, 182, 212, 0.06)",
          filter: "blur(30px)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-5 h-full">
        {/* ── Greeting ── */}
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <TrendingUp size={14} color="#8b5cf6" />
            <p
              className="text-sm font-medium"
              style={{ color: "#8b5cf6" }}
            >
              Good {getTimeOfDay()} ✨
            </p>
          </div>
          <h1
            className="text-2xl sm:text-3xl font-bold leading-tight"
            style={{ color: "#f1f5f9" }}
          >
            Welcome back,{" "}
            <span className="gradient-text">Alex</span>
          </h1>
          <p className="text-sm mt-1.5" style={{ color: "#475569" }}>
            You&apos;re on a roll — keep your streak alive today.
          </p>
        </div>

        {/* ── Streak calendar ── */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Flame size={16} color="#f97316" />
            <span
              className="text-sm font-semibold"
              style={{ color: "#f97316" }}
            >
              14-day streak
            </span>
          </div>
          <div className="flex gap-1.5">
            {STREAK_LABELS.map((day, i) => {
              const isActive = i <= todayIdx;
              const isToday = i === todayIdx;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.3 + i * 0.06,
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  className="flex items-center justify-center text-xs font-bold"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "var(--radius-sm)",
                    background: isActive
                      ? isToday
                        ? "linear-gradient(135deg, #f97316, #ef4444)"
                        : "rgba(249,115,22,0.2)"
                      : "rgba(255,255,255,0.04)",
                    color: isActive
                      ? isToday
                        ? "#fff"
                        : "#f97316"
                      : "#475569",
                    boxShadow: isToday
                      ? "0 0 16px rgba(249,115,22,0.4)"
                      : "none",
                    border: isToday
                      ? "1px solid rgba(249,115,22,0.5)"
                      : "1px solid transparent",
                  }}
                  title={`${day}${isToday ? " (today)" : ""}`}
                >
                  {isActive ? "🔥" : day}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-auto">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.35 + i * 0.08,
                  type: "spring",
                  stiffness: 300,
                  damping: 24,
                }}
                className="flex flex-col gap-1"
                style={{
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius-md)",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div className="flex items-center gap-1.5">
                  <Icon size={13} color={stat.color} />
                  <span
                    className="text-xs"
                    style={{ color: "#475569" }}
                  >
                    {stat.label}
                  </span>
                </div>
                <p
                  className="text-xl font-bold"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}
