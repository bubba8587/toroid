import test from "node:test";
import assert from "node:assert/strict";
import { F, data, outputs, savedChain } from "../build.mjs";
import { broken, ending, markdown, pack, toggleEnding, unpack, withDefinitions } from "../site/chain.mjs";

const D = data(), readme = outputs()["README.md"];
const step = (processes, areas = [], config = "") => ({ processes, areas, config });

test("a chain survives its link", () => {
  for (const c of F.chains.chains) {
    const saved = savedChain(c), chain = unpack(D, saved);
    assert.deepEqual(pack(chain), saved, c.name);
    assert.equal(chain.steps.length, c.steps.length);
  }
});
test("no example breaks a bound", () => {
  for (const c of F.chains.chains) {
    const chain = unpack(D, savedChain(c));
    chain.steps.forEach((_, i) => assert.deepEqual(broken(D, chain.steps, i), [], `${c.name}, step ${i + 1}`));
  }
});
test("an example copies out as the README has it", () => {
  const md = markdown(unpack(D, savedChain(F.chains.chains[0])));
  for (const line of md.trim().split("\n")) assert.ok(readme.includes(line), line);
});
test("a Decide needs a Search, a Prove an Observe and a Search, and so do their child forms", () => {
  const said = (names) => broken(D, names.map((n) => step([n])), names.length - 1);
  assert.deepEqual(said(["Decide"]), ["Comes after a Search."]);
  assert.deepEqual(said(["Search", "Triage"]), []);
  assert.deepEqual(said(["Observe", "Review"]), ["Needs both an Observe and a Search."]);
  assert.deepEqual(said(["Search", "Observe", "Prove"]), []);
  assert.deepEqual(broken(D, [step(["Decide"])], 0, [step(["Search"])]), []); // on a branch, after the main chain
});
test("a link can hold anything", () => {
  const empty = { trigger: "", steps: [], branches: [] };
  for (const bad of [undefined, null, 3, "x", {}, [], [{}], [[], {}, 4], [1, [null, 2, [["Nope"]]], "x"]]) assert.deepEqual(unpack(D, bad), empty, JSON.stringify(bad));
  assert.deepEqual(unpack(D, ["t", [[["Add", "Add", "x"], ["Queue", "constructor"], 5]], [null, ["b", 1, [2, ["e"]]]]]), {
    trigger: "t", steps: [step(["Add"], ["Queue"])],
    branches: [{ name: "", steps: [], ends: [] }, { name: "b", steps: [], ends: [{ name: "", config: "" }, { name: "e", config: "" }] }],
  });
});
test("ending the chain goes on and off without touching the rest of the config", () => {
  for (const config of ["", "Human only", "50% off"]) {
    const s = step(["Add"], [], config);
    toggleEnding(s); assert.ok(ending(s)); toggleEnding(s); assert.equal(s.config, config);
  }
});
test("a copy with definitions has the text of what the chain uses, and only that", () => {
  const md = withDefinitions(D, { trigger: "", steps: [step(["Fix"], ["Tests"], "a|b\nc")], branches: [] });
  assert.ok(md.includes("### Revise\n") && md.includes("- **Fix:** a Revise with the intent locked") && md.includes("- **Tests:** What the product gets checked against") && md.includes(F.rule.rule));
  assert.ok(!md.includes("### Observe") && !md.includes("**Queue:**"));
  assert.ok(md.includes("| Fix | Tests | a\\|b c |"));
});
