import test from "node:test";
import assert from "node:assert/strict";
import { checkChain } from "../tools/check-chain.mjs";
import { AGENTS, F } from "../build.mjs";

test("all repo chains pass checkChain", () => {
  for (const c of [...F.chains.chains, ...AGENTS]) {
    assert.deepEqual(checkChain(c), [], c.name);
  }
});

test("flags unknown processes and areas", () => {
  const errs = checkChain({ name: "Bad names", steps: [["Invent", "Marketing", ""]] });
  assert.equal(errs.length, 2);
  assert.match(errs[0], /unknown process "Invent"/);
  assert.match(errs[1], /unknown area "Marketing"/);
});

test("flags Decide before Search, including child forms", () => {
  const errs = checkChain({ name: "Early decide", steps: [["Observe", "Queue", ""], ["Triage", "Queue", ""]] });
  assert.ok(errs.some((e) => /Decide must come after a Search/.test(e)));
});

test("flags Prove without Observe+Search or on unlearned areas", () => {
  const errs = checkChain({
    name: "Blind prove",
    steps: [
      ["Search", "Specs", ""],
      ["Review", "Functional code, Specs", ""],
    ],
  });
  assert.ok(errs.some((e) => /needs both an Observe and a Search/.test(e)));
  assert.ok(errs.some((e) => /covers "Functional code" before it was Observed or Searched/.test(e)));
});

test("flags Prove on an area changed since it was Observed", () => {
  const errs = checkChain({
    name: "Stale prove",
    steps: [
      ["Search", "Specs", ""],
      ["Observe", "Functional code", ""],
      ["Decide", "Functional code", ""],
      ["Fix", "Functional code", ""],
      ["Review", "Functional code, Specs", ""],
    ],
  });
  assert.ok(errs.some((e) => /"Functional code" changed since it was Observed/.test(e)));
});

test("early-exit steps ending the chain do not satisfy later prerequisites or taint later steps", () => {
  const errs = checkChain({
    name: "Branch exit",
    steps: [
      ["Search", "Specs, Queue", ""],
      ["Observe", "Functional code", ""],
      ["Add", "Queue", "Escalate. Ends the chain"],
      ["Prove", "Functional code, Specs, Queue", "Still clean"],
    ],
  });
  assert.deepEqual(errs, []);
});
