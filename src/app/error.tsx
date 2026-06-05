"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="flex items-center justify-center"
      style={{ minHeight: "50vh", padding: "2rem" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="flex flex-col items-center gap-5 text-center"
        style={{ maxWidth: 380 }}
      >
        {/* Error icon */}
        <div
          className="flex items-center justify-center"
          style={{
            width: 56,
            height: 56,
            borderRadius: "var(--radius-xl)",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.15)",
          }}
        >
          <AlertTriangle size={24} color="#ef4444" />
        </div>

        <div>
          <h2
            className="text-lg font-semibold"
            style={{ color: "#f1f5f9", marginBottom: 6 }}
          >
            Something went wrong
          </h2>
          <p className="text-sm" style={{ color: "#475569" }}>
            {error.message ||
              "Failed to load dashboard data. Please try again."}
          </p>
        </div>

        <button
          onClick={reset}
          className="flex items-center gap-2 text-sm font-semibold"
          style={{
            padding: "0.625rem 1.5rem",
            borderRadius: "var(--radius-md)",
            background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(139,92,246,0.3)",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          <RefreshCw size={14} />
          Try again
        </button>
      </motion.div>
    </div>
  );
}
