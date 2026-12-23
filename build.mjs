// Builds README.md, toroid.svg and index.html from framework.json. Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ring, TRACK } from "./site/ring.mjs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
export const F = JSON.parse(read("framework.json"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
export const domainOf = Object.fromEntries(F.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
for (const f of F.childForms.forms) domainOf[f.name] = domainOf[f.parent];
// Suggestions that stand as sentences are listed; the rest follow the word inline.
const listed = (p) => p.suggested.length > 2;
const areaIndexes = (text) => F.areas.flatMap((a, i) => (text.split(", ").some((t) => t.replace(/ \(.*\)$/, "") === a.name) ? [i] : []));

function readme() {
  const out = [`# ${F.title}`, "", "![Toroid](toroid.svg)", "", F.intro, "", "| # | Area | Owns | For example |", "|---|---|---|---|"];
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
const mark = (lit, name, color, step) => `data-lit="${lit}"${name ? ` data-name="${esc(name)}"` : ""}${color ? ` data-color="${color}"` : ""}${step ? " data-step" : ""}`;
const turns = (names) => names.map((n) => (domainOf[n] ? `<i class="turn" ${live(domainOf[n])}></i>` : "")).join("");
const suggested = (p) => listed(p)
  ? `<div class="suggested"><em>Suggested:</em><ul>${p.suggested.map((s) => `<li>${html(s)}</li>`).join("")}</ul></div>`
  : p.suggested.map((s) => `<p class="suggested"><em>Suggested:</em> ${html(s)}</p>`).join("");
const processHtml = (p, d) => `<article class="process" ${mark("all", p.name, d.name)}><h3>${p.name}</h3><p class="text">${html(p.text)}</p>${p.bounds.length ? `<ul>${p.bounds.map((b) => typeof b === "string" ? `<li>${html(b)}</li>` : `<li>${html(b.text)}<ol class="ranks">${b.ranks.map((r) => `<li>${html(r)}</li>`).join("")}</ol></li>`).join("")}</ul>` : ""}${suggested(p)}</article>`;
function chain(c) {
  const rows = c.steps.map(([p, a, config]) => { const names = p.split(", "); return `<tr ${mark(areaIndexes(a).join(), p, domainOf[names[0]], true)} ${live(domainOf[names[0]])}><td class="wire-cell">${turns(names)}</td><td class="process-cell">${p}</td><td>${esc(a)}</td><td>${esc(config)}</td></tr>`; }).join("\n");
  const branch = c.branch && `<div class="branch" ${mark(areaIndexes(c.steps[0][1])[0], c.branch.name)}><h4>${c.branch.name}</h4><table class="steps"><tbody>${c.branch.steps.map(([k, v]) => `<tr ${live(domainOf[k] ?? "ink")}><td class="wire-cell">${turns([k])}</td><td class="process-cell">${k}:</td><td>${esc(v)}</td></tr>`).join("\n")}</tbody></table></div>`;
  return `<article class="chain"><h3 ${mark("")}>${esc(c.name)}</h3>${c.text ? `<p>${esc(c.text)}</p>` : ""}<p>${c.facts.map(([k, v]) => `<b>${k}:</b> ${esc(v)}`).join(". ")}</p>
<table class="steps"><thead><tr><td></td><th>Process</th><th>Areas</th><th>Config</th></tr></thead><tbody>
${rows}
</tbody></table>${branch || ""}</article>`;
}
function page() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${F.title}</title>
<meta name="description" content="${esc(F.intro)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='10' fill='none' stroke='%23f2c01d' stroke-width='9'/%3E%3Ccircle cx='16' cy='16' r='10' fill='none' stroke='%23b8622c' stroke-width='11' stroke-dasharray='2.6 2.63'/%3E%3C/svg%3E">
<style>
${read("site/page.css")}</style>
</head>
<body>
<div class="layout">
<aside class="bench"><div class="stage" data-track="${TRACK}">
${ring(F.areas)}
<div class="hole" aria-hidden="true"></div>
</div></aside>
<main class="doc">
<section class="hero"><h1>${F.title.split(" ").map((w) => `<span>${w}</span>`).join(" ")}</h1><p class="lead">${html(F.intro)}</p></section>
<section><table class="areas"><thead><tr><th>#</th><th>Area</th><th>Owns</th><th>For example</th></tr></thead><tbody>
${F.areas.map((a, i) => `<tr id="area-${i + 1}" ${mark(i, a.name)}><td>${i + 1}</td><td>${esc(a.name)}</td><td>${esc(a.owns)}</td><td>${esc(a.example)}</td></tr>`).join("\n")}
</tbody></table></section>
<section ${mark(F.areas.flatMap((a, i) => (F.operations.text.includes(` ${a.name} `) ? [i] : [])).join())}><h2>${F.operations.title}</h2><p class="lead">${esc(F.operations.text)}</p></section>
<section ${mark("")}><h2>${F.processes.title}</h2><p class="lead">${esc(F.processes.text)}</p>
<div class="domains">
${F.processes.domains.map((d) => `<div class="domain" ${live(d.name)}><header ${mark("all", d.name, d.name)}><div class="coil" aria-hidden="true">${turns(d.processes.map((p) => p.name))}</div><p><b>${d.name}</b> ${esc(d.text)}</p></header>\n${d.processes.map((p) => processHtml(p, d)).join("\n")}</div>`).join("\n")}
</div></section>
<section ${mark("")}><h2>${F.childForms.title}</h2><p class="lead">${esc(F.childForms.text)}</p>
<ul class="forms">${F.childForms.forms.map((f) => `<li ${mark("all", f.name, domainOf[f.name])} ${live(domainOf[f.name])}><b>${f.name}:</b> <span>${esc(f.text)}</span></li>`).join("\n")}</ul></section>
<section class="hard" ${mark("")}><h2>${F.rule.title}</h2><p class="rule">${esc(F.rule.rule)}</p><p class="lead">${esc(F.rule.text)}</p></section>
<section class="chains"><header ${mark("")}><h2>${F.chains.title}</h2><p class="lead">${esc(F.chains.text)}</p></header>
${F.chains.chains.map(chain).join("\n")}
</section>
</main>
</div>
<script type="module">
${read("site/page.js")}</script>
</body>
</html>
`;
}
function picture() {
  const style = "<style>circle{fill:none}.shadow{stroke:#0002}.core{stroke:#f2c01d}.core-edge{stroke:#d39f06;stroke-width:10;opacity:.55}.hit{fill:none}.wire{fill:none;stroke-linecap:round}.base{stroke:#6e3413;stroke-width:15}.body{stroke:#b8622c;stroke-width:11}.shine{stroke:#f0b58b;stroke-width:2.6}.label{fill:#15211e;font:600 25px system-ui,sans-serif}@media(prefers-color-scheme:dark){.label{fill:#e4ebe8}}</style>";
  return ring(F.areas, { page: false }).replace(/(<svg[^>]*>)/, `$1${style}`) + "\n";
}

export const outputs = () => ({ "README.md": readme(), "toroid.svg": picture(), "index.html": page() });
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(outputs())) writeFileSync(new URL(name, import.meta.url), text);
