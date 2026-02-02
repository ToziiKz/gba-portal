import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const ROOT = args[0] && !args[0].startsWith("--") ? args[0] : "src";
const outIndex = args.indexOf("--out");
const outFile = outIndex !== -1 ? args[outIndex + 1] : null;

const exts = new Set([".ts", ".tsx", ".css"]);

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(ROOT).filter((p) => exts.has(path.extname(p)));

const hits = [];
for (const p of files) {
  const buf = fs.readFileSync(p);
  const text = buf.toString("utf8");

  // Common mojibake markers seen in this repo history.
  const markers = [
    "�", // replacement
    "Ã", // UTF-8 decoded as latin1
    "Â",
    "Ǹ", // weird accented artifacts
    "�?", // literal sequence often produced
  ];

  let count = 0;
  for (const m of markers) {
    const re = new RegExp(m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    count += (text.match(re) || []).length;
  }

  if (count) hits.push({ file: p.replace(/\\/g, "/"), count });
}

hits.sort((a, b) => b.count - a.count);

const report = { root: ROOT, totalFiles: files.length, hitFiles: hits.length, hits };
const json = JSON.stringify(report, null, 2);

if (outFile) {
  fs.writeFileSync(outFile, json, "utf8");
  console.log(`Wrote ${outFile} (${hits.length} files)`);
} else {
  console.log(json);
}
