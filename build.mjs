// Builds README.md, toroid.svg and index.html from framework.json. Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ring, TRACK } from "./site/ring.mjs";
import { chainMarkdown } from "./site/rules.mjs";
import { STYLE } from "./site/picture.mjs";
import { agentMarkdown, processMarkdown, slug } from "./site/agent.mjs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
export const F = JSON.parse(read("framework.json"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
const domainOf = Object.fromEntries(F.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
for (const f of F.childForms.forms) domainOf[f.name] = domainOf[f.parent];
export { domainOf };
// Suggestions that stand as sentences are listed; the rest follow the word inline.
const listed = (p) => p.suggested.length > 2;

function readme() {
  const out = [`# ${F.title}`, "", "![Toroid](toroid.svg)", "", F.intro, "", "| # | Area | Owns | For example |", "|---|---|---|---|"];
  F.areas.forEach((a, i) => out.push(`| ${i + 1} | ${a.name} | ${a.owns} | ${a.example} |`));
  out.push("", `## ${F.operations.title}`, "", F.operations.text, "", `## ${F.processes.title}`, "", F.processes.text);
  for (const d of F.processes.domains) {
    out.push("", `**${d.name}** ${d.text}`);
    for (const p of d.processes) {
      out.push("", processMarkdown(p));
    }
  }
  out.push("", `## ${F.childForms.title}`, "", F.childForms.text, "", ...F.childForms.forms.map((f) => `- **${f.name}:** ${f.text}`));
  out.push("", `## ${F.rule.title}`, "", `**${F.rule.rule}**`, "", F.rule.text, "", `## ${F.chains.title}`, "", F.chains.text);
  for (const c of F.chains.chains) {
    out.push("", chainMarkdown(c));
    if (c.branch) out.push("", `**${c.branch.name}**`, "", ...c.branch.steps.map(([k, v]) => `- **${k}:** ${v}`));
  }
  out.push("", "## Commands", "", "```", "npx github:bubba8587/toroid map", "npx github:bubba8587/toroid map --svg toroid.svg", `npx github:bubba8587/toroid agent "${F.chains.chains[0].name}"`, "```");
  return out.join("\n") + "\n";
}

const live = (name) => `style="--live:var(--${domainOf[name]})"`;
const facts = (c) => `<p>${c.facts.map(([k, v]) => `<b>${k}:</b> ${esc(v)}`).join(". ")}</p>`;
function processHtml(p) {
  const bounds = p.bounds.map((b) => typeof b === "string" ? `<li>${html(b)}</li>` : `<li>${html(b.text)}<ol>${b.ranks.map((r) => `<li>${html(r)}</li>`).join("")}</ol></li>`).join("");
  const suggested = listed(p)
    ? `<div class="suggested-list"><em>Suggested:</em><ul>${p.suggested.map((s) => `<li>${html(s)}</li>`).join("")}</ul></div>`
    : p.suggested.map((s) => `<p class="suggested"><em>Suggested:</em> ${html(s)}</p>`).join("");
  return `<article class="process"><h3><button data-process="${p.name}">${p.name}</button></h3><p class="text">${html(p.text)}</p>${bounds && `<ul>${bounds}</ul>`}${suggested}</article>`;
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
<div class="hole" aria-live="polite"><b>Toroid</b><button class="run">Play</button></div>
</div></aside>
<main class="doc">
<section><h1>${F.title}</h1><p class="lead">${html(F.intro)}</p>
<table class="areas"><thead><tr><th>#</th><th>Area</th><th>Owns</th><th>For example</th></tr></thead><tbody>
${F.areas.map((a, i) => `<tr><td>${i + 1}</td><td><button>${esc(a.name)}</button></td><td>${esc(a.owns)}</td><td>${esc(a.example)}</td></tr>`).join("\n")}
</tbody></table></section>
<section class="map"><h2>An artifact is any item in an area.</h2>
<form><label>GitHub <input name="repo" placeholder="owner/repo" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="verb">Map</button><label class="verb folder">Folder<input type="file" webkitdirectory multiple></label></form>
<p class="said" role="status"></p><div class="found"></div></section>
<section><h2>${F.operations.title}</h2><p>${esc(F.operations.text)}</p></section>
<section><h2>${F.processes.title}</h2><p>${esc(F.processes.text)}</p>
${F.processes.domains.map((d) => `<div class="domain" style="--live:var(--${d.name})"><p><b>${d.name}</b> ${esc(d.text)}</p>\n${d.processes.map(processHtml).join("\n")}</div>`).join("\n")}
</section>
<section><h2>${F.childForms.title}</h2><p>${esc(F.childForms.text)}</p>
<ul class="forms">${F.childForms.forms.map((f) => `<li ${live(f.name)}><button data-process="${f.name}">${f.name}:</button> ${esc(f.text)}</li>`).join("\n")}</ul></section>
<section><h2>${F.rule.title}</h2><p class="rule">${esc(F.rule.rule)}</p><p>${esc(F.rule.text)}</p></section>
<section><h2>${F.chains.title}</h2><p>${esc(F.chains.text)}</p>
${F.chains.chains.map((c, i) => `<article class="chain"><header><h3>${esc(c.name)}</h3><span class="verbs"><button class="fork">Fork</button><button class="play">Play</button></span></header>${c.text ? `<p>${esc(c.text)}</p>` : ""}${facts(c)}
<table class="steps"><thead><tr><th>Process</th><th>Areas</th><th>Config</th></tr></thead><tbody>
${c.steps.map((s, j) => `<tr data-step="${i}-${j}" ${live(s[0].split(", ")[0])}><td><button>${s[0]}</button></td><td>${esc(s[1])}</td><td>${esc(s[2])}</td></tr>`).join("\n")}
</tbody></table>${c.branch ? `<div><b>${c.branch.name}</b><ul>${c.branch.steps.map(([k, v]) => `<li><b>${k}:</b> ${esc(v)}</li>`).join("")}</ul></div>` : ""}</article>`).join("\n")}
<article class="maker"><header><h3>Process chain</h3><span class="verbs"><button class="copy">Copy</button><button class="as-agent">Agent</button><button class="play">Play</button></span></header>
<div class="facts"><label>Name <input name="chain" autocomplete="off"></label><label>Trigger <input name="trigger" autocomplete="off"></label></div>
<ol></ol><button class="add">Add</button></article>
</section>
</main>
</div>
<script type="application/json" id="framework">${JSON.stringify(F).replace(/</g, "\\u003c")}</script>
<script type="module">
${["rules", "ring", "map", "agent"].map((m) => read(`site/${m}.mjs`).replace(/^import .*\n/gm, "").replace(/^export /gm, "")).join("\n")}
${read("site/page.js")}</script>
</body>
</html>
`;
}
function picture() {
  return ring(F.areas, { interactive: false }).replace(/(<svg[^>]*>)/, `$1${STYLE}`) + "\n";
}

export const outputs = () => ({ "README.md": readme(), "toroid.svg": picture(), "index.html": page(), ...Object.fromEntries(F.chains.chains.map((c) => [`agents/${slug(c.name)}.md`, agentMarkdown(F, c)])) });
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(outputs())) writeFileSync(new URL(name, import.meta.url), text);
