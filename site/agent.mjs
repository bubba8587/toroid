// An agent file for a chain: the chain, then the framework's own text for everything it uses.
import { chainMarkdown, parentOf } from "./rules.mjs";

export const slug = (s) => s.toLowerCase().replace(/\([^)]*\)/g, "").replace(/, using .*$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "process-chain";

export function processMarkdown(p, level = "###") {
  const out = [`${level} ${p.name}`, "", p.text];
  if (p.bounds.length) out.push("");
  for (const b of p.bounds) {
    if (typeof b === "string") out.push(`- ${b}`);
    else { out.push(`- ${b.text}`); b.ranks.forEach((r, i) => out.push(`    ${i + 1}. ${r}`)); }
  }
  if (p.suggested.length > 2) out.push("", "*Suggested:*", "", ...p.suggested.map((s) => `- ${s}`));
  else for (const s of p.suggested) out.push("", `*Suggested:* ${s}`);
  return out.join("\n");
}

export function agentMarkdown(F, c) {
  const names = [...new Set(c.steps.flatMap((s) => s[0].split(", ").filter(Boolean)))];
  const branch = c.branch?.steps.map((s) => s[0]).filter((n) => F.childForms.forms.some((f) => f.name === n)) ?? [];
  const forms = F.childForms.forms.filter((f) => names.includes(f.name) || branch.includes(f.name));
  const used = new Set([...names, ...branch].map((n) => parentOf(F, n)));
  const places = new Set(c.steps.flatMap((s) => s[1].split(", ").map((a) => a.replace(/ \(.*\)$/, ""))));
  const facts = c.facts.map(([k, v]) => `${k}: ${v}`).join(". ");
  const out = ["---", `name: ${slug(c.name)}`, `description: ${JSON.stringify(`${c.name}. ${facts}`)}`, "---", "", chainMarkdown(c)];
  if (c.branch) out.push("", `**${c.branch.name}**`, "", ...c.branch.steps.map(([k, v]) => `- **${k}:** ${v}`));
  out.push("", `## ${F.rule.title}`, "", `**${F.rule.rule}**`, "", F.rule.text, "", `## ${F.processes.title}`);
  for (const d of F.processes.domains) {
    const mine = d.processes.filter((p) => used.has(p.name));
    if (mine.length) out.push("", `**${d.name}** ${d.text}`, ...mine.flatMap((p) => ["", processMarkdown(p)]));
  }
  if (forms.length) out.push("", `## ${F.childForms.title}`, "", ...forms.map((f) => `- **${f.name}:** ${f.text}`));
  out.push("", "## Areas", "", "| Area | Owns | For example |", "|---|---|---|", ...F.areas.filter((a) => places.has(a.name)).map((a) => `| ${a.name} | ${a.owns} | ${a.example} |`));
  return out.join("\n") + "\n";
}
