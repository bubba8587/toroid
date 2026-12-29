import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AGAIN, AGENTS, F, L2, MORE, NEEDS, domainOf, outputs, prompt } from "../build.mjs";
import { ROOMS, doings } from "../site/floor.mjs";

const areas = F.areas.map((a) => a.name);
const chains = [...F.chains.chains, ...(L2.chains?.chains ?? [])];
const processes = F.processes.domains.flatMap((d) => d.processes.map((p) => p.name));

test("the text's counts match the lists", () => {
  assert.match(F.intro, new RegExp(`\\b${areas.length} areas\\b`));
  assert.ok(F.about.includes(`${areas.length} areas and ${processes.length} distinct processes`));
  assert.equal(processes.length, 11);
  assert.match(F.processes.text, /^Eleven processes, in four domains/);
  assert.equal(F.processes.domains.length, 4);
  for (const d of F.processes.domains) assert.ok(F.processes.text.includes(d.name));
});
test("names are unique", () => {
  const all = [...processes, ...F.childForms.forms.map((f) => f.name)];
  assert.equal(new Set(all).size, all.length);
  assert.equal(new Set(areas).size, areas.length);
});
test("every child form names its parent process", () => {
  for (const f of F.childForms.forms) {
    assert.ok(processes.includes(f.parent), f.name);
    assert.ok(f.text.includes(f.parent), f.name);
  }
});
test("every chain step uses defined processes and areas", () => {
  for (const c of [...chains, ...AGENTS]) for (const [p, a] of c.steps) {
    for (const name of p.split(", ")) assert.ok(domainOf[name], `${c.name}: ${name}`);
    for (const name of a.split(", ")) assert.ok(areas.includes(name.replace(/ \(.*\)$/, "")), `${c.name}: ${name}`);
  }
});
test("every Decide comes after a Search, every Prove after an Observe and a Search", () => {
  const all = F.processes.domains.flatMap((d) => d.processes);
  const parent = Object.fromEntries(F.childForms.forms.map((f) => [f.name, f.parent]));
  for (const [p, { bound }] of Object.entries(NEEDS)) assert.ok(all.find((x) => x.name === p).bounds.includes(bound), `${p}: ${bound}`);
  for (const c of [...chains, ...AGENTS]) c.steps.forEach(([p], i) => {
    const before = c.steps.slice(0, i).filter(([, , cfg]) => !/\bends the chain\b/i.test(cfg)).flatMap(([names]) => names.split(", ").map((n) => parent[n] ?? n));
    for (const name of p.split(", ").map((n) => parent[n] ?? n)) {
      for (const need of NEEDS[name]?.after ?? []) assert.ok(before.includes(need), `${c.name}, step ${i + 1}`);
    }
  });
});
test("every Prove, a Review included, covers only areas already Observed or Searched", () => {
  const parent = Object.fromEntries(F.childForms.forms.map((f) => [f.name, f.parent]));
  for (const c of [...chains, ...AGENTS]) {
    const learned = new Set();
    c.steps.forEach(([p, a, cfg], i) => {
      const names = p.split(", ").map((n) => parent[n] ?? n), over = a.split(", ").map((n) => n.replace(/ \(.*\)$/, ""));
      if (names.includes("Prove")) for (const area of over) assert.ok(learned.has(area), `${c.name}, step ${i + 1}: ${area}`);
      if (!/\bends the chain\b/i.test(cfg) && (names.includes("Observe") || names.includes("Search"))) over.forEach((area) => learned.add(area));
    });
  }
});
test("nothing is Proven after a step changed it, until it is Observed again", () => {
  const prove = F.processes.domains.flatMap((d) => d.processes).find((p) => p.name === "Prove");
  assert.ok(prove.bounds.includes(AGAIN));
  const parent = Object.fromEntries(F.childForms.forms.map((f) => [f.name, f.parent]));
  for (const c of [...chains, ...AGENTS]) {
    const stale = new Set();
    c.steps.forEach(([p, a, cfg], i) => {
      const names = p.split(", ").map((n) => parent[n] ?? n), over = a.split(", ").map((n) => n.replace(/ \(.*\)$/, ""));
      if (names.includes("Prove")) for (const area of over) assert.ok(!stale.has(area), `${c.name}, step ${i + 1}: ${area} changed since it was Observed`);
      if (/\bends the chain\b/i.test(cfg)) return;
      if (names.some((n) => ["Balance", "Refine"].includes(domainOf[n]))) over.forEach((area) => stale.add(area));
      if (names.includes("Observe")) over.forEach((area) => stale.delete(area));
    });
  }
});
test("internal links resolve and areas and domains are cross-linked", () => {
  const html = outputs()["index.html"];
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target), `broken anchor #${target}`);
  for (const id of ["decisions", "specs", "functional-code", "tests", "dependencies", "docs", "queue", "learn", "choose", "balance", "refine"]) {
    assert.ok(html.includes(`href="#${id}"`), `missing link to #${id}`);
  }
});
test("factory resource counts match and names are unique", () => {
  const { resources, differences, implementing, outcomes } = L2;
  assert.equal(resources.items.length, 6);
  assert.match(resources.text, /^Six scarce resources\b/);
  const names = resources.items.map((x) => x.name);
  assert.equal(new Set([...names, ...areas, ...Object.keys(domainOf)]).size, names.length + areas.length + Object.keys(domainOf).length);
  for (const part of [differences, implementing, outcomes]) assert.ok(part.items.length > 0, part.title);
});
test("the pages have one h1, and no heading skips a level", () => {
  for (const name of ["index.html", "setup.html"]) {
    const levels = [...outputs()[name].matchAll(/<h(\d)[ >]/g)].map((m) => +m[1]);
    assert.equal(levels.filter((l) => l === 1).length, 1, name);
    levels.forEach((l, i) => assert.ok(l >= 1 && l <= 6 && (!i || l <= levels[i - 1] + 1), `${name} heading ${i + 1}: h${levels[i - 1]} to h${l}`));
  }
});
test("setup.html internal and cross-page anchors resolve", () => {
  const indexIds = new Set([...outputs()["index.html"].matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const setupHtml = outputs()["setup.html"];
  const setupIds = new Set([...setupHtml.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, target] of setupHtml.matchAll(/href="#([^"]+)"/g)) assert.ok(setupIds.has(target), `setup.html broken anchor #${target}`);
  for (const [, target] of setupHtml.matchAll(/href="\.\/#([^"]+)"/g)) assert.ok(indexIds.has(target), `setup.html broken cross-page anchor ./#${target}`);
});
test("sources that turned out to be about something else stay out", () => {
  // 77582 is an identity management standard; the Wikipedia page argues for checking during production, not off-line.
  for (const name of ["layer-2-evidence.md", "layer-2.json", "setup.json"]) {
    assert.doesNotMatch(readFileSync(new URL(`../${name}`, import.meta.url), "utf8"), /iso\.org\/standard\/77582|Inspection_in_manufacturing/, name);
  }
});
test("each agent in the setup guide is one of its four operations, and its prompt stands alone", () => {
  const kinds = new Set(AGENTS.map((c) => c.kind));
  assert.deepEqual([...kinds].sort(), JSON.parse(readFileSync(new URL("../setup.json", import.meta.url), "utf8")).chains.items.map((x) => x.name).sort());
  for (const c of AGENTS) for (const [p] of c.steps) for (const name of p.split(", ")) assert.ok(prompt(c).includes(`\n- ${name}: `), `${c.name}: ${name}`);
  // A Search is no use without its ranking, nor a rule without what it means.
  const search = F.processes.domains.flatMap((d) => d.processes).find((p) => p.name === "Search");
  for (const c of AGENTS) {
    for (const rank of search.bounds.find((b) => b.ranks).ranks) assert.ok(prompt(c).includes(rank), `${c.name}: ${rank}`);
    for (const r of F.rules.rules) assert.ok(prompt(c).includes(r.text), `${c.name}: ${r.rule}`);
  }
});
test("the factory floor has every area and agent once, with each agent over something it changes", () => {
  assert.deepEqual(ROOMS.flatMap((r) => r.areas).sort(), [...areas].sort());
  const placed = ROOMS.flatMap((r) => r.agents);
  assert.deepEqual(placed.map(([name]) => name).sort(), AGENTS.map((c) => c.name).sort());
  for (const [name, , home] of placed) {
    const changed = doings(AGENTS.find((c) => c.name === name), domainOf).filter((s) => s.kind === "change").flatMap((s) => s.areas);
    for (const a of home) assert.ok(changed.includes(a), `${name}: ${a}`);
  }
});
test("every area has a longer look, and the Playbook's covers what its template does", () => {
  assert.deepEqual(Object.keys(MORE.areas), areas);
  const template = readFileSync(new URL("../PLAYBOOK.example.md", import.meta.url), "utf8");
  assert.deepEqual(MORE.areas.Playbook.sections.map(([name]) => name), [...template.matchAll(/^## \d+\. (.+)$/gm)].map((m) => m[1]));
});
test("the numbers quoted for operations methods follow from their formulas", () => {
  const quote = (name, ...parts) => { const { example } = L2.methods.items.find((x) => x.name === name); for (const p of parts) assert.ok(example.includes(p), `${name}: ${p}`); };
  const fact = (n) => (n ? n * fact(n - 1) : 1), near = (x) => +x.toFixed(2);
  // The average wait in line, in jobs, for c servers sharing one line, each busy a share rho of the time (Erlang C).
  const wait = (rho, c = 1) => { const a = rho * c, last = a ** c / fact(c) / (1 - rho), sum = Array.from({ length: c }, (_, k) => a ** k / fact(k)).reduce((x, y) => x + y); return near(last / (sum + last) / (c * (1 - rho))); };
  quote("Cap work in progress", `10 open and each takes ${10 / 5} days`, `40 open, each takes ${40 / 5}`);
  assert.equal(wait(0.5), 1);
  quote("Leave slack where people decide", `80% it’s ${wait(0.8)} reviews`, `90% it’s ${wait(0.9)}`);
  quote("Rank by urgency per hour", `${8 + (8 + 1)} hours of waiting with the feature first`, `${1 + (1 + 8)} with the fix first`);
  assert.equal(Math.sqrt(1 / 4), 1 / 2); // the best batch grows with the square root of setup cost
  quote("Cut setup, then batch size", "to a quarter", "half the size");
  quote("Share one line", `from ${wait(0.8)} jobs to ${wait(0.8, 4)}`);
});
test("the built files are current (node build.mjs)", () => {
  for (const [name, text] of Object.entries(outputs())) assert.equal(readFileSync(new URL(`../${name}`, import.meta.url), "utf8"), text, name);
});
