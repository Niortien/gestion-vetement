// Vérifie lib/saison.ts : `node scripts/check-saison.mjs` (aucune dépendance de test requise).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "node_modules", ".cache", "saison-check");
mkdirSync(out, { recursive: true });

for (const f of ["dateRange", "saison"]) {
  const src = readFileSync(join(root, "lib", `${f}.ts`), "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } })
    .outputText.replace('"./dateRange"', '"./dateRange.mjs"');
  writeFileSync(join(out, `${f}.mjs`), js);
}

const { getSaison } = await import(pathToFileURL(join(out, "saison.mjs")).href);
// Instants UTC = heure d'Abidjan (UTC+0). Les cas « 23:59 / 00:00 » prouvent les bornes de jour.
const cas = [
  ["2026-11-30T23:59:59Z", null],
  ["2026-12-01T00:00:00Z", "noel"],
  ["2026-12-13T12:00:00Z", "noel"],
  ["2026-12-25T23:59:59Z", "noel"],
  ["2026-12-26T00:00:00Z", "nouvel-an"],
  ["2026-12-31T23:59:59Z", "nouvel-an"],
  ["2027-01-01T00:00:00Z", "nouvel-an"],
  ["2027-01-10T23:59:59Z", "nouvel-an"],
  ["2027-01-20T23:59:59Z", "nouvel-an"],
  ["2027-01-21T00:00:00Z", null],
  ["2026-06-15T12:00:00Z", null],
  // Appareil à UTC+14 / UTC-11 : seul l'instant compte (25/12 23:00Z reste Noël malgré le 26/12 local à Kiritimati).
  ["2026-12-25T23:00:00Z", "noel"],
];
let ko = 0;
for (const [iso, attendu] of cas) {
  const obtenu = getSaison(new Date(iso));
  const ok = obtenu === attendu;
  if (!ok) ko++;
  console.log(`${ok ? "OK " : "KO "} ${iso} -> ${obtenu} (attendu ${attendu})`);
}
if (ko) { console.error(`${ko} cas en échec`); process.exit(1); }
console.log("Tous les cas passent.");
