"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Search, Sparkles } from "lucide-react";

export default function TopBar() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between gap-4"
      style={{
        padding: "0.875rem 2rem",
        background: "rgba(6, 6, 10, 0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      {/* ── Search ── */}
      <motion.div
        animate={{ width: searchFocused ? 340 : 260 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative hidden sm:block"
      >
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: "#475569" }}
        />
        <input
          id="search-input"
          type="search"
          placeholder="Search courses, lessons…"
          aria-label="Search courses and lessons"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full text-sm outline-none"
          style={{
            padding: "0.5rem 1rem 0.5rem 2.25rem",
            borderRadius: "var(--radius-md)",
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${searchFocused ? "rgba(139,92,246,0.35)" : "rgba(255,255,255,0.06)"}`,
            color: "#f1f5f9",
            boxShadow: searchFocused
              ? "0 0 0 3px rgba(139,92,246,0.08)"
              : "none",
            transition: "border-color 0.25s, box-shadow 0.25s",
          }}
        />
      </motion.div>

      {/* ── Mobile label ── */}
      <div className="flex items-center gap-2 sm:hidden">
        <Sparkles size={16} color="#8b5cf6" />
        <span className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
          Dashboard
        </span>
      </div>

      {/* ── Right actions ── */}
      <div className="flex items-center gap-2">
        <button
          id="notification-bell"
          aria-label="View notifications"
          className="relative flex items-center justify-center"
          style={{
            width: 38,
            height: 38,
            borderRadius: "var(--radius-md)",
            background: "transparent",
            border: "none",
            color: "#64748b",
            cursor: "pointer",
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.color = "#94a3b8";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#64748b";
          }}
        >
          <Bell size={18} />
          <span
            className="absolute rounded-full"
            style={{
              top: 8,
              right: 8,
              width: 7,
              height: 7,
              background: "#8b5cf6",
              boxShadow: "0 0 6px rgba(139,92,246,0.6)",
            }}
          />
        </button>

        {/* ── Avatar ── */}
        <button
          id="user-avatar"
          aria-label="User profile"
          className="flex items-center justify-center text-white text-sm font-bold shrink-0"
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
            border: "2px solid rgba(139,92,246,0.3)",
            cursor: "pointer",
          }}
        >
          AJ
        </button>
      </div>
    </header>
  );
}
