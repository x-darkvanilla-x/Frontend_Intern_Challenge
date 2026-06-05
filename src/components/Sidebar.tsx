"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Calendar,
  Settings,
  Bell,
  ChevronLeft,
  GraduationCap,
  LogOut,
  User,
} from "lucide-react";

/* ─── Types ─── */
interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen, badge: 4 },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "schedule", label: "Schedule", icon: Calendar },
  { id: "notifications", label: "Notifications", icon: Bell, badge: 3 },
  { id: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const [activeId, setActiveId] = useState("dashboard");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ── Mobile: bottom navigation bar ── */
  if (isMobile) {
    return (
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around"
        style={{
          padding: "0.5rem 0.25rem",
          background: "rgba(6, 6, 10, 0.92)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className="relative flex flex-col items-center gap-1 rounded-xl"
              style={{
                padding: "0.5rem 0.75rem",
                color: isActive ? "#a78bfa" : "#475569",
                transition: "color 0.2s",
              }}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-active-bg"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: "rgba(139, 92, 246, 0.1)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
              <span
                className="relative z-10 font-medium"
                style={{ fontSize: "10px" }}
              >
                {item.label.split(" ")[0]}
              </span>
              {item.badge && (
                <span
                  className="absolute top-0.5 right-0 flex items-center justify-center rounded-full text-white"
                  style={{
                    width: 16,
                    height: 16,
                    fontSize: "9px",
                    fontWeight: 700,
                    background: "#8b5cf6",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    );
  }

  /* ── Desktop / Tablet: sidebar ── */
  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex flex-col h-screen shrink-0"
      style={{
        background: "rgba(8, 8, 14, 0.95)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(255,255,255,0.05)",
      }}
      aria-label="Main navigation"
    >
      {/* ── Logo ── */}
      <div
        className="flex items-center gap-3 overflow-hidden"
        style={{ padding: "1.5rem 1.25rem 1rem" }}
      >
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            width: 38,
            height: 38,
            borderRadius: "var(--radius-md)",
            background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
            boxShadow: "0 4px 20px rgba(139, 92, 246, 0.3)",
          }}
        >
          <GraduationCap size={18} color="white" strokeWidth={2.5} />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="font-bold text-lg whitespace-nowrap gradient-text"
            >
              NexLearn
            </motion.span>
          )}
        </AnimatePresence>
        {/* ── Collapse toggle ── */}
        <button
          onClick={onToggle}
          className="absolute z-10 flex items-center justify-center"
          style={{
            top: "50%", // Center vertically
            right: -12, // Or use 'left' if you prefer, but 'right' allows it to sit on the edge
            transform: "translateY(-50%)", // Perfect vertical centering
            width: 24,
            height: 24,
            borderRadius: "50%",
            background: "#13131a",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#94a3b8",
            cursor: "pointer",
          }}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <motion.div
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronLeft size={12} />
          </motion.div>
        </button>
      </div>

      {/* ── Section label ── */}
      <AnimatePresence>
        {!collapsed && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-semibold uppercase"
            style={{
              fontSize: "10px",
              letterSpacing: "0.14em",
              color: "#334155",
              padding: "1rem 1.5rem 0.5rem",
            }}
          >
            Menu
          </motion.p>
        )}
      </AnimatePresence>

      {/* ── Nav items ── */}
      <ul
        className="flex flex-col gap-0.5 flex-1"
        style={{ padding: "0 0.75rem" }}
        role="list"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <button
                id={`nav-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className="relative w-full flex items-center gap-3 overflow-hidden group"
                style={{
                  padding: "0.625rem 0.75rem",
                  borderRadius: "var(--radius-md)",
                  color: isActive ? "#f1f5f9" : "#64748b",
                  cursor: "pointer",
                  border: "none",
                  background: "transparent",
                  transition: "color 0.2s",
                  justifyContent: collapsed ? "center" : "start",
                }}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
              >
                {/* Active highlight with layoutId for smooth transitions */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0"
                    style={{
                      borderRadius: "var(--radius-md)",
                      background:
                        "linear-gradient(135deg, rgba(139,92,246,0.14), rgba(59,130,246,0.08))",
                      border: "1px solid rgba(139,92,246,0.15)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 shrink-0">
                  <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
                </span>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.15 }}
                      className="relative z-10 text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!collapsed && item.badge && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative z-10 ml-auto text-xs font-bold rounded-full"
                    style={{
                      padding: "2px 8px",
                      background: "rgba(139,92,246,0.15)",
                      color: "#a78bfa",
                    }}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* ── User profile card ── */}
      <div
        className="flex items-center gap-3 overflow-hidden"
        style={{
          margin: "0 0.75rem 1.25rem",
          padding: "0.75rem",
          borderRadius: "var(--radius-md)",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          className="shrink-0 flex items-center justify-center"
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
          }}
        >
          <User size={14} color="white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 min-w-0"
            >
              <p
                className="text-sm font-semibold truncate"
                style={{ color: "#f1f5f9" }}
              >
                Alex Johnson
              </p>
              <p className="text-xs truncate" style={{ color: "#475569" }}>
                Pro Student
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {!collapsed && (
          <button
            aria-label="Log out"
            className="shrink-0"
            style={{
              color: "#475569",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#ef4444")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#475569")
            }
          >
            <LogOut size={14} />
          </button>
        )}
      </div>
    </motion.nav>
  );
}
