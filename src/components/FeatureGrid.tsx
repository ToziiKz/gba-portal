import { ui } from "@/components/ui";

const features = [
  {
    title: "Membres & licences",
    desc: "Fiches joueurs/dirigeants, statuts, documents, relances et suivi.",
    icon: "👥",
    gradient: "from-blue-500/30 to-cyan-500/10",
  },
  {
    title: "Équipes & planning",
    desc: "Groupes, présences, entraînements, convocations et disponibilité.",
    icon: "📅",
    gradient: "from-purple-500/30 to-pink-500/10",
  },
  {
    title: "Matchs & feuille de match",
    desc: "Calendrier, compo, stats, compte-rendu, exports et partage.",
    icon: "⚽",
    gradient: "from-green-500/30 to-emerald-500/10",
  },
  {
    title: "Communication",
    desc: "Messages ciblés, annonces, notifications, flux interne.",
    icon: "📣",
    gradient: "from-orange-500/30 to-yellow-500/10",
  },
  {
    title: "Documents",
    desc: "Arborescence, partage sécurisé, signatures, modèles.",
    icon: "📁",
    gradient: "from-red-500/30 to-rose-500/10",
  },
  {
    title: "Admin & rôles",
    desc: "Accès par rôle (coach, bureau, joueur, parent).",
    icon: "🔐",
    gradient: "from-indigo-500/30 to-violet-500/10",
  },
];

export function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => (
        <div
          key={f.title}
          className={`group relative overflow-hidden rounded-3xl p-6 backdrop-blur ${ui.transition.smooth} ${ui.hover.lift} ${ui.hover.glow} border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/7`.trim()}
          style={{ animationDelay: `${i * 50}ms` }}
        >
          {/* Dynamic glow based on feature */}
          <div className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${f.gradient} blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-80`} />
          
          <div className="relative">
            <div className="mb-4 flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-white/10 to-white/5 text-2xl ring-1 ring-white/10 transition-all duration-300 group-hover:scale-110 group-hover:ring-white/20">
                {f.icon}
              </div>
              <h3 className="display text-base font-extrabold text-white">{f.title}</h3>
            </div>
            
            <p className="text-sm leading-6 text-white/70">{f.desc}</p>
            
            <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-white/55">Pensé pour le terrain, pas pour l'administratif.</p>
              <div className="h-2 w-2 rounded-full bg-[#2AA7FF] opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
