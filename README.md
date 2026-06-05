# 🚀 NexLearn — Next-Gen Student Dashboard

A futuristic, highly animated, and performant education platform dashboard built with **Next.js (App Router)**, **Supabase**, **Tailwind CSS**, and **Framer Motion**.

---

## 🎨 Theme & Visual Style
- **Dark Mode Only**: Built with near-black background tones (`#06060a`) accented by subtle violet and cyan glows.
- **Bento Grid Layout**: Organized into clean tiles: a large Hero greetings and streak tracker, a GitHub-style Learning Activity grid, and dynamic active course progression cards.
- **Micro-animations**: Elements respond to hover states with hardware-accelerated scale transforms and 3D tilts using custom spring physics.

---

## 🏗️ Architectural Decisions & Component Split
We leveraged Next.js App Router's server-first model to achieve fast load times and clean data separation:

### 📡 Server Components (RSC)
- **`CourseGrid`**: Server Component responsible for querying Supabase to retrieve active courses. This secures database calls from the client, keeps environment keys off the client bundle, and allows streaming HTML via Suspense.

### ⚡ Client Components
- **`Sidebar`**: Manages collapsing modes, mobile navigation states, and micro-interactions (e.g., the `layoutId` pill highlight that snaps when selecting active tabs).
- **`DashboardShell`**: Handles responsive media listeners to automatically collapse the sidebar on tablet viewports.
- **`CourseCard`**: Implements mouse coordinates tracking to perform 3D card tilt and renders progress bars.
- **`CourseGridError`**: Interactive inline error tile containing a retry mechanism using Next.js router refresh.
- **`HeroTile` & `ActivityTile`**: Animate entrance states on page load.

---

## 🛠️ Database Setup & Seed Data
Create a table inside your Supabase PostgreSQL instance:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'atom'),
  ('TypeScript Mastery', 42, 'code-2'),
  ('System Design Fundamentals', 88, 'network'),
  ('Node.js & REST APIs', 20, 'server');
```

---

## 🔒 Security & Environment Variables
To ensure environment variables are handled securely:
1. **Server-Side Operations**: The codebase looks for private, server-only variables (`SUPABASE_URL` and `SUPABASE_ANON_KEY`) which remain secure.
2. **Backward Compatibility**: If only client-exposed keys (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`) are present, it falls back to them automatically.

---

## ⚡ Key Optimizations & Zero Layout Shifts
- **GPU-Accelerated Progress Bars**: To prevent browser layout recalculation/repaints during course loading, the progress bar animation was refactored to use `scaleX` and `transformOrigin: "left"`. This updates the filled bar using GPU composition rather than triggering CPU-heavy `width` style mutations.
- **Skeleton Shimmer & Pulse**: Loader skeletons combine a CSS linear-gradient translation (shimmer) with a subtle breath-like opacity transition (pulse) for a high-fidelity visual cue while data loads.
- **Graceful Fault Tolerance**: If connection to Supabase fails, the dashboard renders an inline error card showing a "Retry Connection" button that calls `router.refresh()`, preserving the visual stability of the remaining Hero and Activity metrics.
