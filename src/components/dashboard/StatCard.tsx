export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-xs font-semibold text-white/70">{label}</div>
      <div className="mt-2 text-3xl font-black tracking-tight">{value}</div>
      {hint ? <div className="mt-2 text-xs text-white/60">{hint}</div> : null}
    </div>
  );
}
