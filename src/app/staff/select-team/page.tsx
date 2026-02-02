import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Section } from "@/components/Section";
import { SpotlightCard } from "@/components/SpotlightCard";

async function selectTeamAction(teamId: string, teamName: string) {
  "use server";
  const cookieStore = await cookies();

  cookieStore.set("gba_active_team_id", teamId, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });

  // Compatibility with existing demo scoping
  cookieStore.set("gba_role", "coach", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });
  cookieStore.set("gba_team", teamName, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });

  redirect("/dashboard");
}

export default async function SelectTeamPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch memberships (RLS: user can read own memberships)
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

  const coachTeams = (memberships || []).filter((m) => m.role === "coach" && m.team_id);

  // If admin or single team, auto-set and go
  const isAdmin = (memberships || []).some((m) => m.role === "admin");
  const cookieStore = await cookies();
  const current = cookieStore.get("gba_active_team_id")?.value;

  if (isAdmin && current) redirect("/dashboard");
  if (coachTeams.length === 1 && coachTeams[0].team_id) {
    await selectTeamAction(coachTeams[0].team_id, coachTeams[0].teams?.name || "");
  }

  return (
    <main className="text-white">
      <Section>
        <div className="mx-auto max-w-xl">
          <SpotlightCard eyebrow="ÉQUIPE" title="Choisis ton équipe" className="p-8 sm:p-10">
            <p className="mt-3 text-sm text-white/70 leading-6">
              Un coach ne voit que son effectif. Si tu as plusieurs équipes, sélectionne celle à piloter.
            </p>

            <div className="mt-8 grid gap-3">
              {coachTeams.map((m) => (
                <form
                  key={m.team_id}
                  action={async () => selectTeamAction(m.team_id!, m.teams?.name || "")}
                >
                  <button className="w-full rounded-2xl bg-brand-500 px-4 py-3 text-left text-sm font-extrabold text-white hover:bg-[#0B6FB8]">
                    {m.teams?.name || "Équipe"}
                  </button>
                </form>
              ))}

              {coachTeams.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/75">
                  Aucun accès coach n’est configuré sur ton compte (memberships).
                </div>
              ) : null}
            </div>
          </SpotlightCard>

          <div className="mt-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-extrabold">Admin ?</div>
              <p className="mt-2 text-sm text-white/70">
                Si tu es bureau/admin, tu peux garder un accès total (et on gérera une “équipe active” plus tard).
              </p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
