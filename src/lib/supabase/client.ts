import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        // Ensure magic links use PKCE flow correctly.
        flowType: "pkce",
        // Keep the user signed in across reloads / restarts.
        persistSession: true,
        // Automatically refresh the access token before it expires.
        autoRefreshToken: true,
        // Let Supabase pick up sessions from /auth/callback URLs.
        detectSessionInUrl: true,
      },
    }
  );
}
