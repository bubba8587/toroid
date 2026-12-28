// Derives a factory's Playbook settings and each chain's route sheet and control plan from what it has and wants, by the
// rules in production.json. Every setting says which condition and which pattern it came from.
//
//   node tools/derive.mjs <factory.json>      examples/ has two
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
export const P = read("../production.json");
const FRAMEWORK = read("../framework.json");

const list = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const agreed = (f, type) => f.agreements.filter((a) => a.type === type).map((a) => a.for);

/** Each condition in production.json, asked of a factory `f` and one kind of work `d` (for the Playbook, all of it). */
export const CONDITIONS = {
  always: () => true,
  independent: (f) => f.obligations.some((o) => o.independent),
  traced: (f) => f.obligations.some((o) => o.traced),
  protected: (f, d) => f.obligations.some((o) => o.protects) && d.some((x) => x.protected),
  permanent: (f, d) => d.some((x) => x.permanent.length),
  careful: (f) => f.goals[0] === "reliability",
  thrifty: (f, d) => ["cost", "assets"].includes(f.goals[0]) && d.every((x) => x.alike),
  fast: (f) => f.goals[0] === "responsiveness",
  dated: (f, d) => d.some((x) => x.due),
  steady: (f, d) => d.every((x) => x.arrives === "steady" && x.alike),
  alone: (f) => f.people.length === 1,
  monument: (f) => f.material.monuments.length > 0,
  history: (f) => f.material.history,
  committed: (f) => agreed(f, "committed").length > 0,
  flat: (f) => agreed(f, "flat").length > 0,
  metered: (f) => agreed(f, "metered").length > 0,
  idle: (f, d) => f.equipment.some((e) => e.idle) && d.every((x) => x.canWait),
};

const ownerOf = (f, area) => (f.people.find((p) => p.accountable.includes(area)) ?? f.people.find((p) => p.accountable.includes("every area")))?.name;
const FILL = {
  owners: (f) => (f.people.length === 1 ? f.people[0].name : f.people.map((p) => `${p.name} (${p.accountable.join(", ")})`).join("; ")),
  owner: (f, d) => ownerOf(f, d[0].area),
  ratifier: (f) => f.authority.ratifies,
  permanent: (f, d) => list([...new Set(d.flatMap((x) => x.permanent))]),
  monuments: (f) => list(f.material.monuments),
  committed: (f) => list(agreed(f, "committed")),
  flat: (f) => list(agreed(f, "flat")),
  metered: (f) => list(agreed(f, "metered")),
  keep: (f) => list([...new Set(f.obligations.filter((o) => o.traced).map((o) => o.keep))]),
  cleared: (f) => list(f.equipment.filter((e) => e.cleared).map((e) => e.name)),
  idle: (f) => list(f.equipment.filter((e) => e.idle).map((e) => `${e.name}, ${e.idle}`)),
  first: (f) => f.equipment[0].name,
};
const upper = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fill = (text, f, d) => upper(text.replace(/\{(\w+)\}/g, (_, name) => {
  const v = FILL[name]?.(f, d);
  if (!v) throw new Error(`${f.name}: nothing to put in {${name}} of "${text}"`);
  return v;
}));

function settle(field, f, d) {
  const hits = field.rules.filter((r) => CONDITIONS[r.when](f, d));
  return (field.take === "one" ? hits.slice(0, 1) : hits).map((r) => ({ setting: fill(r.sets, f, d), because: P.conditions[r.when].text, pattern: r.pattern }));
}

/** The whole answer: the Playbook, two sheets for each chain, and the load against capacity. */
export function derive(f) {
  for (const { id } of P.inputs) if (f[id] === undefined) throw new Error(`${f.name}: say something about ${id}, even if it's an empty list`);
  const [playbook, ...perChain] = P.sheets;
  const sheet = (s, d) => ({ name: s.name, fields: s.fields.map((x) => ({ name: x.name, settings: settle(x, f, d) })) });
  const chains = f.demand.map((d) => {
    if (!FRAMEWORK.chains.chains.some((c) => c.name === d.chain) && !d.steps) throw new Error(`${f.name}: "${d.chain}" is no chain in framework.json, so give its steps`);
    return { name: d.chain, sheets: perChain.map((s) => sheet(s, [d])) };
  });
  // Rough-cut capacity planning: what a week of runs takes against what there is.
  const total = (k) => f.demand.reduce((n, d) => n + (d.week.runs * d.week[k]) / 60, 0);
  const load = [
    { resource: "People", needs: total("personMinutes"), has: f.people.reduce((n, p) => n + p.hours, 0) },
    { resource: "Computers", needs: total("computerMinutes"), has: f.equipment.reduce((n, e) => n + e.hours, 0) },
  ];
  return { name: f.name, playbook: sheet(playbook, f.demand), chains, load };
}

/** The resource nearest its limit: where to look first. */
export const constraint = (load) => [...load].sort((a, b) => b.needs / b.has - a.needs / a.has)[0];

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) { console.error("derive.mjs <factory.json>"); process.exit(1); }
  const r = derive(JSON.parse(readFileSync(file, "utf8")));
  const print = (s) => { console.log(`\n${s.name}`); for (const x of s.fields) x.settings.forEach((v, i) => console.log(`  ${(i ? "" : x.name).padEnd(14)} ${v.setting}.\n  ${"".padEnd(14)}   ${v.because} → ${v.pattern}`)); };
  console.log(r.name); print(r.playbook);
  for (const c of r.chains) { console.log(`\n== ${c.name}`); c.sheets.forEach(print); }
  console.log("\nDoes it fit? (hours a week)");
  for (const l of r.load) console.log(`  ${l.resource.padEnd(12)} needs ${l.needs.toFixed(0)}, has ${l.has}${l.needs > l.has ? "  DOESN’T FIT" : ""}`);
  console.log(`  Look at ${constraint(r.load).resource.toLowerCase()} first: it’s nearest its limit.`);
}
