// The bounds on a chain's order, each shown in the framework's own words.
const ORDER = { Decide: ["Search"], Prove: ["Observe", "Search"] };

export function parentOf(F, name) { return F.childForms.forms.find((f) => f.name === name)?.parent ?? name; }

/** The bounds step `i` breaks, as `[process, bound]`. `steps` holds each step's process names. */
export function unmet(F, steps, i) {
  const before = new Set(steps.slice(0, i).flat().map((n) => parentOf(F, n)));
  const all = F.processes.domains.flatMap((d) => d.processes);
  return steps[i].filter((n) => ORDER[parentOf(F, n)]?.some((need) => !before.has(need)))
    .map((n) => [n, all.find((p) => p.name === parentOf(F, n)).bounds[0]]);
}

export function chainMarkdown(c) {
  return [`### ${c.name}`, ...(c.text ? ["", c.text] : []), "", c.facts.map(([k, v]) => `**${k}:** ${v}`).join(". "), "", "| Process | Areas | Config |", "|---|---|---|", ...c.steps.map((s) => `| ${s.map((x) => x.replace(/\|/g, "\\|")).join(" | ")} |`)].join("\n");
}
