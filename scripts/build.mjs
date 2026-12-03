// Validates every case file and writes public/cases/manifest.json.
// Cloudflare Pages runs this on every deploy (build command: `node scripts/build.mjs`).
// If any case is malformed the build fails and the live site keeps its last good version.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "cases");
const files = readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
const errors = [];
const manifest = [];
const seen = new Map();

const str = (v, min, max) => typeof v === "string" && v.trim().length >= min && v.length <= max;

for (const f of files) {
  const where = `cases/${f}`;
  const bad = msg => errors.push(`${where}: ${msg}`);
  let c;
  try { c = JSON.parse(readFileSync(join(dir, f), "utf8")); } catch (e) { bad(`invalid JSON (${e.message})`); continue; }

  if (c.date !== f.replace(".json", "")) bad(`"date" must equal the file name (${f.replace(".json", "")})`);
  if (!str(c.company, 1, 60)) bad(`"company" missing or too long`);
  if (!str(c.era, 4, 40)) bad(`"era" missing`);
  if (!str(c.role, 10, 220)) bad(`"role" missing or over 220 characters`);
  if (!str(c.brief, 20, 450)) bad(`"brief" missing or over 450 characters`);
  if (!str(c.epilogue, 20, 450)) bad(`"epilogue" missing or over 450 characters`);
  if (!Array.isArray(c.ticker) || c.ticker.length !== 3 || !c.ticker.every(t => str(t.value, 1, 14) && str(t.label, 2, 50)))
    bad(`"ticker" needs exactly 3 items with "value" (≤14 chars) and "label" (≤50 chars)`);
  if (c.takeaways === undefined) console.warn(`note: ${where} has no "takeaways" (summary + 3 points). New cases should include them.`);
  else if (!c.takeaways || !str(c.takeaways.summary, 20, 300) || (c.takeaways.outcome !== undefined && !str(c.takeaways.outcome, 10, 160)) || !Array.isArray(c.takeaways.points) || c.takeaways.points.length !== 3 || !c.takeaways.points.every(x => str(x, 10, 140)))
    bad(`"takeaways" needs "summary" (20-300 chars), optional "outcome" (10-160 chars) and exactly 3 "points" (10-140 chars each)`);
  if (!Array.isArray(c.sources) || c.sources.length < 1 || !c.sources.every(s => str(s.title, 2, 140) && /^https:\/\/\S+$/.test(s.url || "")))
    bad(`"sources" needs at least one {title, url} with an https URL`);
  if (!Array.isArray(c.decisions) || c.decisions.length !== 3) { bad(`needs exactly 3 decisions`); }
  else c.decisions.forEach((d, i) => {
    const w = `decision ${i + 1}`;
    if (!str(d.year, 4, 12)) bad(`${w}: "year" missing`);
    if (!str(d.title, 3, 70)) bad(`${w}: "title" missing or over 70 characters`);
    if (!str(d.context, 20, 400)) bad(`${w}: "context" missing or over 400 characters`);
    if (!str(d.reveal, 40, 600)) bad(`${w}: "reveal" missing or over 600 characters`);
    if (!Array.isArray(d.options) || d.options.length !== 3) { bad(`${w}: needs exactly 3 options`); return; }
    if (!d.options.every(o => str(o.text, 10, 220))) bad(`${w}: every option needs "text" (10–220 characters)`);
    if (!d.options.every(o => [0, 1, 2].includes(o.verdict))) bad(`${w}: every option needs "verdict" 0, 1 or 2`);
    if (d.options.filter(o => o.ceo === true).length !== 1) bad(`${w}: exactly one option must have "ceo": true`);
    if (!d.options.some(o => o.verdict >= 1)) bad(`${w}: at least one option must have verdict 1 or 2`);
  });

  const key = (c.company || "").toLowerCase().trim();
  if (seen.has(key)) console.warn(`note: ${c.company} also appears on ${seen.get(key)} (allowed only if it is a different era/story)`);
  seen.set(key, c.date);
  manifest.push({ date: c.date, company: c.company, era: c.era });
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s) found. The site was NOT built:\n- ` + errors.join("\n- "));
  process.exit(1);
}
writeFileSync(join(dir, "manifest.json"), JSON.stringify(manifest, null, 0) + "\n");
const last = manifest.at(-1)?.date;
console.log(`OK: ${manifest.length} cases, ${manifest[0]?.date} → ${last}. Wrote cases/manifest.json`);
const daysLeft = Math.round((Date.parse(last) - Date.now()) / 86400000);
if (daysLeft < 3) console.warn(`warning: only ${daysLeft} day(s) of new cases left. Encore cases will fill the gap.`);
