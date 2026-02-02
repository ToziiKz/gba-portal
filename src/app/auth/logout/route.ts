import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

async function signOut(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/", req.url));

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            res.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Clears Supabase auth cookies (sb-*) for SSR/middleware.
  await supabase.auth.signOut();

  // Also clear our legacy/demo cookies.
  ["gba_role", "gba_team", "gba_active_team_id"].forEach((name) => {
    res.cookies.set(name, "", { path: "/", maxAge: 0 });
  });

  return res;
}

export async function GET(req: NextRequest) {
  return signOut(req);
}

export async function POST(req: NextRequest) {
  return signOut(req);
}
