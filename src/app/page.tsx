import { Suspense } from "react";
import DashboardShell from "@/components/DashboardShell";
import HeroTile from "@/components/HeroTile";
import ActivityTile from "@/components/ActivityTile";
import CourseGrid from "@/components/CourseGrid";
import ViewAllButton from "@/components/ViewAllButton";
import { CourseSectionSkeleton } from "@/components/Skeletons";

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div style={{ padding: "1.5rem 2rem" }}>
        {/* ── Section label ── */}
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: "1.25rem" }}
        >
          <h2
            className="text-xs font-semibold uppercase"
            style={{
              color: "#475569",
              letterSpacing: "0.12em",
            }}
          >
            Overview
          </h2>
          <span className="text-xs" style={{ color: "#334155" }}>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        {/* ── Bento Grid ── */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: "1.25rem" }}
        >
          {/* Hero — spans 2 cols on desktop */}
          <section className="col-span-1 md:col-span-2 lg:col-span-2 min-w-0">
            <HeroTile index={0} />
          </section>

          {/* Activity — 1 col */}
          <section className="col-span-1 min-w-0">
            <ActivityTile index={1} />
          </section>

          {/* ── Active Courses label row ── */}
          <div
            className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center justify-between"
            style={{ marginTop: "0.75rem" }}
          >
            <h2
              className="text-xs font-semibold uppercase"
              style={{
                color: "#475569",
                letterSpacing: "0.12em",
              }}
            >
              Active Courses
            </h2>
            <ViewAllButton />
          </div>

          {/* Course cards — Server Component with Suspense fallback */}
          <Suspense fallback={<CourseSectionSkeleton />}>
            <CourseGrid />
          </Suspense>
        </div>
      </div>
    </DashboardShell>
  );
}
