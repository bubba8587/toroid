import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { F, domainOf, outputs } from "../build.mjs";
import { unmet } from "../site/rules.mjs";
import { mapPaths } from "../site/map.mjs";
import { turnsFor } from "../site/ring.mjs";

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
test("every example chain keeps its processes' bounds", () => {
  for (const c of F.chains.chains) {
    const steps = c.steps.map((s) => s[0].split(", "));
    steps.forEach((_, i) => assert.deepEqual(unmet(F, steps, i), [], `${c.name}, step ${i + 1}`));
  }
});
test("a broken bound is named in the framework's words, child forms included", () => {
  assert.deepEqual(unmet(F, [["Decide"]], 0), [["Decide", "Comes after a Search."]]);
  assert.deepEqual(unmet(F, [["Search"], ["Ratify"]], 1), []);
  assert.deepEqual(unmet(F, [["Search"], ["Review"]], 1), [["Review", "Needs both an Observe and a Search."]]);
  assert.deepEqual(unmet(F, [["Search", "Decide"]], 0), [["Decide", "Comes after a Search."]]);
});
test("files land in the area that owns them", () => {
  const want = {
    "src/styles/theme.css": "Pure Visuals", "src/components/Button.tsx": "UX/User Flow", "src/engine/run.rs": "Functional code", "scripts/gen.py": "Tools/scripts",
    "package-lock.json": "Dependencies", "src/run.test.ts": "Tests", "CLAUDE.md": "Playbook", "docs/history.md": "Docs", "tree/decisions/A/A1.md": "Decisions",
    "specs/save-format.md": "Specs", "docs/backlog.md": "Queue", ".github/workflows/test.yml": "Builds and releases", "SECURITY.md": "Audit",
  };
  for (const [path, area] of Object.entries(want)) assert.deepEqual(mapPaths(F, [path]).areas[areas.indexOf(area)], [path], path);
  assert.deepEqual(Object.values(want).sort(), [...areas].sort());
});
test("a project's own toroid.json comes first, and skipped folders stay out", () => {
  const m = mapPaths(F, ["notes/why.md", "node_modules/x/index.js", "data.xyz"], { Decisions: ["notes/**"], Nope: ["**"] });
  assert.deepEqual(m.areas[areas.indexOf("Decisions")], ["notes/why.md"]);
  assert.deepEqual(m.rest, ["data.xyz"]);
});
test("an empty area is bare core", () => {
  assert.equal(turnsFor(0), 0); assert.equal(turnsFor(1), 1); assert.ok(turnsFor(1e6) <= 10);
});
test("the built files are current (node build.mjs)", () => {
  for (const [name, text] of Object.entries(outputs())) assert.equal(readFileSync(new URL(`../${name}`, import.meta.url), "utf8"), text, name);
});
