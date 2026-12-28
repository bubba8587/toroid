// What one agent run cost, and where it went, read from its Claude Code transcript.
//
//   node tools/run-cost.mjs <transcript.jsonl>... [--items <n>] [--match <regex>]
//
// By cause: setup is what was loaded before any work, read once and carried through every turn; material is what the run
// read after that, and carried; writing is what it wrote.
// By process: an agent that writes the step it is starting on a line of its own, "[Observe]", has every turn from there
// charged to that step. Without marks the run is one total. --match charges the turns whose commands match a pattern, such
// as "vitest|cargo test", which is an upper bound: a turn that also did other work is counted whole.
// Waiting adds up every tool call, so calls made side by side can come to more than the run took.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Cost beside one fresh token read: stored for re-reading, re-read, and written. Set them to your own prices. */
export const WEIGHT = { fresh: 1.25, reread: 0.1, written: 5 };
const F = JSON.parse(readFileSync(new URL("../framework.json", import.meta.url), "utf8"));
const NAMES = [...F.processes.domains.flatMap((d) => d.processes), ...F.childForms.forms].map((p) => p.name);
const MARK = new RegExp(`^\\s*\\[(${NAMES.join("|")})\\]\\s*$`, "gm");

export function runCost(text, { match } = {}) {
  const turns = new Map(), calls = new Map();
  let first, last;
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const d = JSON.parse(line), content = Array.isArray(d.message?.content) ? d.message.content : [];
    if (d.type !== "assistant" && d.type !== "user") continue;
    first ??= d.timestamp; last = d.timestamp;
    if (d.type === "assistant") {
      const turn = turns.get(d.message.id) ?? { text: "", commands: [] };
      turn.usage = d.message.usage ?? turn.usage ?? {};
      for (const c of content) {
        if (c.type === "text") turn.text += `\n${c.text}`;
        if (c.type === "tool_use") { calls.set(c.id, { at: d.timestamp, command: c.input?.command ?? "" }); turn.commands.push(c.id); }
      }
      turns.set(d.message.id, turn);
    } else for (const c of content) if (c.type === "tool_result" && calls.has(c.tool_use_id)) calls.get(c.tool_use_id).done = d.timestamp;
  }
  const seconds = (a, b) => (a && b ? (new Date(b) - new Date(a)) / 1000 : 0);
  const out = { turns: turns.size, minutes: seconds(first, last) / 60, cost: 0, setup: 0, fresh: 0, reread: 0, written: 0, waited: 0, byProcess: {}, matched: { turns: 0, cost: 0, waited: 0 } };
  let process = "Unmarked";
  for (const { usage: u, text: said, commands } of turns.values()) {
    const fresh = (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0), reread = u.cache_read_input_tokens ?? 0, written = u.output_tokens ?? 0;
    const cost = fresh * WEIGHT.fresh + reread * WEIGHT.reread + written * WEIGHT.written;
    if (!out.cost) out.setup = fresh + reread;
    out.cost += cost; out.fresh += fresh; out.reread += reread; out.written += written;
    const marks = [...said.matchAll(MARK)];
    if (marks.length) process = marks.at(-1)[1];
    const p = (out.byProcess[process] ??= { turns: 0, cost: 0, waited: 0 });
    const waits = commands.map((id) => calls.get(id)).map((c) => ({ ...c, waited: seconds(c.at, c.done) }));
    const waited = waits.reduce((n, c) => n + c.waited, 0);
    p.turns++; p.cost += cost; p.waited += waited; out.waited += waited;
    const hits = match ? waits.filter((c) => match.test(c.command)) : [];
    if (hits.length) { out.matched.turns++; out.matched.cost += cost; out.matched.waited += hits.reduce((n, c) => n + c.waited, 0); }
  }
  const setup = out.setup * (WEIGHT.fresh + WEIGHT.reread * Math.max(0, out.turns - 1)), writing = out.written * WEIGHT.written;
  out.byCause = { setup, material: out.cost - setup - writing, writing };
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), take = (flag) => { const i = args.indexOf(flag); return i < 0 ? undefined : args.splice(i, 2)[1]; };
  const items = Number(take("--items") ?? 0), pattern = take("--match");
  if (!args.length) { console.error("run-cost.mjs <transcript.jsonl>... [--items <n>] [--match <regex>]"); process.exit(1); }
  const k = (n) => `${Math.round(n / 1000)}k`, pct = (a, b) => `${b ? Math.round((100 * a) / b) : 0}%`, min = (s) => `${(s / 60).toFixed(1)} min`;
  for (const file of args) {
    const r = runCost(readFileSync(file, "utf8"), { match: pattern && new RegExp(pattern) });
    console.log(`${path.basename(file)}: ${k(r.cost)} weighted tokens${items ? `, ${k(r.cost / items)} an item` : ""}, ${r.turns} turns, ${r.minutes.toFixed(1)} min`);
    console.log(`  setup ${k(r.setup)}; read ${k(r.fresh)}, re-read ${k(r.reread)}, wrote ${k(r.written)}; waited ${min(r.waited)} on tools`);
    console.log(`  by cause: ${Object.entries(r.byCause).map(([name, cost]) => `${name} ${pct(cost, r.cost)}`).join(", ")}`);
    if (Object.keys(r.byProcess).length > 1) for (const [name, p] of Object.entries(r.byProcess)) console.log(`  ${name.padEnd(12)} ${k(p.cost).padStart(6)}  ${pct(p.cost, r.cost).padStart(4)}  ${p.turns} turns, waited ${min(p.waited)}`);
    if (pattern) console.log(`  matching /${pattern}/: at most ${k(r.matched.cost)} (${pct(r.matched.cost, r.cost)}) in ${r.matched.turns} turns, waited ${min(r.matched.waited)} (${pct(r.matched.waited, r.waited)} of all waiting)`);
  }
}
