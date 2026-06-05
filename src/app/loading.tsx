import {
  HeroTileSkeleton,
  ActivityTileSkeleton,
  CourseSectionSkeleton,
} from "@/components/Skeletons";

export default function Loading() {
  return (
    <div style={{ padding: "1.5rem 2rem" }}>
      {/* Section label skeleton */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: "1.25rem" }}
      >
        <div
          className="skeleton"
          style={{ height: 12, width: 72, borderRadius: 4 }}
        />
        <div
          className="skeleton"
          style={{ height: 12, width: 140, borderRadius: 4 }}
        />
      </div>

      {/* Bento grid skeleton */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        style={{ gap: "1.25rem" }}
      >
        {/* Hero skeleton */}
        <div className="col-span-1 md:col-span-2 lg:col-span-2">
          <HeroTileSkeleton />
        </div>

        {/* Activity skeleton */}
        <div className="col-span-1">
          <ActivityTileSkeleton />
        </div>

        {/* Course label skeleton */}
        <div
          className="col-span-1 md:col-span-2 lg:col-span-3"
          style={{ marginTop: "0.75rem" }}
        >
          <div
            className="skeleton"
            style={{ height: 12, width: 110, borderRadius: 4 }}
          />
        </div>

        {/* Course card skeletons */}
        <CourseSectionSkeleton />
      </div>
    </div>
  );
}
