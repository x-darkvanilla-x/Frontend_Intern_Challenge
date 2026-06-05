"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function CourseGridError() {
  const router = useRouter();

  return (
    <div
      className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center text-center relative overflow-hidden grain"
      style={{
        borderRadius: "var(--radius-xl)",
        padding: "2.5rem 2rem",
        background: "rgba(239, 68, 68, 0.02)",
        border: "1px solid rgba(239, 68, 68, 0.12)",
        minHeight: 220,
      }}
    >
      {/* Background ambient glow red */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "rgba(239, 68, 68, 0.05)",
          filter: "blur(35px)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        <div
          className="flex items-center justify-center"
          style={{
            width: 46,
            height: 46,
            borderRadius: "var(--radius-md)",
            background: "rgba(239, 68, 68, 0.08)",
            border: "1px solid rgba(239, 68, 68, 0.18)",
          }}
        >
          <AlertTriangle size={20} color="#ef4444" />
        </div>

        <div>
          <h3
            className="text-sm font-semibold"
            style={{ color: "#f1f5f9", marginBottom: 4 }}
          >
            Failed to connect to Supabase
          </h3>
          <p className="text-xs" style={{ color: "#64748b", maxWidth: 320 }}>
            Could not fetch courses from the database. Please verify your connection status and environment variables.
          </p>
        </div>

        <button
          onClick={() => router.refresh()}
          className="flex items-center gap-1.5 text-xs font-semibold"
          style={{
            marginTop: "0.5rem",
            padding: "0.5rem 1rem",
            borderRadius: "var(--radius-md)",
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            color: "#f1f5f9",
            cursor: "pointer",
            transition: "background 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
          }}
        >
          <RefreshCw size={12} />
          Retry Connection
        </button>
      </motion.div>
    </div>
  );
}
