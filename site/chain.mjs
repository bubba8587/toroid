// A visitor's chain, apart from the page: what it holds, the link it travels in, the bounds it breaks and its Markdown.
// The page runs this file as it is, less its exports, with the framework's names and text passed in as `data`.
const known = (list, names) => (Array.isArray(list) ? list.filter((n, i) => names.includes(n) && list.indexOf(n) === i) : []);
const list = (x) => (Array.isArray(x) ? x : []), text = (x) => (typeof x === "string" ? x : "");
export const processNames = (data) => [...data.domains.flatMap((d) => d.processes.map((p) => p.name)), ...data.forms.map((x) => x.name)];
export const parentOf = (data, name) => data.forms.find((x) => x.name === name)?.parent ?? name;

/** A chain from the lists it is saved as. Whatever isn't in the framework is left out, as a link can hold anything. */
export function unpack(data, saved) {
  const [trigger, steps, branches] = list(saved), names = processNames(data), areas = data.areas.map((a) => a.name);
  const read = (all) => list(all).map((s) => list(s)).map(([p, a, config]) => ({ processes: known(p, names), areas: known(a, areas), config: text(config) })).filter((s) => s.processes.length);
  return { trigger: text(trigger), steps: read(steps), branches: list(branches).map((b) => list(b)).map(([name, all, ends]) => ({ name: text(name), steps: read(all), ends: list(ends).map((e) => list(e)).map(([n, t]) => ({ name: text(n), config: text(t) })) })) };
}
export function pack({ trigger, steps, branches }) {
  const write = (all) => all.map((s) => [s.processes, s.areas, s.config]);
  return [trigger, write(steps), ...(branches.length ? [branches.map((b) => [b.name, write(b.steps), b.ends.map((e) => [e.name, e.config])])] : [])];
}

// Whether a step ends the chain is part of its config, in the words the examples use.
const ENDS = /\.?\s*ends the chain\.?/i;
export const ending = (step) => ENDS.test(step.config);
export const toggleEnding = (step) => { step.config = ending(step) ? step.config.replace(ENDS, "") : (step.config ? step.config.replace(/\.?\s*$/, ". ") : "") + "Ends the chain"; };

/** The bounds step `i` of `steps` breaks: a Decide with no Search before it, a Prove with no Observe or Search. A branch
 * has the main chain's steps `before` it. */
export function broken(data, steps, i, before = []) {
  const done = [...before, ...steps.slice(0, i)].flatMap((s) => s.processes.map((p) => parentOf(data, p)));
  return [...new Set(steps[i].processes.map((p) => parentOf(data, p)))].filter((p) => data.needs[p]?.after.some((n) => !done.includes(n))).map((p) => data.needs[p].bound);
}

const cell = (s) => s.replace(/\s+/g, " ").replace(/\|/g, "\\|");
export function markdown(chain) {
  const out = [`**Trigger:** ${cell(chain.trigger) || "schedule"}`, "", "| Process | Areas | Config |", "|---|---|---|", ...chain.steps.map((s) => `| ${s.processes.join(", ")} | ${s.areas.join(", ")} | ${cell(s.config)} |`)];
  for (const b of chain.branches) out.push("", `**${cell(b.name) || "Branch"}**`, "", ...b.steps.map((s) => `- **${s.processes.join(", ")}${s.areas.length ? ` (${s.areas.join(", ")})` : ""}:** ${cell(s.config)}`.trimEnd()), ...b.ends.map((e) => `- **${cell(e.name)}:** ${cell(e.config)}`.trimEnd()));
  return out.join("\n") + "\n";
}
/** The chain with the framework's text on every process and area it uses, for someone, or some agent, who hasn't read it. */
export function withDefinitions(data, chain) {
  const all = [chain, ...chain.branches].flatMap((c) => c.steps), used = new Set(all.flatMap((s) => s.processes)), areas = new Set(all.flatMap((s) => s.areas));
  const parents = new Set([...used].map((p) => parentOf(data, p))), forms = data.forms.filter((x) => used.has(x.name));
  const out = [markdown(chain), "## Processes", "", ...data.domains.flatMap((d) => d.processes.filter((p) => parents.has(p.name)).map((p) => p.md + "\n"))];
  if (forms.length) out.push("## Child forms", "", ...forms.map((x) => `- **${x.name}:** ${x.text}`), "");
  if (areas.size) out.push("## Areas", "", ...data.areas.filter((a) => areas.has(a.name)).map((a) => `- **${a.name}:** ${a.owns}`), "");
  return [...out, `## ${data.rule.title}`, "", `**${data.rule.rule}**`, "", data.rule.text].join("\n") + "\n";
}
