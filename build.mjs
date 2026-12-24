// Builds README.md, the drawings and index.html from framework.json. Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { areaIcon, blankChain, processArt } from "./site/art.mjs";
import { coilTile, icon, LEADS, ring, ringDefs, SMALL, source, wordmark } from "./site/mark.mjs";

const SITE = "https://bubba8587.github.io/toroid/";
const REPO = "https://github.com/bubba8587/toroid";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
export const F = JSON.parse(read("framework.json"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
export const domainOf = Object.fromEntries(F.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
for (const f of F.childForms.forms) domainOf[f.name] = domainOf[f.parent];
const idOf = (name) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const NAMES = new RegExp(`\\b(${Object.keys(domainOf).join("|")})\\b`, "g");
/** Every process or child form named in some text, linked to its definition, but for the one the text belongs to. */
const refs = (text, own) => text.replace(NAMES, (name) => (name === own ? name : `<a class="ref" href="#${idOf(name)}">${name}</a>`));
const linked = ({ text, name }, wrap) => esc(text).replace(name, wrap);
// The bounds that put one process after others, for the chain a visitor makes and for the tests.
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
  out.push("", `## ${F.rule.title}`, "", `**${F.rule.rule}**`, "", F.rule.text, "", `## ${F.chains.title}`, "", F.chains.text);
  for (const c of F.chains.chains) {
    out.push("", `### ${c.name}`);
    if (c.text) out.push("", c.text);
    out.push("", c.facts.map(([k, v]) => `**${k}:** ${v}`).join(". "), "", "| Process | Areas | Config |", "|---|---|---|", ...c.steps.map((s) => `| ${s.join(" | ")} |`));
    if (c.branch) out.push("", `**${c.branch.name}**`, "", ...c.branch.steps.map(([k, v]) => `- **${k}:** ${v}`));
  }
  return out.join("\n") + "\n";
}

const suggested = (p) => listed(p)
  ? `<div class="suggested"><em>Suggested:</em><ul>${p.suggested.map((s) => `<li>${html(s)}</li>`).join("")}</ul></div>`
  : p.suggested.map((s) => `<p class="suggested"><em>Suggested:</em> ${html(s)}</p>`).join("");
const processWords = (p) => `<h3>${p.name}</h3><p class="text">${html(p.text)}</p>${p.bounds.length ? `<ul>${p.bounds.map((b) => typeof b === "string" ? `<li>${html(b)}</li>` : `<li>${html(b.text)}<ol class="ranks">${b.ranks.map((r) => `<li>${html(r)}</li>`).join("")}</ol></li>`).join("")}</ul>` : ""}${suggested(p)}`;
function processHtml(p, alone) {
  const words = processWords(p).replace(/<(ul|p class="suggested"|div class="suggested")>[^]*$/, (rest) => refs(rest, p.name));
  return `<article class="process" id="${idOf(p.name)}">${processArt(p.name)}${alone ? `<div class="words">${words}</div>` : words}</article>`;
}
const places = (text) => `<div class="places">${text.split(", ").map((t) => `<span>${areaIcon(t.replace(/ \(.*\)$/, ""))}${esc(t)}</span>`).join("")}</div>`;
// A small coil with a loop per process.
const coil = (n) => `<div class="rod" aria-hidden="true"><i style="--loops:${n}"></i></div>`;
// A stop on a chain: `from` is the stop the line reaches it from.
const stop = (name, body, from = "", kind = "", h = "h4") => `<div class="step ${kind}" data-from="${from}"><i class="stop">${kind === "trigger" ? source() : ""}</i><${h} class="name">${refs(name)}</${h}>${body}</div>`;
const graph = (stops, kind = "") => `<div class="graph${kind}"><svg class="cables" aria-hidden="true"></svg>${stops.join("\n")}<svg class="cables front" aria-hidden="true"></svg></div>`;
function chain(c) {
  const [[key, value], ...facts] = c.facts;
  // A step that ends the chain hangs off the one before it, and the chain goes on past it.
  const ends = (i) => /Ends the chain/.test(c.steps[i][2]);
  const steps = c.steps.map(([p, a, config], i) => {
    let before = i - 1;
    while (before >= 0 && ends(before)) before--;
    return stop(p, places(a) + (config ? `<p class="config">${esc(config)}</p>` : ""), before + 1, ends(i) ? "dead end-stop" : "");
  });
  const start = stop(`${key}:`, `<p>${esc(value)}</p>${facts.map(([k, v]) => `<p>${k}: ${esc(v)}</p>`).join("")}`, "", "trigger");
  const b = c.branch, acts = b ? b.steps.filter(([k]) => domainOf[k]).length : 0;
  const branch = b ? `<h4>${b.name}</h4>${graph(b.steps.map(([k, v], i) => stop(`${k}:`, `<p>${esc(v)}</p>`, i ? Math.min(i, acts) - 1 : "", i < acts ? "" : `end-stop${i < b.steps.length - 1 ? " dead" : ""}`, "h5")), " fork")}` : "";
  return `<article class="chain" data-chain="${esc(plain(c)).replace(/"/g, "&quot;")}"><h3>${esc(c.name)}</h3>${c.text ? `<p>${esc(c.text)}</p>` : ""}${graph([start, ...steps])}${branch}</article>`;
}
// What the page's own chain needs to know of the framework.
export const data = () => ({
  domains: F.processes.domains.map((d) => ({ name: d.name, processes: d.processes.map((p) => ({ name: p.name, md: processMd(p), html: `<div>${processWords(p)}</div>` })) })),
  forms: F.childForms.forms, areas: F.areas.map((a) => ({ name: a.name, icon: areaIcon(a.name), owns: a.owns })), needs: NEEDS, rule: F.rule, ring: ring("source"),
});
const plain = (c) => JSON.stringify(savedChain(c));
export const savedChain = (c) => [c.facts.map(([k, v], i) => (i ? `${k}: ${v}` : v)).join(". "), c.steps.map(([p, a, config]) => [p.split(", "), a.split(", ").map((x) => x.replace(/ \(.*\)$/, "")), config]),
  ...(c.branch ? [[[c.branch.name, c.branch.steps.filter(([k]) => domainOf[k]).map(([k, v]) => [[k], [], v]), c.branch.steps.filter(([k]) => !domainOf[k])]]] : [])];
const setKind = (n) => (n === 1 ? " one" : n > 4 ? " many" : "");
const about = () => esc(F.about).replace(/\d+ areas/, '<a href="#areas">$&</a>').replace(/\d+ distinct processes/, '<a href="#processes">$&</a>').replace("chain together", '<a href="#chains">$&</a>').replace("your own creations", '<a href="#own">$&</a>');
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
<body>
${ringDefs()}
<header class="top"><h1>${wordmark()}</h1><p class="tagline">${F.tagline}</p><p class="about">${about()}</p></header>
<main>
<section id="areas"><div class="areas"><header><h2>Areas</h2><p class="lead">${html(F.intro)}</p></header>
${F.areas.map((a, i) => `<article class="area${a.link ? " first" : ""}" id="${idOf(a.name)}">${areaIcon(a.name)}<h3><span${i < 9 ? ' data-pad="0"' : ""}>${i + 1}</span>${esc(a.name)}</h3><p>${esc(a.owns)}</p><p class="example">${esc(a.example)}</p>${a.link ? `<p class="link">${linked(a.link, (t) => `<a href="${a.link.url}">${t}</a>`)}</p>` : ""}</article>`).join("\n")}
</div></section>
<section><h2>${F.operations.title}</h2><p class="lead">${esc(F.operations.text)}</p></section>
<section id="processes"><h2>${F.processes.title}</h2><p class="lead">${esc(F.processes.text)}</p>
<div class="domains">
${F.processes.domains.map((d) => `<div class="domain">${coil(d.processes.length)}<header><p><b>${d.name}</b> <span>${esc(d.text)}</span></p></header><div class="set${setKind(d.processes.length)}">\n${d.processes.map((p) => processHtml(p, d.processes.length === 1)).join("\n")}</div></div>`).join("\n")}
</div></section>
<section><h2>${F.childForms.title}</h2><p class="lead">${esc(F.childForms.text)}</p>
<div class="forms">${F.childForms.forms.map((f) => `<article class="form" id="${idOf(f.name)}">${processArt(f.name)}<h3>${f.name}</h3><p>${refs(esc(f.text), f.name)}</p></article>`).join("\n")}</div></section>
<section class="hard"><h2>${F.rule.title}</h2><p class="rule">${esc(F.rule.rule).replace("provenance labels", "<mark>provenance labels</mark>")}</p><p class="lead">${esc(F.rule.text)}</p>${ring("slab")}</section>
<section id="chains" class="chains"><header><h2>${F.chains.title}</h2><p class="lead">${esc(F.chains.text)}</p></header>
${F.chains.chains.map(chain).join("\n")}
</section>
<section id="own" class="chains"><h2>For your own creations</h2><div id="yours">${blankChain()}</div></section>
</main>
<footer><a href="${REPO}">GitHub</a><a href="${F.areas[0].link.url}">${F.areas[0].link.name}</a></footer>
<script type="module">
const LEADS = ${JSON.stringify(LEADS)};
const DATA = ${JSON.stringify(data()).replace(/</g, "\\u003c")};
${read("site/chain.mjs").replace(/^export /gm, "")}${read("site/page.js")}${read("site/yours.js")}</script>
</body>
</html>
`;
}

export const outputs = () => ({ "README.md": readme(), "toroid.svg": icon() + "\n", "wordmark.svg": wordmark({ alone: true }) + "\n", "index.html": page() });
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(outputs())) writeFileSync(new URL(name, import.meta.url), text);
