// Builds README.md, the drawings and index.html from framework.json, and layer-2.md and its part of the page from layer-2.json.
// Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { areaIcon, artLegend, blankChain, processArt, resourceIcon, themeIcon } from "./site/art.mjs";
import { doings, factoryFloor } from "./site/floor.mjs";
import { coilTile, icon, LEADS, ring, ringDefs, SMALL, source, wordmark } from "./site/mark.mjs";
import { PIECES } from "./site/wires.mjs";

const SITE = "https://bubba8587.github.io/toroid/";
const REPO = "https://github.com/bubba8587/toroid";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
export const F = JSON.parse(read("framework.json"));
/** The factory section, a draft until it’s ratified. */
export const L2 = JSON.parse(read("layer-2.json"));
export const MORE = JSON.parse(read("areas.json"));
/** The setup guide, a draft until it’s ratified. */
export const S = JSON.parse(read("setup.json"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
export const domainOf = Object.fromEntries(F.processes.domains.flatMap((d) => d.processes.map((p) => [p.name, d.name])));
for (const f of F.childForms.forms) domainOf[f.name] = domainOf[f.parent];
const idOf = (name) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const NAMES = new RegExp(`\\b(${[...Object.keys(domainOf), ...F.areas.map((a) => a.name)].sort((a, b) => b.length - a.length).join("|")})\\b`, "g");
const DOMAINS = new RegExp(`\\b(${F.processes.domains.map((d) => d.name).join("|")})\\b`, "g");
/** Every process, child form or area named in some text, linked to its definition, but for the one the text belongs to. */
const refs = (text, own, base = "") => text.replace(NAMES, (name) => (name === own ? name : `<a class="ref" href="${base}#${idOf(name)}">${name}</a>`));
const domainRefs = (text, base = "") => text.replace(DOMAINS, (name) => `<a class="ref" href="${base}#${idOf(name)}">${name}</a>`);
const linked = ({ text, name }, wrap) => esc(text).replace(name, wrap);
// The bounds that put one process after others, verified by the tests.
export const AGAIN = "Anything changed since it was Observed must be Observed again first.";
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
  const out = [`# <a href="${SITE}"><img src="wordmark.svg" width="560" alt="Toroid"></a>`, "", `**${F.tagline}**`, "", F.about, "", `[${SITE.slice(8, -1)}](${SITE})`, "", `## ${F.history.title}`, "", F.history.text.join("\n\n"), "", "## Areas", "", F.intro, "", "| # | Area | Owns | For example |", "|---|---|---|---|"];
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
  out.push("", `## ${L2.title}`, "", `*${L2.status}.* ${L2.text}`, "", "[Read it here](layer-2.md) · [Setup guide](setup.md)");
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
  const { why, differences, resources, implementing } = L2;
  const out = [`# ${L2.title}`, "", `*${L2.status}. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*`, "", L2.text];
  out.push("", `## ${why.title}`, "", why.text, "", `| | ${why.columns.join(" | ")} |`, "|---|---|---|---|", ...why.items.map((x) => `| **${x.name}** | ${x.problem} | ${x.solution} | ${x.toroid} |`));
  for (const part of [differences, resources, implementing]) {
    out.push("", `## ${part.title}`);
    if (part.text) out.push("", part.link ? linkedMd(part) : part.text);
    out.push("", ...part.items.map((x) => `- **${x.name}.** ${x.text}`));
    if (part.guide) out.push("", part.guide.text.replace(part.guide.name, `[${part.guide.name}](${part.guide.md})`));
  }
  return out.join("\n") + "\n";
}
function setupMd() {
  const { inputs, repo, playbook, chains, examples, measure } = S;
  const out = [`# Toroid: ${S.title}`, "", `*${S.status}. Back to [Toroid](README.md) · [The factory](layer-2.md).*`, "", S.text];
  out.push("", `## ${inputs.title}`, "", inputs.text, "", "| Input | What to record | Example |", "|---|---|---|", ...inputs.items.map((x) => `| ${x.name} | ${x.text} | ${x.example} |`));
  out.push("", `## ${repo.title}`, "", repo.text, "", ...repo.items.map((x) => `- **${x.name}.** ${linkedMd({ text: x.text, link: F.areas[0].link })}`));
  out.push("", `## ${playbook.title}`, "", playbook.text, "", ...playbook.items.map(([k, v]) => `- **${k}:** ${v}`));
  if (playbook.template) out.push("", playbook.template.text.replace(playbook.template.name, `[${playbook.template.name}](${playbook.template.file})`));
  out.push("", `## ${chains.title}`, "", linkedMd({ text: chains.text, link: L2.implementing.link }), "", ...chains.items.map((x) => `- **${x.name}.** ${x.text}`));
  if (chains.validator) out.push("", chains.validator.text.replace(chains.validator.name, `[${chains.validator.name}](${chains.validator.file})`));
  out.push("", `### ${chains.agents.title}`);
  for (const c of AGENTS) out.push("", `<details><summary>${c.kind}: <b>${c.name}</b></summary>`, ...chainMd(c).slice(2), "", "```text", prompt(c), "```", "", "</details>");
  out.push("", `## ${examples.title}`, "", examples.text);
  for (const ex of examples.items) out.push("", `### ${ex.name}`, "", `*${ex.profile}*`, "", ...ex.fields.map(([k, v]) => `- **${k}:** ${v}`));
  out.push("", `## ${measure.title}`, "", measure.text, "", ...measure.items.map((x) => `- ${x}`), "", `### ${measure.prompt.title}`, "", measure.prompt.text, "", "```text", measure.prompt.code, "```");
  return out.join("\n") + "\n";
}
const linkedMd = ({ text, link }) => text.replace(link.name, `[${link.name}](${link.url})`);

const suggested = (p) => listed(p)
  ? `<div class="suggested"><em>Suggested:</em><ul>${p.suggested.map((s) => `<li>${html(s)}</li>`).join("")}</ul></div>`
  : p.suggested.map((s) => `<p class="suggested"><em>Suggested:</em> ${html(s)}</p>`).join("");
const processWords = (p, level = 3) => `<h${level}>${p.name}</h${level}><p class="text">${html(p.text)}</p>${p.bounds.length ? `<ul>${p.bounds.map((b) => typeof b === "string" ? `<li>${html(b)}</li>` : `<li>${html(b.text)}<ol class="ranks">${b.ranks.map((r) => `<li>${html(r)}</li>`).join("")}</ol></li>`).join("")}</ul>` : ""}${suggested(p)}`;
function processHtml(p, alone, art = processArt, level = 3) {
  const words = processWords(p, level).replace(/<(ul|p class="suggested"|div class="suggested")>[^]*$/, (rest) => refs(rest, p.name));
  return `<article class="process" id="${idOf(p.name)}">${art(p.name)}${alone ? `<div class="words">${words}</div>` : words}</article>`;
}
const places = (text, base = "") => `<div class="places">${text.split(", ").map((t) => { const area = t.replace(/ \(.*\)$/, ""); return `<a class="ref" href="${base}#${idOf(area)}">${areaIcon(area)}${esc(t)}</a>`; }).join("")}</div>`;
// A small coil with a loop per process.
const coil = (n) => `<div class="rod" aria-hidden="true"><i style="--loops:${n}"></i></div>`;
// A stop on a chain: `from` is the stop the line reaches it from.
const stop = (name, body, from = "", kind = "", h = "h4", base = "") => `<div class="step ${kind}" data-from="${from}"><i class="stop">${kind === "trigger" ? source() : ""}</i><${h} class="name">${refs(name, "", base)}</${h}>${body}</div>`;
const graph = (stops, kind = "") => `<div class="graph${kind}"><svg class="cables" aria-hidden="true"></svg>${stops.join("\n")}<svg class="cables front" aria-hidden="true"></svg></div>`;
/** A chain as its line of stops. `level` is its title's heading, or 0 for none. */
function chain(c, level = 3, base = "") {
  const [[key, value], ...facts] = c.facts;
  // A step that ends the chain hangs off the one before it, and the chain goes on past it.
  const ends = (i) => /\bends the chain\b/i.test(c.steps[i][2]);
  const steps = c.steps.map(([p, a, config], i) => {
    let before = i - 1;
    while (before >= 0 && ends(before)) before--;
    return stop(p, places(a, base) + (config ? `<p class="config">${refs(esc(config), "", base)}</p>` : ""), before + 1, ends(i) ? "dead end-stop" : "", "h4", base);
  });
  const start = stop(`${key}:`, `<p>${esc(value)}</p>${facts.map(([k, v]) => `<p>${k}: ${esc(v)}</p>`).join("")}`, "", "trigger");
  const b = c.branch, acts = b ? b.steps.filter(([k]) => domainOf[k]).length : 0;
  const branch = b ? `<h4>${b.name}</h4>${graph(b.steps.map(([k, v], i) => stop(`${k}:`, `<p>${refs(esc(v), "", base)}</p>`, i ? Math.min(i, acts) - 1 : "", i < acts ? "" : `ending end-stop${i < b.steps.length - 1 ? " dead" : ""}`, "h5", base)), " fork")}` : "";
  return `<article class="chain">${level ? `<h${level}>${esc(c.name)}</h${level}>` : ""}${c.text ? `<p>${esc(c.text)}</p>` : ""}${graph([start, ...steps])}${branch}</article>`;
}
/** The chains the setup guide shows, each with its kind: one of framework.json's, or its own. */
export const AGENTS = S.chains.agents.items.map(({ use, ...own }) => ({ ...(use ? F.chains.chains.find((c) => c.name === use) : own), kind: own.kind }));
const plain = (s) => s.replace(/\*/g, "");
const boundMd = (b) => (typeof b === "string" ? [`  - ${plain(b)}`] : [`  - ${b.text}`, ...b.ranks.map((r, i) => `    ${i + 1}. ${r}`)]);
/** A chain as a prompt that needs no other file: its steps, and layer 1's own words for each process it uses, its bounds
 * and its domain's handling of provenance included. */
export function prompt(c) {
  const line = ([p, areas, config], i) => `${i + 1}. ${p} (${areas})${config ? `: ${config}` : ""}`;
  const used = new Set([...c.steps, ...(c.branch?.steps ?? [])].flatMap(([p]) => p.split(", ")));
  const forms = F.childForms.forms.filter((f) => used.has(f.name));
  for (const f of forms) used.add(f.parent);
  return [
    "Run this process chain in order.", "",
    c.name, ...(c.text ? [c.text] : []), ...c.facts.map(([k, v]) => `${k}: ${v}`), "", ...c.steps.map(line),
    ...(c.branch ? ["", c.branch.name, ...c.branch.steps.map(([k, v]) => `- ${k}: ${v}`)] : []),
    ...F.processes.domains.flatMap((d) => {
      const processes = d.processes.filter((p) => used.has(p.name));
      return processes.length ? ["", `${d.name} ${d.text}`, ...processes.flatMap((p) => [`- ${p.name}: ${plain(p.text)}`, ...p.bounds.flatMap(boundMd)])] : [];
    }),
    ...(forms.length ? ["", F.childForms.title, ...forms.map((f) => `- ${f.name}: ${f.text}`)] : []),
    "", F.rules.title, ...F.rules.rules.map((r) => `- ${r.rule} ${r.text}`),
  ].join("\n");
}
const promptBox = (code, h = "h4", title = "Prompt") => `<div class="prompt-head"><${h}>${title}</${h}><button type="button" class="copy" hidden>Copy</button></div><pre class="prompt-box"><code>${esc(code)}</code></pre>`;
const agents = () => `<div class="agents"><h3>${S.chains.agents.title}</h3>
${factoryFloor(AGENTS, { idOf, domainOf, areas: F.areas })}
${AGENTS.map((c) => `<details class="agent" id="agent-${idOf(c.name)}"><summary><span class="kind">${c.kind}</span><b>${esc(c.name)}</b></summary>${chain(c, 0, "./")}${promptBox(prompt(c))}</details>`).join("\n")}</div>`;
const standard = ({ text, link }, base = "") => {
  const linked = refs(domainRefs(esc(text), base), "", base);
  return link ? linked.replace(link.name, `<a href="${link.url}">${link.name}</a>`) : linked;
};
const factoryNoArt = () => "";
const factoryCard = (x, art = factoryNoArt, base = "", h = "h4") => `<article class="process"${art !== factoryNoArt ? ` id="${idOf(x.name)}"` : ""}>${art(x.name)}<${h}>${esc(x.name)}</${h}><p>${refs(esc(x.text), "", base)}</p>${x.example ? `<p class="example">${esc(x.example)}</p>` : ""}</article>`;
function layer2() {
  const { floor, why, differences, resources, implementing } = L2;
  const guide = (g) => g ? `<p class="guide">${esc(g.text).replace(g.name, `<a href="${g.html}">${g.name}</a>`)}</p>` : "";
  const section = (id, p, art = factoryNoArt) => `<section id="${id}" class="part"><h3>${p.title}</h3>${p.text ? `<p class="lead">${standard(p)}</p>` : ""}<div class="set${setKind(p.items.length)}">\n${p.items.map((x) => factoryCard(x, art)).join("\n")}</div>${guide(p.guide)}</section>`;
  return `<section id="factory" class="layer band"><header><h2>${L2.title}</h2><p class="lead">${esc(L2.text)}</p></header></section>
<section id="floor" class="part"><h3>${floor.title}</h3><p class="lead">${refs(esc(floor.text))}</p>
${factoryFloor(AGENTS, { idOf, domainOf, areas: F.areas, base: "setup.html" })}</section>
<section id="why" class="part"><h3>${why.title}</h3><p class="lead">${refs(esc(why.text))}</p><div class="why">
${why.items.map((x) => `<article><h4>${esc(x.name)}</h4>${["problem", "solution", "toroid"].map((k, i) => `<div><p class="col">${why.columns[i]}</p><p>${k === "toroid" ? refs(esc(x[k])) : esc(x[k])}</p></div>`).join("")}</article>`).join("\n")}</div></section>
${section("differences", differences)}
${section("resources", resources, resourceIcon)}
${section("implementing", implementing)}`;
}
const setKind = (n) => (n === 1 ? " one" : n === 2 ? " two" : n === 3 || n === 6 ? " six" : n > 4 ? " many" : "");
const about = () => esc(F.about).replace(/\d+ areas/, '<a href="#areas">$&</a>').replace(/\d+ distinct processes/, '<a href="#processes">$&</a>').replace("chain together", '<a href="#chains">$&</a>').replace("your own creations", '<a href="setup.html">$&</a>');
const markRule = (s) => esc(s).replace(/provenance labels|ratification rules/, "<mark>$&</mark>");
const SECTIONS = [["#areas", "Areas"], ["#processes", "Processes"], ["#forms", "Child forms"], ["#chains", "Chains"], ["#factory", "The factory"], ["setup.html", "Setup guide"]];
const SETUP_SECTIONS = [["./", "Framework"], ["#inputs", "Inputs"], ["#repo", "Repository"], ["#playbook", "Playbook"], ["#chains", "Operations"], ["#examples", "Examples"], ["#measure", "Measure"]];
const navLinks = (list) => list.map(([href, name]) => `<a href="${href}">${name}</a>`).join("");
// Clear over the top of the page, orange with the wordmark once it scrolls (site/page.js).
const bar = (list = SECTIONS, home = "#top", cls = "") => `<div class="bar${cls}"><div><a class="home" href="${home}">${wordmark()}</a><nav aria-label="Page">${navLinks(list)}</nav><a href="${REPO}">GitHub</a><button type="button" class="theme" hidden>${themeIcon()}</button></div></div>`;
const docHead = (title, desc, canonical) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:url" content="${canonical}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}social.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${F.title}: ${F.tagline}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon(SMALL))}">
<script>try { const t = localStorage.getItem("theme"); if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; } catch {}</script>
<style>
${read("site/page.css").replace("COIL_TILE", `data:image/svg+xml,${encodeURIComponent(coilTile())}`).replaceAll("LEAD_LEVEL", LEADS.level).replaceAll("LEAD_WIRE", LEADS.wire)}</style>
</head>`;
/** The longer look at an area, which opens over the page. */
function about1(a) {
  const { holds, elsewhere, sample, intro, sections, template } = MORE.areas[a.name], r = (t) => refs(esc(t), a.name);
  const by = (kind) => AGENTS.filter((c) => doings(c, domainOf).some((s) => s.kind === kind && s.areas.includes(a.name))).map((c) => esc(c.name.replace(/, using .*$/, "").replace(/ agent$/, "")));
  const changed = by("change"), read = by("read");
  const body = sections
    ? `<h4>What a Playbook covers</h4><p class="sample-note">With a sample rule for each. ${MORE.sampleNote}.</p><dl>${sections.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p><a href="${REPO}/blob/develop/${template.file}">${template.text}</a></p>`
    : `<div class="halves"><div><h4>What goes in it</h4><ul>${holds.map((h) => `<li>${r(h)}</li>`).join("")}</ul></div><div><pre>${esc(sample)}</pre><p class="sample-note">${MORE.sampleNote}</p></div></div>`;
  return `<dialog class="about-area" id="about-${idOf(a.name)}" closedby="any" aria-labelledby="about-${idOf(a.name)}-h"><form method="dialog"><button aria-label="Close">&times;</button></form><h3 id="about-${idOf(a.name)}-h">${areaIcon(a.name)}${esc(a.name)}</h3><p>${intro ? r(intro) : esc(a.owns)}</p>${body}<h4>What goes somewhere else</h4><p>${r(elsewhere)}</p><h4>In the example factory</h4><p>${changed.length || read.length ? `Changed by: ${changed.join(", ") || "no agent"}. Read by: ${read.join(", ") || "no agent"}. <a href="#floor">See the diagram</a>` : "None of the example agents works on it. One of yours could."}</p></dialog>`;
}
function page() {
  return `${docHead(`${F.title}: ${F.tagline}`, F.about, SITE)}
<body id="top">
${ringDefs()}
${bar()}
<header class="top"><h1>${wordmark({ tail: 60000 })}</h1><p class="tagline">${F.tagline}</p><p class="about">${about()}</p></header>
<main>
<section id="history"><h2>${F.history.title}</h2>${F.history.text.map((t) => `<p class="lead">${esc(t)}</p>`).join("")}</section>
<section id="areas"><div class="areas"><header><h2>Areas</h2><p class="lead">${refs(html(F.intro))}</p></header>
${F.areas.map((a, i) => `<article class="area${a.link ? " first" : ""}" id="${idOf(a.name)}">${areaIcon(a.name)}<h3><span${i < 9 ? ' data-pad="0"' : ""}>${i + 1}</span><a class="more" href="#about-${idOf(a.name)}">${esc(a.name)}</a></h3><p>${esc(a.owns)}</p><p class="example">${esc(a.example)}</p>${a.link ? `<p class="link">${linked(a.link, (t) => `<a href="${a.link.url}">${t}</a>`)}</p>` : ""}</article>`).join("\n")}
</div>
${F.areas.map(about1).join("\n")}</section>
<section id="operations" class="ops"><h2>${F.operations.title}</h2><p class="lead">${refs(esc(F.operations.text))}</p></section>
<section id="processes"><h2>${F.processes.title}</h2><p class="lead">${domainRefs(esc(F.processes.text))}</p>${artLegend()}
<div class="domains">
${F.processes.domains.map((d) => `<div class="domain" id="${idOf(d.name)}">${coil(d.processes.length)}<header><p><b>${d.name}</b> <span>${esc(d.text)}</span></p></header><div class="set${setKind(d.processes.length)}">\n${d.processes.map((p) => processHtml(p, d.processes.length === 1)).join("\n")}</div></div>`).join("\n")}
</div></section>
<section id="forms"><h2>${F.childForms.title}</h2><p class="lead">${esc(F.childForms.text)}</p>
<div class="forms">${F.childForms.forms.map((f) => `<article class="form" id="${idOf(f.name)}">${processArt(f.name)}<h3>${f.name}</h3><p>${refs(esc(f.text), f.name)}</p></article>`).join("\n")}</div></section>
<section id="rule" class="hard band"><h2>${F.rules.title}</h2>${F.rules.rules.map((r) => `<div class="hard-rule"><p class="rule">${markRule(r.rule)}</p><p class="lead">${esc(r.text)}</p></div>`).join("\n")}${ring("slab")}</section>
<section id="chains" class="chains"><header><h2>${F.chains.title}</h2><p class="lead">${esc(F.chains.text)}</p></header>
<div class="chain-list">
${F.chains.chains.map((c) => `<details class="agent" id="chain-${idOf(c.name)}"><summary><h3>${esc(c.name)}</h3></summary>${chain(c, 0)}</details>`).join("\n")}
</div>
<figure id="own" class="closing">${blankChain()}<figcaption>For your own creations</figcaption></figure>
</section>
${layer2()}
</main>
<footer class="band"><nav aria-label="Sections"><a href="#top">Top</a>${navLinks(SECTIONS)}</nav><div class="links"><a href="${REPO}">GitHub</a><a href="${F.areas[0].link.url}">${F.areas[0].link.name}</a></div></footer>
<script type="module">
const LEADS = ${JSON.stringify(LEADS)};
${read("site/page.js")}</script>
</body>
</html>
`;
}
function setupPage() {
  const { inputs, repo, playbook, chains, examples, measure } = S;
  const r = (t) => refs(esc(t), "", "./");
  const dteLink = (t) => r(t).replace(F.areas[0].link.name, `<a href="${F.areas[0].link.url}">${F.areas[0].link.name}</a>`);
  const repoNote = (item) => (item ? `<p class="guide">${r(item.text).replace(esc(item.name), `<a href="${REPO}/blob/develop/${item.file}">${esc(item.name)}</a>`)}</p>` : "");
  const sheet = (title, profile, fields) => `<article class="sheet"><h3>${esc(title)}</h3>${profile ? `<p class="profile">${esc(profile)}</p>` : ""}<dl>${fields.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${r(v)}</dd></div>`).join("")}</dl></article>`;
  return `${docHead(`${F.title}: ${S.title}`, S.text, `${SITE}setup.html`)}
<body id="top">
${ringDefs()}
${bar(SETUP_SECTIONS, "./", " sub")}
<header class="subtop"><h1>${esc(S.title)}</h1><p class="lead">${r(S.text)}</p><p class="back"><a href="./">&larr; Back to the Toroid framework</a></p><div class="run" aria-hidden="true">${ring("lead", "source")}</div></header>
<main>
<section id="inputs" class="guide-step"><h2>${esc(inputs.title)}</h2><p class="lead">${r(inputs.text)}</p><div class="set six">\n${inputs.items.map((x) => factoryCard(x, factoryNoArt, "./", "h3")).join("\n")}</div></section>
<section id="repo" class="guide-step"><h2>${esc(repo.title)}</h2><p class="lead">${r(repo.text)}</p><div class="set six">\n${repo.items.map((x) => `<article class="process"><h3>${esc(x.name)}</h3><p>${dteLink(x.text)}</p></article>`).join("\n")}</div></section>
<section id="playbook" class="guide-step"><h2>${esc(playbook.title)}</h2><p class="lead">${r(playbook.text)}</p><div class="sheet checklist"><dl>${playbook.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${r(v)}</dd></div>`).join("")}</dl></div>${repoNote(playbook.template)}</section>
<section id="chains" class="guide-step"><h2>${esc(chains.title)}</h2><p class="lead">${standard({ text: chains.text, link: L2.implementing.link }, "./")}</p><div class="set">\n${chains.items.map((x) => factoryCard(x, factoryNoArt, "./", "h3")).join("\n")}</div>${repoNote(chains.validator)}${agents()}</section>
<section id="examples" class="guide-step"><h2>${esc(examples.title)}</h2><p class="lead">${r(examples.text)}</p><div class="set two">\n${examples.items.map((ex) => sheet(ex.name, ex.profile, ex.fields)).join("\n")}</div></section>
<section id="measure" class="guide-step"><h2>${esc(measure.title)}</h2><p class="lead">${r(measure.text)}</p><ul class="measure-list">${measure.items.map((x) => `<li>${r(x)}</li>`).join("")}</ul><div class="prompt-block">${promptBox(measure.prompt.code, "h3", esc(measure.prompt.title)).replace("</div><pre", `</div><p>${r(measure.prompt.text)}</p><pre`)}</div></section>
</main>
<footer class="band"><nav aria-label="Sections"><a href="./">Framework</a><a href="#top">Top</a>${navLinks(SETUP_SECTIONS.slice(1))}</nav><div class="links"><a href="${REPO}">GitHub</a><a href="${F.areas[0].link.url}">${F.areas[0].link.name}</a></div></footer>
<script type="module">
const LEADS = ${JSON.stringify(LEADS)};
${read("site/page.js")}</script>
</body>
</html>
`;
}

export const outputs = () => ({ "README.md": readme(), "layer-2.md": layer2Md(), "setup.md": setupMd(), "toroid.svg": icon() + "\n", "wordmark.svg": wordmark({ alone: true }) + "\n", "index.html": page(), "setup.html": setupPage(), ...PIECES });
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [name, text] of Object.entries(outputs())) writeFileSync(new URL(name, import.meta.url), text);
