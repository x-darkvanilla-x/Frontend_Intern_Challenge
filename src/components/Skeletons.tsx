/* ─── Skeleton loaders with subtle shimmer animation ─── */

export function CourseCardSkeleton() {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius: "var(--radius-xl)",
        background: "rgba(12, 12, 20, 0.8)",
        border: "1px solid rgba(255,255,255,0.05)",
        padding: "1.5rem",
      }}
      aria-hidden="true"
    >
      <div className="flex flex-col gap-4">
        {/* Icon + badge */}
        <div className="flex items-start justify-between">
          <div
            className="skeleton"
            style={{ width: 42, height: 42, borderRadius: "var(--radius-md)" }}
          />
          <div
            className="skeleton"
            style={{ width: 44, height: 22, borderRadius: 100 }}
          />
        </div>
        {/* Title */}
        <div className="flex flex-col gap-2">
          <div
            className="skeleton"
            style={{ height: 14, width: "75%", borderRadius: 6 }}
          />
          <div
            className="skeleton"
            style={{ height: 12, width: "45%", borderRadius: 6 }}
          />
        </div>
        {/* Progress */}
        <div>
          <div
            className="skeleton"
            style={{ height: 6, width: "100%", borderRadius: 100 }}
          />
          <div
            className="flex justify-between"
            style={{ marginTop: "0.5rem" }}
          >
            <div
              className="skeleton"
              style={{ height: 12, width: 48, borderRadius: 4 }}
            />
            <div
              className="skeleton"
              style={{ height: 12, width: 28, borderRadius: 4 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CourseSectionSkeleton() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </>
  );
}

export function HeroTileSkeleton() {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius: "var(--radius-xl)",
        background: "rgba(12, 12, 20, 0.8)",
        border: "1px solid rgba(255,255,255,0.05)",
        padding: "1.75rem 2rem",
        minHeight: 240,
      }}
      aria-hidden="true"
    >
      <div className="flex flex-col gap-5">
        <div>
          <div
            className="skeleton"
            style={{ height: 12, width: 100, borderRadius: 6, marginBottom: 8 }}
          />
          <div
            className="skeleton"
            style={{ height: 32, width: "55%", borderRadius: 8, marginBottom: 8 }}
          />
          <div
            className="skeleton"
            style={{ height: 12, width: "40%", borderRadius: 6 }}
          />
        </div>
        <div className="flex gap-2">
          <div
            className="skeleton"
            style={{ height: 20, width: 110, borderRadius: 6 }}
          />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="skeleton"
              style={{ width: 30, height: 30, borderRadius: "var(--radius-sm)" }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="skeleton"
              style={{ height: 64, borderRadius: "var(--radius-md)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ActivityTileSkeleton() {
  return (
    <div
      className="overflow-hidden h-full"
      style={{
        borderRadius: "var(--radius-xl)",
        background: "rgba(12, 12, 20, 0.8)",
        border: "1px solid rgba(255,255,255,0.05)",
        padding: "1.5rem",
        minHeight: 240,
      }}
      aria-hidden="true"
    >
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <div
            className="skeleton"
            style={{ height: 14, width: 130, borderRadius: 6 }}
          />
          <div
            className="skeleton"
            style={{ height: 12, width: 80, borderRadius: 6 }}
          />
        </div>
        <div className="flex gap-5">
          <div>
            <div
              className="skeleton"
              style={{ height: 28, width: 40, borderRadius: 6, marginBottom: 4 }}
            />
            <div
              className="skeleton"
              style={{ height: 12, width: 55, borderRadius: 4 }}
            />
          </div>
          <div>
            <div
              className="skeleton"
              style={{ height: 28, width: 30, borderRadius: 6, marginBottom: 4 }}
            />
            <div
              className="skeleton"
              style={{ height: 12, width: 55, borderRadius: 4 }}
            />
          </div>
        </div>
        <div
          className="skeleton flex-1"
          style={{ borderRadius: "var(--radius-sm)", minHeight: 100 }}
        />
      </div>
    </div>
  );
}
