// Checks Toroid process chains against Layer 1's bounds.
//
//   node tools/check-chain.mjs [file.json...]
//
// With no arguments, checks every chain in framework.json and setup.json.
// Each file may contain one chain ({ name, steps }), an array of chains,
// or a framework.json / setup.json object.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const DEFAULT_F = readJson(new URL("../framework.json", import.meta.url));
const ENDS = /\bends the chain\b/i;

export function buildContext(framework = DEFAULT_F) {
  const areas = new Set(framework.areas.map((a) => a.name));
  const domainOf = Object.fromEntries(framework.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
  const parent = {};
  for (const f of framework.childForms.forms) {
    parent[f.name] = f.parent;
    domainOf[f.name] = domainOf[f.parent];
  }
  return { areas, domainOf, parent };
}

/** Returns an array of rule violations for one chain (empty means valid). */
export function checkChain(chain, framework = DEFAULT_F) {
  const { areas, domainOf, parent } = buildContext(framework);
  const errors = [];
  const label = chain.name ?? "(unnamed chain)";
  if (!Array.isArray(chain.steps) || !chain.steps.length) return [`${label}: chain must have a non-empty steps array`];

  let searched = false;
  let observed = false;
  const learned = new Set();
  const stale = new Set();

  chain.steps.forEach((step, i) => {
    const at = `${label}, step ${i + 1}`;
    if (!Array.isArray(step) || step.length < 2) {
      errors.push(`${at}: step must be [processes, areas, config?]`);
      return;
    }
    const [rawProcs, rawAreas, config = ""] = step;
    const procs = String(rawProcs).split(", ").filter(Boolean);
    const over = String(rawAreas).split(", ").filter(Boolean).map((n) => n.replace(/ \(.*\)$/, ""));

    for (const name of procs) if (!domainOf[name]) errors.push(`${at}: unknown process "${name}"`);
    for (const area of over) if (!areas.has(area)) errors.push(`${at}: unknown area "${area}"`);

    const canonical = procs.map((n) => parent[n] ?? n);
    if (canonical.includes("Decide") && !searched) errors.push(`${at}: Decide must come after a Search`);
    if (canonical.includes("Prove")) {
      if (!observed || !searched) errors.push(`${at}: Prove needs both an Observe and a Search first`);
      for (const area of over) {
        if (areas.has(area) && !learned.has(area)) errors.push(`${at}: Prove covers "${area}" before it was Observed or Searched`);
        if (stale.has(area)) errors.push(`${at}: "${area}" changed since it was Observed (Observe it again before Prove)`);
      }
    }

    if (ENDS.test(config)) return;
    if (canonical.includes("Search")) { searched = true; over.forEach((a) => learned.add(a)); }
    if (canonical.includes("Observe")) { observed = true; over.forEach((a) => { learned.add(a); stale.delete(a); }); }
    if (procs.some((n) => domainOf[n] === "Balance" || domainOf[n] === "Refine")) over.forEach((a) => stale.add(a));
  });

  return errors;
}

/** Extracts chains from a single chain object, array, framework.json, or setup.json. */
export function extractChains(data, framework = DEFAULT_F) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.steps)) return [data];
  if (Array.isArray(data.chains?.chains)) return data.chains.chains;
  if (Array.isArray(data.chains?.agents?.items)) {
    const byName = new Map(framework.chains.chains.map((c) => [c.name, c]));
    return data.chains.agents.items.map(({ use, ...own }) => (use ? byName.get(use) : own)).filter(Boolean);
  }
  return [];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = process.argv.slice(2);
  const targets = files.length
    ? files.map((f) => [f, readJson(f)])
    : [["framework.json", DEFAULT_F], ["setup.json", readJson(new URL("../setup.json", import.meta.url))]];

  let checked = 0;
  const allErrors = [];
  for (const [file, data] of targets) {
    const chains = extractChains(data, DEFAULT_F);
    if (!chains.length) allErrors.push(`${file}: no chains found`);
    for (const c of chains) {
      checked++;
      for (const err of checkChain(c, DEFAULT_F)) allErrors.push(`${file}: ${err}`);
    }
  }
  if (allErrors.length) {
    for (const err of allErrors) console.error(err);
    process.exit(1);
  }
  console.log(`OK: ${checked} chains checked across ${targets.length} file${targets.length === 1 ? "" : "s"}.`);
}
