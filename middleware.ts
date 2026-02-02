import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const PROTECTED_PREFIXES = ["/dashboard", "/espace-club", "/staff"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!isProtected) return NextResponse.next();

  // Prepare a response so Supabase can set refreshed cookies
  const res = NextResponse.next();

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

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Read memberships (RLS should allow selecting own memberships)
  type MembershipRow = {
    role: "coach" | "admin" | "player";
    team_id: string | null;
    teams?: { name: string } | null;
  };

  const { data: memberships } = await supabase
    .from("memberships")
    .select("role, team_id, teams(name)")
    .eq("user_id", user.id)
    .returns<Array<MembershipRow>>();

  const isAdmin = (memberships || []).some((m) => m.role === "admin");
  const coachTeams = (memberships || []).filter((m) => m.role === "coach" && m.team_id);

  // Keep legacy cookies in sync for the current demo UI
  if (isAdmin) {
    res.cookies.set("gba_role", "admin", { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  }

  // If coach: require selecting an active team (or auto-select if only one)
  const activeTeamId = req.cookies.get("gba_active_team_id")?.value;

  if (coachTeams.length > 0 && !isAdmin) {
    if (!activeTeamId) {
      // If only one team, auto-select it
      if (coachTeams.length === 1 && coachTeams[0].team_id) {
        res.cookies.set("gba_active_team_id", coachTeams[0].team_id, {
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
          sameSite: "lax",
        });
        res.cookies.set("gba_role", "coach", { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
        res.cookies.set("gba_team", coachTeams[0].teams?.name || "", {
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
          sameSite: "lax",
        });
        return res;
      }

      const url = req.nextUrl.clone();
      url.pathname = "/staff/select-team";
      return NextResponse.redirect(url);
    }

    // Set display name for the active team (if we have it)
    const active = coachTeams.find((m) => m.team_id === activeTeamId);
    if (active) {
      res.cookies.set("gba_role", "coach", { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
      res.cookies.set("gba_team", active.teams?.name || "", { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
    }

    return res;
  }

  // If not admin and not coach => no staff access
  if (!isAdmin) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("from", pathname);
    url.searchParams.set("reason", "unauthorized");
    return NextResponse.redirect(url);
  }

  return res;
}

export const config = {
  // Next.js matcher does not always include the bare prefix without an explicit entry.
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/espace-club",
    "/espace-club/:path*",
    "/staff",
    "/staff/:path*",
  ],
};
