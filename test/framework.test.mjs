import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { F, domainOf, outputs } from "../build.mjs";

const areas = F.areas.map((a) => a.name);
const processes = F.processes.domains.flatMap((d) => d.processes.map((p) => p.name));

test("the text's counts match the lists", () => {
  assert.match(F.intro, new RegExp(`\\b${areas.length} areas\\b`));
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
  for (const c of F.chains.chains) for (const [p, a] of c.steps) {
    for (const name of p.split(", ")) assert.ok(domainOf[name], `${c.name}: ${name}`);
    for (const name of a.split(", ")) assert.ok(areas.includes(name.replace(/ \(.*\)$/, "")), `${c.name}: ${name}`);
  }
});
test("every Decide comes after a Search", () => {
  for (const c of F.chains.chains) {
    const names = c.steps.map((s) => s[0]);
    if (names.includes("Decide")) assert.ok(names.indexOf("Search") >= 0 && names.indexOf("Search") < names.indexOf("Decide"), c.name);
  }
});
test("every Prove comes after an Observe and a Search", () => {
  for (const c of F.chains.chains) c.steps.forEach(([p], i) => {
    if (p !== "Prove") return;
    const before = c.steps.slice(0, i).map((s) => s[0]);
    assert.ok(before.includes("Observe") && before.includes("Search"), c.name);
  });
});
test("the built files are current (node build.mjs)", () => {
  for (const [name, text] of Object.entries(outputs())) assert.equal(readFileSync(new URL(`../${name}`, import.meta.url), "utf8"), text, name);
});
