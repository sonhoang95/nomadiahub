import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Environment variables for Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Lazy-loaded Supabase client (only created when needed)
let _supabaseClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (_supabaseClient) {
    return _supabaseClient;
  }

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error(
      "Supabase environment variables not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  _supabaseClient = createClient(supabaseUrl, supabasePublishableKey);
  return _supabaseClient;
}

// For backwards compatibility - will throw if not configured
export const supabase = {
  get storage() {
    return getSupabaseClient().storage;
  },
};

// Server-side client with service role for admin operations
export function createServerClient(): SupabaseClient {
  const supabaseServiceKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error(
      "Supabase server environment variables not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY.",
    );
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

// Storage bucket names
export const STORAGE_BUCKETS = {
  DESIGN_PHOTOS: "design-photos",
  DESIGN_RENDERS: "design-renders",
  FINISH_SCHEDULES: "finish-schedules",
} as const;

export type StorageBucket =
  (typeof STORAGE_BUCKETS)[keyof typeof STORAGE_BUCKETS];
