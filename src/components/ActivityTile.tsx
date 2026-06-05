"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

/* ─── Deterministic contribution data (same on server + client) ─── */
const WEEKS: number[][] = [
  [0, 1, 2, 0, 3, 1, 0],
  [2, 3, 1, 0, 2, 4, 1],
  [0, 0, 2, 3, 1, 0, 2],
  [1, 2, 0, 4, 2, 3, 0],
  [0, 3, 2, 1, 0, 2, 3],
  [1, 0, 3, 2, 4, 1, 0],
  [2, 1, 0, 3, 1, 2, 4],
  [0, 2, 3, 1, 0, 4, 2],
  [3, 1, 2, 0, 2, 3, 1],
  [1, 4, 0, 2, 3, 1, 2],
  [2, 1, 3, 2, 0, 4, 1],
  [3, 2, 4, 3, 2, 1, 4],
];

const INTENSITY = [
  "rgba(255,255,255,0.04)",
  "rgba(139,92,246,0.2)",
  "rgba(139,92,246,0.38)",
  "rgba(139,92,246,0.6)",
  "rgba(139,92,246,0.9)",
];

const DAY_LABELS = ["", "M", "", "W", "", "F", ""];
const totalSessions = WEEKS.flat().filter(Boolean).length;

interface ActivityTileProps {
  index: number;
}

export default function ActivityTile({ index }: ActivityTileProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay: index * 0.08,
      }}
      whileHover={{
        scale: 1.01,
        boxShadow: "0 8px 40px rgba(139,92,246,0.1)",
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="relative overflow-hidden grain h-full"
      style={{
        borderRadius: "var(--radius-xl)",
        padding: "1.5rem",
        background:
          "linear-gradient(145deg, #0c0c18 0%, #0f0f18 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
      aria-label="Learning activity chart"
    >
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: -20,
          left: "50%",
          transform: "translateX(-50%)",
          width: 180,
          height: 100,
          borderRadius: "50%",
          background: "rgba(139,92,246,0.06)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: "1.25rem" }}
        >
          <div className="flex items-center gap-2">
            <Activity size={15} color="#8b5cf6" />
            <h2
              className="text-sm font-semibold"
              style={{ color: "#f1f5f9" }}
            >
              Learning Activity
            </h2>
          </div>
          <span className="text-xs" style={{ color: "#475569" }}>
            Last 12 weeks
          </span>
        </div>

        {/* ── Stats ── */}
        <div className="flex gap-5" style={{ marginBottom: "1.25rem" }}>
          <div>
            <p
              className="text-2xl font-bold"
              style={{ color: "#8b5cf6" }}
            >
              {totalSessions}
            </p>
            <p className="text-xs" style={{ color: "#475569" }}>
              Sessions
            </p>
          </div>
          <div
            style={{
              width: 1,
              background: "rgba(255,255,255,0.06)",
              alignSelf: "stretch",
            }}
          />
          <div>
            <p
              className="text-2xl font-bold"
              style={{ color: "#06b6d4" }}
            >
              14
            </p>
            <p className="text-xs" style={{ color: "#475569" }}>
              Day streak
            </p>
          </div>
        </div>

        {/* ── Contribution grid ── */}
        <div className="flex gap-0.5 overflow-x-auto flex-1 pb-1">
          {/* Day labels */}
          <div
            className="flex flex-col gap-0.5 shrink-0"
            style={{ marginRight: 4 }}
          >
            {DAY_LABELS.map((d, i) => (
              <div
                key={i}
                className="flex items-center justify-center"
                style={{
                  width: 14,
                  height: 14,
                  color: "#334155",
                  fontSize: "8px",
                  lineHeight: 1,
                }}
              >
                {d}
              </div>
            ))}
          </div>
          {/* Weeks */}
          {WEEKS.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-0.5 shrink-0">
              {week.map((val, di) => (
                <motion.div
                  key={di}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    background: INTENSITY[val],
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.5 + (wi * 7 + di) * 0.004,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  title={`${val} session${val !== 1 ? "s" : ""}`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* ── Legend ── */}
        <div
          className="flex items-center gap-1 justify-end"
          style={{ marginTop: "0.75rem" }}
        >
          <span className="text-xs" style={{ color: "#334155", marginRight: 2 }}>
            Less
          </span>
          {INTENSITY.map((color, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                background: color,
              }}
            />
          ))}
          <span className="text-xs" style={{ color: "#334155", marginLeft: 2 }}>
            More
          </span>
        </div>
      </div>
    </motion.section>
  );
}
