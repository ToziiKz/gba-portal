import { ui } from "@/components/ui";

export type FileRow = {
  name: string;
  type: "folder" | "pdf" | "doc" | "image" | "link";
  scope: string;
  updated: string;
  perms: string;
};

function TypePill({ type }: { type: FileRow["type"] }) {
  const label =
    type === "folder"
      ? "Dossier"
      : type === "pdf"
      ? "PDF"
      : type === "doc"
      ? "DOC"
      : type === "image"
      ? "Image"
      : "Lien";

  const tone =
    type === "folder"
      ? "bg-white/10 text-white/80"
      : type === "pdf"
      ? "bg-brand-500/20 text-white"
      : "bg-white/10 text-white/80";

  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>{label}</span>;
}

export function FileTable({ rows }: { rows: Array<FileRow> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-t border-white/10 bg-white/5 text-xs text-white/70">
          <tr>
            <th className="px-5 py-3 font-semibold">Nom</th>
            <th className="px-5 py-3 font-semibold whitespace-nowrap">Type</th>
            <th className="px-5 py-3 font-semibold whitespace-nowrap">Portée</th>
            <th className="px-5 py-3 font-semibold whitespace-nowrap">Droits</th>
            <th className="px-5 py-3 font-semibold whitespace-nowrap">Modifié</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((r, idx) => (
            <tr key={idx} className={`${ui.transition.base} hover:bg-white/5`}>
              <td className="px-5 py-3">
                <div className="font-extrabold text-white/85">{r.name}</div>
              </td>
              <td className="px-5 py-3 whitespace-nowrap">
                <TypePill type={r.type} />
              </td>
              <td className="px-5 py-3 text-white/75 whitespace-nowrap">{r.scope}</td>
              <td className="px-5 py-3 text-white/75 whitespace-nowrap">{r.perms}</td>
              <td className="px-5 py-3 text-white/60 whitespace-nowrap">{r.updated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
