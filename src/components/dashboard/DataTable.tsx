type Col<T> = { key: keyof T; label: string; className?: string };

export function DataTable<T extends Record<string, unknown>>({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: Array<Col<T>>;
  rows: Array<T>;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="text-sm font-extrabold">{title}</div>
        <div className="text-xs text-white/60">Démo statique</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-t border-white/10 bg-white/5 text-xs text-white/70">
            <tr>
              {columns.map((c) => (
                <th key={String(c.key)} className={`px-5 py-3 font-semibold ${c.className || ""}`.trim()}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((r, idx) => (
              <tr key={idx} className="hover:bg-white/5">
                {columns.map((c) => (
                  <td key={String(c.key)} className={`px-5 py-3 text-white/75 ${c.className || ""}`.trim()}>
                    {String(r[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
