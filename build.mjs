// Builds README.md, the drawings and index.html from framework.json, and layer-2.md and its part of the page from layer-2.json.
// Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { areaIcon, artLegend, blankChain, inputIcon, processArt } from "./site/art.mjs";
import { coilTile, icon, LEADS, ring, ringDefs, SMALL, source, wordmark } from "./site/mark.mjs";

const SITE = "https://bubba8587.github.io/toroid/";
const REPO = "https://github.com/bubba8587/toroid";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
export const F = JSON.parse(read("framework.json"));
/** Layer 2, a draft until it’s ratified. */
export const L2 = JSON.parse(read("layer-2.json"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
export const domainOf = Object.fromEntries(F.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
for (const f of F.childForms.forms) domainOf[f.name] = domainOf[f.parent];
const idOf = (name) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const NAMES = new RegExp(`\\b(${[...Object.keys(domainOf), ...F.areas.map((a) => a.name)].sort((a, b) => b.length - a.length).join("|")})\\b`, "g");
const DOMAINS = new RegExp(`\\b(${F.processes.domains.map((d) => d.name).join("|")})\\b`, "g");
/** Every process, child form or area named in some text, linked to its definition, but for the one the text belongs to. */
const refs = (text, own) => text.replace(NAMES, (name) => (name === own ? name : `<a class="ref" href="#${idOf(name)}">${name}</a>`));
const domainRefs = (text) => text.replace(DOMAINS, (name) => `<a class="ref" href="#${idOf(name)}">${name}</a>`);
const linked = ({ text, name }, wrap) => esc(text).replace(name, wrap);
// The bounds that put one process after others, verified by the tests.
export const NEEDS = { Decide: { after: ["Search"], bound: "Comes after a Search." }, Prove: { after: ["Observe", "Search"], bound: "Needs both an Observe and a Search." } };
// Suggestions that stand as sentences are listed; the rest follow the word inline.
const listed = (p) => p.suggested.length > 2;

function processMd(p) {
  const out = [`### ${p.name}`, "", p.text];
  if (p.bounds.length) out.push("");
  for (const b of p.bounds) {
    if (typeof b === "string") out.push(`- ${b}`);
    else { out.push(`- ${b.text}`); b.ranks.forEach((r, i) => out.push(`    ${i + 1}. ${r}`)); }
  }
  if (listed(p)) out.push("", "*Suggested:*", "", ...p.suggested.map((s) => `- ${s}`));
  else for (const s of p.suggested) out.push("", `*Suggested:* ${s}`);
  return out.join("\n");
}
function readme() {
  const out = [`# <a href="${SITE}"><img src="wordmark.svg" width="560" alt="Toroid"></a>`, "", `**${F.tagline}**`, "", F.about, "", `[${SITE.slice(8, -1)}](${SITE})`, "", F.intro, "", "| # | Area | Owns | For example |", "|---|---|---|---|"];
  F.areas.forEach((a, i) => out.push(`| ${i + 1} | ${a.name} | ${a.owns} | ${a.example} |`));
  for (const { link } of F.areas) if (link) out.push("", linked(link, (t) => `[${t}](${link.url})`));
  out.push("", `## ${F.operations.title}`, "", F.operations.text, "", `## ${F.processes.title}`, "", F.processes.text);
  for (const d of F.processes.domains) {
    out.push("", `**${d.name}** ${d.text}`);
    for (const p of d.processes) out.push("", processMd(p));
  }
  out.push("", `## ${F.childForms.title}`, "", F.childForms.text, "", ...F.childForms.forms.map((f) => `- **${f.name}:** ${f.text}`));
  out.push("", `## ${F.rules.title}`, ...F.rules.rules.flatMap((r) => ["", `**${r.rule}**`, "", r.text]), "", `## ${F.chains.title}`, "", F.chains.text);
  for (const c of F.chains.chains) out.push(...chainMd(c));
  out.push("", `## ${L2.title}`, "", `*${L2.status}.* ${L2.text}`, "", "[Read it here](layer-2.md)");
  return out.join("\n") + "\n";
}
function chainMd(c) {
  const out = [];
  {
    out.push("", `### ${c.name}`);
    if (c.text) out.push("", c.text);
    out.push("", c.facts.map(([k, v]) => `**${k}:** ${v}`).join(". "), "", "| Process | Areas | Config |", "|---|---|---|", ...c.steps.map((s) => `| ${s.join(" | ")} |`));
    if (c.branch) out.push("", `**${c.branch.name}**`, "", ...c.branch.steps.map(([k, v]) => `- **${k}:** ${v}`));
  }
  return out;
}
function layer2Md() {
  const { inputs, patterns, recipes, sheets, operations, chains, limits } = L2, link = (s) => linkedMd(s);
  const out = [`# ${L2.title}`, "", `*${L2.status}. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*`, "", L2.text, ""];
  for (const r of L2.rules) if (typeof r === "string") out.push(`- ${r}`); else out.push(`- ${r.text}`, ...r.ranks.map((x, i) => `    ${i + 1}. ${x}`));
  out.push("", `## ${limits.title}`, ...(limits.text ? ["", limits.text] : []), "", ...limits.items.map((x) => `- **${x.name}.** ${x.text}`));
  out.push("", `## ${inputs.title}`, "", link(inputs), "", "| Input | Scope | Example |", "|---|---|---|", ...inputs.items.map((x) => `| ${x.name} | ${x.text} | ${x.example} |`));
  out.push("", `## ${patterns.title}`, "", patterns.text);
  for (const g of patterns.groups) out.push("", `**${g.name}** ${g.text}`, "", `| Pattern | ${patterns.columns.join(" | ")} |`, "|---|---|---|---|", ...g.patterns.map((p) => `| [${p.name}](${p.source}) | ${p.is} | ${p.here} | ${p.when} |`));
  out.push("", `## ${sheets.title}`, "", sheets.text);
  for (const s of sheets.items) out.push("", `**${s.name}**`, "", ...s.fields.map(([k, v]) => `- **${k}:** ${v}`));
  out.push("", `## ${recipes.title}`, "", link(recipes), "", ...recipes.items.map((x, i) => `${i + 1}. **${x.name}:** ${x.text}`));
  out.push("", `## ${operations.title}`, "", operations.text, "", "| Category | Role | Example |", "|---|---|---|", ...operations.items.map((x) => `| ${x.name} | ${x.text} | ${x.example} |`));
  out.push("", `## ${chains.title}`, "", chains.text, ...chains.chains.flatMap(chainMd));
  return out.join("\n") + "\n";
}
const linkedMd = ({ text, link }) => text.replace(link.name, `[${link.name}](${link.url})`);

const suggested = (p) => listed(p)
  ? `<div class="suggested"><em>Suggested:</em><ul>${p.suggested.map((s) => `<li>${html(s)}</li>`).join("")}</ul></div>`
  : p.suggested.map((s) => `<p class="suggested"><em>Suggested:</em> ${html(s)}</p>`).join("");
const processWords = (p) => `<h3>${p.name}</h3><p class="text">${html(p.text)}</p>${p.bounds.length ? `<ul>${p.bounds.map((b) => typeof b === "string" ? `<li>${html(b)}</li>` : `<li>${html(b.text)}<ol class="ranks">${b.ranks.map((r) => `<li>${html(r)}</li>`).join("")}</ol></li>`).join("")}</ul>` : ""}${suggested(p)}`;
function processHtml(p, alone) {
  const words = processWords(p).replace(/<(ul|p class="suggested"|div class="suggested")>[^]*$/, (rest) => refs(rest, p.name));
  return `<article class="process" id="${idOf(p.name)}">${processArt(p.name)}${alone ? `<div class="words">${words}</div>` : words}</article>`;
}
const places = (text) => `<div class="places">${text.split(", ").map((t) => { const area = t.replace(/ \(.*\)$/, ""); return `<a class="ref" href="#${idOf(area)}">${areaIcon(area)}${esc(t)}</a>`; }).join("")}</div>`;
// A small coil with a loop per process.
const coil = (n) => `<div class="rod" aria-hidden="true"><i style="--loops:${n}"></i></div>`;
// A stop on a chain: `from` is the stop the line reaches it from.
const stop = (name, body, from = "", kind = "", h = "h4") => `<div class="step ${kind}" data-from="${from}"><i class="stop">${kind === "trigger" ? source() : ""}</i><${h} class="name">${refs(name)}</${h}>${body}</div>`;
const graph = (stops, kind = "") => `<div class="graph${kind}"><svg class="cables" aria-hidden="true"></svg>${stops.join("\n")}<svg class="cables front" aria-hidden="true"></svg></div>`;
function chain(c, level = 3) {
  const [[key, value], ...facts] = c.facts;
  // A step that ends the chain hangs off the one before it, and the chain goes on past it.
  const ends = (i) => /\bends the chain\b/i.test(c.steps[i][2]);
  const steps = c.steps.map(([p, a, config], i) => {
    let before = i - 1;
    while (before >= 0 && ends(before)) before--;
    return stop(p, places(a) + (config ? `<p class="config">${refs(esc(config))}</p>` : ""), before + 1, ends(i) ? "dead end-stop" : "");
  });
  const start = stop(`${key}:`, `<p>${esc(value)}</p>${facts.map(([k, v]) => `<p>${k}: ${esc(v)}</p>`).join("")}`, "", "trigger");
  const b = c.branch, acts = b ? b.steps.filter(([k]) => domainOf[k]).length : 0;
  const branch = b ? `<h4>${b.name}</h4>${graph(b.steps.map(([k, v], i) => stop(`${k}:`, `<p>${refs(esc(v))}</p>`, i ? Math.min(i, acts) - 1 : "", i < acts ? "" : `ending end-stop${i < b.steps.length - 1 ? " dead" : ""}`, "h5")), " fork")}` : "";
  return `<article class="chain"><h${level}>${esc(c.name)}</h${level}>${c.text ? `<p>${esc(c.text)}</p>` : ""}${graph([start, ...steps])}${branch}</article>`;
}
const cards = (items, art = () => "") => `<div class="cards">${items.map((x) => `<article class="card">${art(x.name)}<h4>${esc(x.name)}</h4><p>${refs(esc(x.text))}</p>${x.example ? `<p class="example">${esc(x.example)}</p>` : ""}</article>`).join("\n")}</div>`;
const standard = ({ text, link }) => esc(text).replace(link.name, `<a href="${link.url}">${link.name}</a>`);
const part = (id, { title }, lead, body) => `<section id="${id}" class="part"><h3>${title}</h3>${lead ? `<p class="lead">${lead}</p>` : ""}${body}</section>`;
function layer2() {
  const { inputs, patterns, recipes, sheets, operations, chains, limits } = L2;
  const rule = (r) => typeof r === "string" ? `<li>${refs(esc(r))}</li>` : `<li>${esc(r.text)}<ol class="ranks">${r.ranks.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></li>`;
  const pattern = (p) => `<article class="pattern"><h4><a href="${p.source}">${esc(p.name)}</a></h4>${[p.is, p.here, p.when].map((t, i) => `<p data-is="${patterns.columns[i]}">${i ? refs(esc(t)) : esc(t)}</p>`).join("")}</article>`;
  return `<section id="factory" class="layer band"><header><p class="status">${esc(L2.status)}</p><h2>${L2.title}</h2><p class="lead">${refs(esc(L2.text))}</p></header><ul class="bounds">${L2.rules.map(rule).join("")}</ul></section>
${part("limits", limits, limits.text ? esc(limits.text) : "", cards(limits.items))}
${part("inputs", inputs, standard(inputs), cards(inputs.items, inputIcon))}
${part("patterns", patterns, esc(patterns.text), `<div class="groups">${patterns.groups.map((g) => `<div class="group">${coil(g.patterns.length)}<header><p><b>${g.name}</b> <span>${esc(g.text)}</span></p></header><div class="columns" aria-hidden="true"><i></i>${patterns.columns.map((c) => `<span>${c}</span>`).join("")}</div>${g.patterns.map(pattern).join("\n")}</div>`).join("\n")}</div>`)}
${part("sheets", sheets, refs(esc(sheets.text)), `<div class="sheets">${sheets.items.map((s) => `<article class="sheet"><h4>${s.name}</h4><dl>${s.fields.map(([k, v]) => `<div><dt>${k}</dt><dd>${refs(esc(v))}</dd></div>`).join("")}</dl></article>`).join("\n")}</div>`)}
${part("recipes", recipes, standard(recipes), cards(recipes.items))}
${part("kinds", operations, refs(esc(operations.text)), cards(operations.items))}
<section id="planning" class="chains part"><header><h3>${chains.title}</h3><p class="lead">${esc(chains.text)}</p></header>
${chains.chains.map((c) => chain(c, 4)).join("\n")}</section>`;
}
const setKind = (n) => (n === 1 ? " one" : n > 4 ? " many" : "");
const about = () => esc(F.about).replace(/\d+ areas/, '<a href="#areas">$&</a>').replace(/\d+ distinct processes/, '<a href="#processes">$&</a>').replace("chain together", '<a href="#chains">$&</a>').replace("your own creations", '<a href="#own">$&</a>');
const markRule = (s) => esc(s).replace(/provenance labels|ratification rules/, "<mark>$&</mark>");
function page() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${F.title}: ${F.tagline}</title>
<meta name="description" content="${esc(F.about)}">
<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website"><meta property="og:url" content="${SITE}">
<meta property="og:title" content="${F.title}"><meta property="og:description" content="${F.tagline}">
<meta property="og:image" content="${SITE}social.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${F.title}: ${F.tagline}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon(SMALL))}">
<style>
${read("site/page.css").replace("COIL_TILE", `data:image/svg+xml,${encodeURIComponent(coilTile())}`)}</style>
</head>
<body id="top">
${ringDefs()}
<header class="top"><h1>${wordmark({ tail: 60000 })}</h1><p class="tagline">${F.tagline}</p><p class="about">${about()}</p></header>
<main>
<section id="areas"><div class="areas"><header><h2>Areas</h2><p class="lead">${refs(html(F.intro))}</p></header>
${F.areas.map((a, i) => `<article class="area${a.link ? " first" : ""}" id="${idOf(a.name)}">${areaIcon(a.name)}<h3><span${i < 9 ? ' data-pad="0"' : ""}>${i + 1}</span>${esc(a.name)}</h3><p>${esc(a.owns)}</p><p class="example">${esc(a.example)}</p>${a.link ? `<p class="link">${linked(a.link, (t) => `<a href="${a.link.url}">${t}</a>`)}</p>` : ""}</article>`).join("\n")}
</div></section>
<section id="operations" class="ops"><h2>${F.operations.title}</h2><p class="lead">${refs(esc(F.operations.text))}</p></section>
<section id="processes"><h2>${F.processes.title}</h2><p class="lead">${domainRefs(esc(F.processes.text))}</p>${artLegend()}
<div class="domains">
${F.processes.domains.map((d) => `<div class="domain" id="${idOf(d.name)}">${coil(d.processes.length)}<header><p><b>${d.name}</b> <span>${esc(d.text)}</span></p></header><div class="set${setKind(d.processes.length)}">\n${d.processes.map((p) => processHtml(p, d.processes.length === 1)).join("\n")}</div></div>`).join("\n")}
</div></section>
<section id="forms"><h2>${F.childForms.title}</h2><p class="lead">${esc(F.childForms.text)}</p>
<div class="forms">${F.childForms.forms.map((f) => `<article class="form" id="${idOf(f.name)}">${processArt(f.name)}<h3>${f.name}</h3><p>${refs(esc(f.text), f.name)}</p></article>`).join("\n")}</div></section>
<section id="rule" class="hard band"><h2>${F.rules.title}</h2>${F.rules.rules.map((r) => `<div class="hard-rule"><p class="rule">${markRule(r.rule)}</p><p class="lead">${esc(r.text)}</p></div>`).join("\n")}${ring("slab")}</section>
<section id="chains" class="chains"><header><h2>${F.chains.title}</h2><p class="lead">${esc(F.chains.text)}</p></header>
${F.chains.chains.map((c) => chain(c)).join("\n")}
<figure id="own" class="closing">${blankChain()}<figcaption>For your own creations</figcaption></figure>
</section>
${layer2()}
</main>
<footer class="band"><nav aria-label="Sections"><a href="#top">Top</a><a href="#areas">Areas</a><a href="#processes">Processes</a><a href="#forms">Child forms</a><a href="#chains">Chains</a><a href="#factory">Layer 2</a></nav><div class="links"><a href="${REPO}">GitHub</a><a href="${F.areas[0].link.url}">${F.areas[0].link.name}</a></div></footer>
<script type="module">
const LEADS = ${JSON.stringify(LEADS)};
${read("site/page.js")}</script>
</body>
</html>
`;
}

export const outputs = () => ({ "README.md": readme(), "layer-2.md": layer2Md(), "toroid.svg": icon() + "\n", "wordmark.svg": wordmark({ alone: true }) + "\n", "index.html": page() });
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(outputs())) writeFileSync(new URL(name, import.meta.url), text);
