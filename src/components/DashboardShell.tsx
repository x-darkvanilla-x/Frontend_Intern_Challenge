"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      // Automatically collapse sidebar on tablet viewports (768px to 1024px)
      if (width >= 768 && width <= 1024) {
        setCollapsed(true);
      } else if (width > 1024) {
        setCollapsed(false);
      }
    };

    // Run on mount to set initial responsive state
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar />
        <main
          id="main-content"
          className="flex-1 overflow-y-auto"
          style={{
            background: "var(--bg-primary)",
            paddingBottom: "6rem",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

