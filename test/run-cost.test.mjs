import test from "node:test";
import assert from "node:assert/strict";
import { runCost, WEIGHT } from "../tools/run-cost.mjs";

const at = (s) => new Date(Date.UTC(2026, 0, 1, 0, 0, s)).toISOString();
const turn = (id, s, usage, ...content) => JSON.stringify({ type: "assistant", timestamp: at(s), message: { id, usage, content } });
const result = (id, s) => JSON.stringify({ type: "user", timestamp: at(s), message: { content: [{ type: "tool_result", tool_use_id: id, content: "ok" }] } });
const bash = (id, command) => ({ type: "tool_use", id, name: "Bash", input: { command } });
const say = (text) => ({ type: "text", text });
const log = [
  turn("a", 0, { input_tokens: 100, output_tokens: 10 }, say("[Observe]"), bash("1", "cat x")),
  result("1", 5),
  // One turn comes as several lines, each with the turn's usage so far: it is counted once.
  turn("b", 6, { cache_read_input_tokens: 100, output_tokens: 1 }, say("[Fix]\nChanging it.")),
  turn("b", 7, { cache_read_input_tokens: 100, output_tokens: 20 }, bash("2", "npm test")),
  result("2", 67),
].join("\n");

test("each turn is charged once, to the last process marked", () => {
  const r = runCost(log);
  assert.equal(r.turns, 2);
  assert.equal(r.setup, 100);
  assert.equal(r.byProcess.Observe.cost, 100 * WEIGHT.fresh + 10 * WEIGHT.written);
  assert.equal(r.byProcess.Fix.cost, 100 * WEIGHT.reread + 20 * WEIGHT.written);
  assert.equal(r.cost, r.byProcess.Observe.cost + r.byProcess.Fix.cost);
});
test("matching commands are charged their turn and their wait", () => {
  const { matched, waited } = runCost(log, { match: /npm test/ });
  assert.deepEqual([matched.turns, matched.waited, waited], [1, 60, 65]);
});
test("a word that is no process of Toroid's is no mark", () => {
  assert.deepEqual(Object.keys(runCost(turn("a", 0, { output_tokens: 1 }, say("[Test]\n"))).byProcess), ["Unmarked"]);
});
test("the causes add up to the cost, with setup carried through every turn", () => {
  const { byCause, cost } = runCost(log);
  assert.equal(byCause.setup, 100 * WEIGHT.fresh + 100 * WEIGHT.reread);
  assert.equal(byCause.writing, 30 * WEIGHT.written);
  assert.ok(Math.abs(byCause.setup + byCause.material + byCause.writing - cost) < 1e-9);
});
