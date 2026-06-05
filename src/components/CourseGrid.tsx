import { fetchCourses } from "@/lib/supabase";
import CourseCard from "./CourseCard";
import CourseGridError from "./CourseGridError";
import type { Course } from "@/lib/supabase";

/* ─── Mock fallback when Supabase is not configured ─── */
const MOCK_COURSES: Course[] = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "atom", created_at: "" },
  { id: "2", title: "TypeScript Mastery", progress: 42, icon_name: "code-2", created_at: "" },
  { id: "3", title: "System Design Fundamentals", progress: 88, icon_name: "network", created_at: "" },
  { id: "4", title: "Node.js & REST APIs", progress: 20, icon_name: "server", created_at: "" },
];

/**
 * Server Component that fetches courses from Supabase.
 * Falls back to mock data when the DB is not configured.
 */
export default async function CourseGrid() {
  const courses = await fetchCourses();

  if (courses === null) {
    return <CourseGridError />;
  }

  const finalCourses = courses.length === 0 ? MOCK_COURSES : courses;

  return (
    <>
      {finalCourses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </>
  );
}

