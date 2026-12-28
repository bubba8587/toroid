import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CONDITIONS, P, constraint, derive } from "../tools/derive.mjs";
import { document } from "../tools/layer-2.mjs";

const example = (name) => JSON.parse(readFileSync(new URL(`../examples/${name}.json`, import.meta.url), "utf8"));
const fields = P.sheets.flatMap((s) => s.fields);
const rules = fields.flatMap((f) => f.rules);
const rank = (r) => P.ranks.findIndex((x) => x.id === P.conditions[r.when].rank);

test("every setting always gets an answer, and one that takes one gets one", () => {
  for (const f of fields) {
    assert.equal(f.rules.at(-1).when, "always", `${f.name} has no default`);
    assert.equal(f.rules.filter((r) => r.when === "always").length, 1, f.name);
  }
  for (const name of ["solo", "company"]) {
    const r = derive(example(name));
    for (const s of [r.playbook, ...r.chains.flatMap((c) => c.sheets)]) for (const x of s.fields) {
      const take = fields.find((f) => f.name === x.name).take;
      assert.ok(take === "one" ? x.settings.length === 1 : x.settings.length > 0, `${name}, ${x.name}`);
      for (const v of x.settings) assert.doesNotMatch(v.setting, /[{}]|undefined/);
    }
  }
});
test("rules run from obligations to the default, so a goal never beats an obligation", () => {
  for (const f of fields) f.rules.forEach((r, i) => i && assert.ok(rank(f.rules[i - 1]) <= rank(r), `${f.name}: ${r.when}`));
});
test("every condition is asked, every pattern used and sourced, and every input matters", () => {
  assert.deepEqual(Object.keys(CONDITIONS).sort(), Object.keys(P.conditions).sort());
  for (const c of Object.keys(P.conditions)) assert.ok(rules.some((r) => r.when === c), `no rule asks "${c}"`);
  for (const r of rules) assert.match(P.patterns[r.pattern] ?? "", /^https:/, r.pattern);
  for (const p of Object.keys(P.patterns)) assert.ok(rules.some((r) => r.pattern === p), `${p} is never used`);
  const used = new Set(Object.values(P.conditions).flatMap((c) => c.uses));
  // Authority is named in the settings themselves: who Ratifies.
  for (const { id } of P.inputs) assert.ok(used.has(id) || id === "authority", `nothing uses ${id}`);
});
test("changing one input changes the settings that name it", () => {
  const f = example("solo"), before = derive(f);
  const when = (r) => r.chains[0].sheets[1].fields.find((x) => x.name === "When").settings[0].setting;
  assert.equal(when(before), "After merge, while the next job runs");
  assert.equal(when(derive({ ...f, goals: ["reliability", "cost"] })), "Before merge");
  assert.equal(when(derive({ ...f, obligations: [{ name: "an audit", independent: true }] })), "Before merge");
});
test("a factory that leaves an input out is told which", () => {
  const { agreements: _, ...f } = example("solo");
  assert.throws(() => derive(f), /agreements/);
});
test("the constraint is the resource nearest its limit", () => {
  assert.equal(constraint([{ resource: "A", needs: 5, has: 10 }, { resource: "B", needs: 9, has: 10 }]).resource, "B");
});
test("layer-2.md is current (node tools/layer-2.mjs)", () => {
  assert.equal(readFileSync(new URL("../layer-2.md", import.meta.url), "utf8"), document());
});
