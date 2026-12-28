// Builds layer-2.md from production.json and the factories in examples/. Run: node tools/layer-2.mjs
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, derive } from "./derive.mjs";

const url = (p) => new URL(`../${p}`, import.meta.url);
const example = (name) => JSON.parse(readFileSync(url(`examples/${name}.json`), "utf8"));
const link = (name) => (P.patterns[name] ? `[${name}](${P.patterns[name]})` : name);
const blanks = (s) => s.replace(/\{(\w+)\}/g, (_, w) => `*${{ permanent: "those things", cleared: "cleared equipment", keep: "as long as it says", first: "your equipment", committed: "what you committed to", flat: "it", metered: "it", idle: "that computer, then", owners: "you", monuments: "that file", ratifier: "Whoever you named" }[w] ?? w}*`);
const row = (...cells) => `| ${cells.join(" | ")} |`;

const inputs = ["What you want", "What you have"].flatMap((g) => P.inputs.filter((i) => i.group === g).map((i, n) => row(n ? "" : `**${g}**`, i.name, i.write)));
const rules = (sheet) => [
  row("Setting", "When", "It’s set to", "Pattern"), "|---|---|---|---|",
  ...sheet.fields.flatMap((f) => f.rules.map((r, n) => row(n ? "" : `**${f.name}**${f.take === "all" && f.rules.length > 1 ? " (all that apply)" : ""}`, P.conditions[r.when].text, blanks(r.sets), link(r.pattern)))),
];
const factories = [derive(example("solo")), derive(example("company"))];
const cell = (settings) => settings.map((s) => `${s.setting}. *${s.because}*`).join("<br>");
const compared = [
  row("", ...factories.map((f) => f.name)), "|---|---|---|",
  ...factories[0].chains[0].sheets.flatMap((sheet, i) => sheet.fields.map((f, j) => [f.name, ...factories.map((x) => cell(x.chains[0].sheets[i].fields[j].settings))]))
    .filter(([, a, b]) => a !== b).map(([name, ...cells]) => row(`**${name}**`, ...cells)),
];

export const document = () => `# Layer 2: production

*Draft 7, 2026-12-28. Agent-made and unratified. \`framework.json\` and the site are unchanged. Built from [production.json](production.json) by \`node tools/layer-2.mjs\`. What’s been checked: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 is the logic: the areas, the processes and the rules for chaining them. Everyone gets the same one.

Layer 2 turns that logic into *your* factory. You say what you want and what you have. Proven operations patterns settle the rest. Out come your Playbook and your chains, set up on purpose instead of ad hoc.

> **What you want and have + Layer 1’s logic + proven patterns → your Playbook and chains**

It runs: \`node tools/derive.mjs examples/solo.json\`

## What it stands on

| Standard or framework | What it’s for | What Layer 2 takes |
|---|---|---|
| **ISA-95** (IEC 62264) | Exchanging information between a business and its plants | Four kinds of it: capability, definition, schedule and performance |
| **ISA-88** (IEC 61512) | Batch production | Keeping a recipe apart from the equipment that runs it |
| **SCOR** | Supply chain performance | Five ways to say what you want |
| **COSO** | Internal control | Authority and segregation of duties |
| **ISO 9001** | Quality management | Traceability and records |
| **ISO 2859-1** | Inspection by sampling | When to inspect more closely, and when to ease off |
| **AIAG control plan** | Automotive quality | The control plan and its reaction plan |
| **ISO 22468, ISO 13053** | Value streams, Six Sigma | How to measure a factory and improve it |

Borrowing from a standard isn’t conforming to it. Nothing here certifies anyone.

## From logic to a running agent

ISA-88 moves a recipe through four levels, so one recipe can run in many plants. A chain does the same.

| ISA-88 | Here | What it knows |
|---|---|---|
| **General recipe** | A chain in Layer 1’s terms | Processes, areas and order. Nothing about you |
| **Site recipe** | That chain under your Playbook | Your people, authority and obligations |
| **Master recipe** | That chain with a route sheet and a control plan | Your kinds of equipment, your agreements and limits |
| **Control recipe** | One run | This bug, this commit, today |

Layer 2 may move a step into a chain of its own. It never drops one.

## 1. Say what you want and have

| | | Write down |
|---|---|---|
${inputs.join("\n")}

A solo developer can fill this in on one page. A company already has most of it, in its org chart, contracts and budget. The two files in [examples](examples) show the form.

## 2. Derive the settings

**Each setting takes the first row that’s true.** Where it says *all that apply*, it takes every one. The rows are always in this order:

${P.ranks.map((r, i) => `${i + 1}. ${r.text}`).join("\n")}

So a goal can never override an obligation, and two patterns can never both win.

${P.sheets.map((s) => [`### ${s.name}`, "", s.text, "", ...rules(s)].join("\n")).join("\n\n")}

**Why testing sits off-line by default.** Agents work at the speed of thought, tests at the speed of a computer, and review at the speed of a person. Tie them together and everything runs at the slowest pace. In software a defect is patched, not scrapped, so finding it a little later usually costs about the same. The hold points cover the cases where it doesn’t.

## 3. Check that it fits

A schedule is only real if there’s capacity for it. **Rough-cut capacity planning** checks the few resources most likely to run out:

1. For each chain, estimate what one run takes of a person and of a computer. Guess the first time, then measure.
2. Multiply by the runs in a week.
3. Compare with the hours you have.

| Layer 1’s processes | Mostly take |
|---|---|
| **Learn** | Tokens, plus a computer if something runs, and a person if a person does it. They change nothing, so they never wait for a file |
| **Choose** | A person, if a human Decides, and everything after it waits |
| **Balance, Refine** | A turn on each file they change. Split makes more files to work on. Deduplicate makes fewer |

Agents themselves rarely run out. They’re labor you can add in seconds for the price of their tokens.

**If it doesn’t fit,** try these in order: need less of the resource, move the work to idle hours, add capacity by renting or **subcontracting**, or plan for less.

## 4. Improve it

Improvement is a chain too. It follows Six Sigma’s **DMAIC**.

| Phase | Processes | Do |
|---|---|---|
| **Define** | Observe, Search, Decide | Pick the goal that’s being missed |
| **Measure** | Observe | Draw the **value stream**: each step, how long it takes, and how long work waits before it |
| **Analyze** | Search, Prove | Find the **constraint**, the step everything else waits on |
| **Improve** | Ponder, Decide, Revise, Observe, Prove | Change one input or one setting. Revert it if it didn’t help |
| **Control** | Revise, Observe | Update the sheets, and keep watching |

Then start again. By the **theory of constraints**, easing one constraint only moves it.

| Goal | Watch |
|---|---|
| Reliability | **First-pass yield:** the share of work that needed no repair |
| Responsiveness | **Lead time,** split into working and waiting |
| Agility | How long it takes to switch to something urgent |
| Cost | Spend for each finished item |
| Assets | How much of what you pay for goes unused |

- **When an input changes, derive again.** A new hire, a new contract or a new kind of machine changes the factory.
- **When a measured result disagrees with a rule, the result wins.** Record the exception and why. Exceptions that keep turning up mean the rule is wrong.

## One chain, two factories

Layer 1’s *Fix agent*, derived for each file in [examples](examples). These are the settings that came out different, each with its reason in italics.

${compared.join("\n")}

| Does it fit? | ${factories.map((f) => f.name).join(" | ")} |
|---|---|---|
${factories[0].load.map((l, i) => row(`**${l.resource}**`, ...factories.map((f) => `Needs ${Math.round(f.load[i].needs)} hours a week, has ${f.load[i].has}`))).join("\n")}

## Where the analogy breaks

- **Material copies for free.** Any number of runs can Learn from one original.
- **There’s almost no scrap.** Deming’s “cease dependence on inspection” assumes a defect wastes the part.
- **Runs don’t learn from practice.** Only the Playbook and the chains get better.
- **Holding material costs the worker.** The more a run has read, the more each later step costs it.

## Not covered yet

- An urgent job that interrupts (**expediting**), and a limit or outage in the middle of a run.
- Which model does which step.
- Checking each token agreement’s limit against the load, as people and computers are.
- Lots of more than one item in either example, since neither puts cost first.
`;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) writeFileSync(url("layer-2.md"), document());
