// Builds README.md, toroid.svg and index.html from framework.json. Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { areaIcon, processArt, toroid } from "./site/art.mjs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
export const F = JSON.parse(read("framework.json"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
export const domainOf = Object.fromEntries(F.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
for (const f of F.childForms.forms) domainOf[f.name] = domainOf[f.parent];
// Suggestions that stand as sentences are listed; the rest follow the word inline.
const listed = (p) => p.suggested.length > 2;

function readme() {
  const out = ['<img src="toroid.svg" width="96" alt="Toroid">', "", `# ${F.title}`, "", F.intro, "", "| # | Area | Owns | For example |", "|---|---|---|---|"];
  F.areas.forEach((a, i) => out.push(`| ${i + 1} | ${a.name} | ${a.owns} | ${a.example} |`));
  out.push("", `## ${F.operations.title}`, "", F.operations.text, "", `## ${F.processes.title}`, "", F.processes.text);
  for (const d of F.processes.domains) {
    out.push("", `**${d.name}** ${d.text}`);
    for (const p of d.processes) {
      out.push("", `### ${p.name}`, "", p.text);
      if (p.bounds.length) out.push("");
      for (const b of p.bounds) {
        if (typeof b === "string") out.push(`- ${b}`);
        else { out.push(`- ${b.text}`); b.ranks.forEach((r, i) => out.push(`    ${i + 1}. ${r}`)); }
      }
      if (listed(p)) out.push("", "*Suggested:*", "", ...p.suggested.map((s) => `- ${s}`));
      else for (const s of p.suggested) out.push("", `*Suggested:* ${s}`);
    }
  }
  out.push("", `## ${F.childForms.title}`, "", F.childForms.text, "", ...F.childForms.forms.map((f) => `- **${f.name}:** ${f.text}`));
  out.push("", `## ${F.rule.title}`, "", `**${F.rule.rule}**`, "", F.rule.text, "", `## ${F.chains.title}`, "", F.chains.text);
  for (const c of F.chains.chains) {
    out.push("", `### ${c.name}`);
    if (c.text) out.push("", c.text);
    out.push("", c.facts.map(([k, v]) => `**${k}:** ${v}`).join(". "), "", "| Process | Areas | Config |", "|---|---|---|", ...c.steps.map((s) => `| ${s.join(" | ")} |`));
    if (c.branch) out.push("", `**${c.branch.name}**`, "", ...c.branch.steps.map(([k, v]) => `- **${k}:** ${v}`));
  }
  return out.join("\n") + "\n";
}

const live = (domain) => `style="--live:var(--${domain})"`;
const suggested = (p) => listed(p)
  ? `<div class="suggested"><em>Suggested:</em><ul>${p.suggested.map((s) => `<li>${html(s)}</li>`).join("")}</ul></div>`
  : p.suggested.map((s) => `<p class="suggested"><em>Suggested:</em> ${html(s)}</p>`).join("");
const processCard = (p) => `<article class="card process"><h3 class="name">${p.name}</h3><div class="inside">${processArt(p.name)}<div class="words"><p class="text">${html(p.text)}</p>${p.bounds.length ? `<ul>${p.bounds.map((b) => typeof b === "string" ? `<li>${html(b)}</li>` : `<li>${html(b.text)}<ol class="ranks">${b.ranks.map((r) => `<li>${html(r)}</li>`).join("")}</ol></li>`).join("")}</ul>` : ""}${suggested(p)}</div></div></article>`;
const places = (text) => `<div class="places">${text.split(", ").map((t) => `<span>${areaIcon(t.replace(/ \(.*\)$/, ""))}${esc(t)}</span>`).join("")}</div>`;
// A step card: `from` lists the cards a cable reaches it from.
const step = (name, body, { color, other, from = "", kind = "", out = true }) => `<div class="card step ${kind}${other ? " duo" : ""}" data-from="${from}"${color ? ` style="--live:var(--${color})${other ? `;--live2:var(--${other})` : ""}"` : ""}>${from === "" ? "" : '<i class="in"></i>'}${out ? '<i class="out"></i>' : ""}<div class="name">${name}</div><div class="inside">${body}</div></div>`;
const config = (text) => (text ? `<p class="config">${esc(text)}</p>` : "");
function chain(c) {
  const [[key, value], ...facts] = c.facts;
  const start = step(`${key}:`, `<p>${esc(value)}</p>${facts.map(([k, v]) => `<p>${k}: ${esc(v)}</p>`).join("")}`, { kind: "trigger" });
  // A step that ends the chain hangs off the one before it, and the chain goes on past it.
  const ends = (i) => /Ends the chain/.test(c.steps[i][2]);
  const steps = c.steps.map(([p, a, text], i) => {
    let before = i - 1;
    while (before >= 0 && ends(before)) before--;
    const colors = [...new Set(p.split(", ").map((n) => domainOf[n]))];
    return step(p, places(a) + config(text), { color: colors[0], other: colors[1], kind: ends(i) ? "end" : "", from: `${before + 1}`, out: i < c.steps.length - 1 && !ends(i) });
  });
  const b = c.branch, acts = b ? b.steps.filter(([k]) => domainOf[k]).length : 0;
  const branch = b ? `<h4>${b.name}</h4><div class="graph fork"><svg class="cables" aria-hidden="true"></svg>${b.steps.map(([k, v], i) => step(`${k}:`, `<p>${esc(v)}</p>`, { color: domainOf[k], kind: domainOf[k] ? "" : "plain", from: i === 0 ? "" : `${Math.min(i, acts) - 1}`, out: i < acts })).join("\n")}</div>` : "";
  return `<article class="chain"><h3>${esc(c.name)}</h3>${c.text ? `<p>${esc(c.text)}</p>` : ""}<div class="graph"><svg class="cables" aria-hidden="true"></svg>${start}\n${steps.join("\n")}</div>${branch}</article>`;
}
const setKind = (n) => (n === 1 ? " one" : n > 4 ? " many" : " pair");
function page() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${F.title}</title>
<meta name="description" content="${esc(F.intro)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(toroid())}">
<style>
${read("site/page.css")}</style>
</head>
<body>
<header class="top">${toroid()}<h1>${F.title}</h1></header>
<section class="areas"><p class="intro">${html(F.intro)}</p>
${F.areas.map((a, i) => `<article class="card"><h3 class="name">${areaIcon(a.name)}<span>${esc(a.name)}</span><span class="n">${i + 1}</span></h3><div class="inside"><p class="owns">${esc(a.owns)}</p><p class="example">${esc(a.example)}</p></div></article>`).join("\n")}
</section>
<section><h2>${F.operations.title}</h2><p class="lead">${esc(F.operations.text)}</p></section>
<section><h2>${F.processes.title}</h2><p class="lead">${esc(F.processes.text)}</p>
<div class="domains">
${F.processes.domains.map((d) => `<div class="domain" ${live(d.name)}><p><b>${d.name}</b> ${esc(d.text)}</p><div class="set${setKind(d.processes.length)}">\n${d.processes.map(processCard).join("\n")}</div></div>`).join("\n")}
</div></section>
<section><h2>${F.childForms.title}</h2><p class="lead">${esc(F.childForms.text)}</p>
<div class="forms">${F.childForms.forms.map((f) => `<article class="card" ${live(domainOf[f.name])}><h3 class="name">${f.name}</h3><div class="inside">${processArt(f.name)}<p>${esc(f.text)}</p></div></article>`).join("\n")}</div></section>
<section class="hard"><h2>${F.rule.title}</h2><p class="rule">${esc(F.rule.rule)}</p><p class="lead">${esc(F.rule.text)}</p></section>
<section class="chains"><header><h2>${F.chains.title}</h2><p class="lead">${esc(F.chains.text)}</p></header>
${F.chains.chains.map(chain).join("\n")}
</section>
<script type="module">
${read("site/page.js")}</script>
</body>
</html>
`;
}

export const outputs = () => ({ "README.md": readme(), "toroid.svg": toroid() + "\n", "index.html": page() });
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(outputs())) writeFileSync(new URL(name, import.meta.url), text);
