import { createClient } from "@supabase/supabase-js";

/* ─── Types ─── */
export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

/* ─── Environment ─── */
const supabaseUrl =
  process.env.SUPABASE_URL ??
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "";
const supabaseAnonKey =
  process.env.SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

/** Returns true when Supabase env vars look valid enough to attempt a connection. */
function isConfigured(): boolean {
  try {
    if (!supabaseUrl || !supabaseAnonKey) return false;
    new URL(supabaseUrl);
    return true;
  } catch {
    return false;
  }
}

/* ─── Server-side Client ─── */
export function createServerClient() {
  return createClient(supabaseUrl, supabaseAnonKey);
}

/* ─── Data Fetchers ─── */
export async function fetchCourses(): Promise<Course[] | null> {
  if (!isConfigured()) {
    console.warn("[supabase] Not configured — returning empty array.");
    return [];
  }

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("[supabase] Fetch error:", error.message);
      return null;
    }

    return (data as Course[]) ?? [];
  } catch (err) {
    console.error("[supabase] Unexpected error:", err);
    return null;
  }
}

