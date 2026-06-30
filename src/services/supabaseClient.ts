import { createClient } from "@supabase/supabase-js";

// Note: In a Vite frontend, environment variables must be prefixed with VITE_ to be exposed to the client.
// If your variables in .env do not have the VITE_ prefix, they will not be available here.
const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || import.meta.env.SUPABASE_URL || "") as string;
const supabaseKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.SUPABASE_PUBLISHABLE_KEY || "") as string;

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    "Missing Supabase credentials. Make sure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are set."
  );
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseKey || "placeholder-key"
);
