# Layer 2: production

*Draft 7, 2026-12-28. Agent-made and unratified. `framework.json` and the site are unchanged. Built from [production.json](production.json) by `node tools/layer-2.mjs`. What’s been checked: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 is the logic: the areas, the processes and the rules for chaining them. Everyone gets the same one.

Layer 2 turns that logic into *your* factory. You say what you want and what you have. Proven operations patterns settle the rest. Out come your Playbook and your chains, set up on purpose instead of ad hoc.

> **What you want and have + Layer 1’s logic + proven patterns → your Playbook and chains**

It runs: `node tools/derive.mjs examples/solo.json`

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
| **What you want** | Goals | The order these matter to you: reliability (done right), responsiveness (done fast), agility (copes with change), cost, assets (what you pay for gets used) |
|  | Obligations | Laws, contracts and standards. For each: does it need independent approval, a record of each change, and for how long? Does it cover data only some equipment may hold? |
|  | Demand | For each kind of work: how it arrives, whether the items are alike, whether it can wait, any dates you’ve promised, and what in it can’t be undone |
| **What you have** | People | Who, for how many hours a week, and which areas each is accountable for |
|  | Authority | Who Ratifies |
|  | Equipment | Each computer: local or rented, hours a week, when it sits idle, and whether it may hold protected data |
|  | Agreements | For tokens, computers and services: flat with a limit, paid by use, or a committed minimum |
|  | Material | The repositories, whether there’s a record of past work, and any file nearly every job changes |

A solo developer can fill this in on one page. A company already has most of it, in its org chart, contracts and budget. The two files in [examples](examples) show the form.

## 2. Derive the settings

**Each setting takes the first row that’s true.** Where it says *all that apply*, it takes every one. The rows are always in this order:

1. Obligations, promised dates included
2. What can’t be undone
3. Your goals, in your order
4. What you have and what arrives
5. The default

So a goal can never override an obligation, and two patterns can never both win.

### Playbook

Set once, and shared by every chain.

| Setting | When | It’s set to | Pattern |
|---|---|---|---|
| **Area owners** | There’s only one of you | *you* is accountable for every area | [RACI](https://en.wikipedia.org/wiki/Responsibility_assignment_matrix) |
|  | By default | One accountable person for each area: *you* | [RACI](https://en.wikipedia.org/wiki/Responsibility_assignment_matrix) |
| **Who Decides** (all that apply) | Something in it can’t be undone | The area’s owner Decides what can’t be undone: *those things* | [Delegation of authority](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) |
|  | By default | Agents Decide what can be undone, inside one area. *Whoever you named* Ratifies | [Delegation of authority](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) |
| **Cells** (all that apply) | Nearly every job changes one file | Take *that file* out of the way: Split it, or make it once at merge | [Monument](https://www.lean.org/lexicon-terms/monument/) |
|  | There’s a record of past work | Group files by which ones past work changed together | [Production flow analysis](https://www.brainkart.com/article/Production-Flow-Analysis_6419/) |
|  | By default | Each group is a cell with its own queue. With no record yet, start with one for each repository | [Cellular manufacturing](https://en.wikipedia.org/wiki/Cellular_manufacturing) |
| **Spending** (all that apply) | You’ve committed to a minimum | Steady work fills *what you committed to* first. Only peaks go elsewhere | [Base load and peak load](https://world-kinect.com/news-insights/energy/planning-peak-load-how-organizations-manage-energy-procurement) |
|  | You pay a flat rate with a limit | Use *it* evenly, and keep low-priority work ready to fill the gaps | [Level strategy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/aggregate-planning) |
|  | You pay by use | Spend on *it* follows the work | [Chase strategy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/aggregate-planning) |
|  | By default | The owner sets a limit on each, and Decides anything over it | [Delegation of authority](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) |
| **Retention** | An obligation needs a record of each change | Keep the record of each change for *as long as it says* | [Retention schedule](https://en.wikipedia.org/wiki/Retention_schedule) |
|  | By default | Keep what version control keeps | [Retention schedule](https://en.wikipedia.org/wiki/Retention_schedule) |

### Route sheet

One for each chain: how the work moves.

| Setting | When | It’s set to | Pattern |
|---|---|---|---|
| **Cell** | By default | One run to a cell at a time. It holds that cell’s files until its work is merged | [Cellular manufacturing](https://en.wikipedia.org/wiki/Cellular_manufacturing) |
| **Release** | Cost or assets is your first goal, and the items are alike | Start when a full lot is waiting | [Reorder point](https://en.wikipedia.org/wiki/Reorder_point) |
|  | By default | Start when an item arrives | [Make-to-order](https://www.wikipedia.org/wiki/Order_fulfilment) |
| **Lot size** | Cost or assets is your first goal, and the items are alike | As many items as balance setup against the cost of carrying more, and no more than one run finishes well | [Economic production quantity](https://en.wikipedia.org/wiki/Economic_production_quantity) |
|  | By default | One item | [One-piece flow](https://en.wikipedia.org/wiki/Continuous-flow_manufacturing) |
| **Kit** | The work touches protected data | The item, its rulings and the cell’s files, with protected data left out | [Kitting](https://www.ease.io/blog/kitting-in-manufacturing/) |
|  | By default | The item, the rulings that govern it and the files of its cell | [Kitting](https://www.ease.io/blog/kitting-in-manufacturing/) |
| **Work center** | The work touches protected data | *cleared equipment*, and nowhere else | [Finite-capacity scheduling](https://www.ifm.eng.cam.ac.uk/research/dstools/finite-capacity-scheduling/) |
|  | A computer sits idle at known times, and the work can wait | *that computer, then*, unattended | [Lights-out production](https://en.wikipedia.org/wiki/Lights_out_(manufacturing)) |
|  | You’ve committed to a minimum | *what you committed to* first, then whatever is paid by use | [Base load and peak load](https://world-kinect.com/news-insights/energy/planning-peak-load-how-organizations-manage-energy-procurement) |
|  | By default | *your equipment*, with one queue for every chain that uses it | [Finite-capacity scheduling](https://www.ifm.eng.cam.ac.uk/research/dstools/finite-capacity-scheduling/) |
| **Queue order** | The work has due dates you’ve agreed to | The earliest due first | [Earliest due date](https://en.wikipedia.org/wiki/Earliest_due_date) |
|  | Responsiveness is your first goal | The quickest first | [Shortest processing time](https://en.wikipedia.org/wiki/Shortest_job_next) |
|  | By default | The oldest first | [First come, first served](https://en.wikipedia.org/wiki/FIFO_(computing_and_electronics)) |
| **Staffing** (all that apply) | An obligation needs independent approval | Someone who didn’t ask for or make the change approves it | [Segregation of duties](https://wikipedia.com/wiki/Separation_of_duties) |
|  | Something in it can’t be undone | *owner* Decides: *those things* | [Delegation of authority](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) |
|  | By default | Agents do the rest, and any step layer 1 gives a person stays theirs | [Delegation of authority](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) |

### Control plan

One for each chain: how the work is checked.

| Setting | When | It’s set to | Pattern |
|---|---|---|---|
| **Self-check** | By default | Whatever the run can check in seconds, before it hands over | [Self-check](https://www.championx.com/resource-library/improving-quality-successive-checks/) |
| **Inspector** | An obligation needs independent approval | A chain that whoever made the change doesn’t control | [Segregation of duties](https://wikipedia.com/wiki/Separation_of_duties) |
|  | There’s only one of you | A separate agent, and *owner* spot-checks its work | [Compensating controls](https://cfo.ufl.edu/procedures-training-resources/internal-controls/compensating-controls/) |
|  | By default | A separate chain, with another accountable owner where there is one | [Segregation of duties](https://wikipedia.com/wiki/Separation_of_duties) |
| **When** | An obligation needs independent approval | Before merge | [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) |
|  | Reliability is your first goal | Before merge | [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) |
|  | By default | After merge, while the next job runs | [Off-line inspection](https://roboflow.com/blog/inline-vs-offline-inspection) |
| **How closely** | An obligation needs independent approval | Every change, fully | [100% inspection](https://en.wikipedia.org/wiki/Acceptance_sampling) |
|  | It arrives steadily, and the items are alike | Start at normal. Tighten after repeated failures, and ease off only after a long run of passes. A new model, chain or Playbook goes back to normal | [Switching rules](https://www.iso.org/standard/2859-1) |
|  | By default | Every change. The items are too unlike to sample | [100% inspection](https://en.wikipedia.org/wiki/Acceptance_sampling) |
| **Hold points** (all that apply) | The work touches protected data | Before anything touches protected data | [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) |
|  | Something in it can’t be undone | Before *those things* | [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) |
|  | By default | Before other work is stacked on something uninspected | [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) |
| **Reaction plan** (all that apply) | Something in it can’t be undone | If it’s already out, *owner* Decides what to do | [Reaction plan](https://aiag.org/quality/quality-core-tools/control-plan) |
|  | By default | Stop that cell, tell *owner*, and put the fix first in its queue. Revert if the fix can’t be quick | [Andon](https://mag.toyota.co.uk/jidoka-toyota-production-system/) |
| **Records** | An obligation needs a record of each change | Who made, inspected and approved each change, kept for *as long as it says* | [Traceability](https://www.siemens.com/en-us/technology/lot-traceability/) |
|  | By default | Provenance as layer 1 has it, by file | [Traceability](https://www.siemens.com/en-us/technology/lot-traceability/) |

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

|  | A solo developer | A 40-person company |
|---|---|---|
| **Kit** | The item, the rulings that govern it and the files of its cell. *By default* | The item, its rulings and the cell’s files, with protected data left out. *The work touches protected data* |
| **Work center** | The laptop, with one queue for every chain that uses it. *By default* | The reserved servers, and nowhere else. *The work touches protected data* |
| **Queue order** | The quickest first. *Responsiveness is your first goal* | The earliest due first. *The work has due dates you’ve agreed to* |
| **Staffing** | Sam Decides: a release. *Something in it can’t be undone*<br>Agents do the rest, and any step layer 1 gives a person stays theirs. *By default* | Someone who didn’t ask for or make the change approves it. *An obligation needs independent approval*<br>Engineering lead Decides: a release and a change to live data. *Something in it can’t be undone*<br>Agents do the rest, and any step layer 1 gives a person stays theirs. *By default* |
| **Inspector** | A separate agent, and Sam spot-checks its work. *There’s only one of you* | A chain that whoever made the change doesn’t control. *An obligation needs independent approval* |
| **When** | After merge, while the next job runs. *By default* | Before merge. *An obligation needs independent approval* |
| **How closely** | Every change. The items are too unlike to sample. *By default* | Every change, fully. *An obligation needs independent approval* |
| **Hold points** | Before a release. *Something in it can’t be undone*<br>Before other work is stacked on something uninspected. *By default* | Before anything touches protected data. *The work touches protected data*<br>Before a release and a change to live data. *Something in it can’t be undone*<br>Before other work is stacked on something uninspected. *By default* |
| **Reaction plan** | If it’s already out, Sam Decides what to do. *Something in it can’t be undone*<br>Stop that cell, tell Sam, and put the fix first in its queue. Revert if the fix can’t be quick. *By default* | If it’s already out, Engineering lead Decides what to do. *Something in it can’t be undone*<br>Stop that cell, tell Engineering lead, and put the fix first in its queue. Revert if the fix can’t be quick. *By default* |
| **Records** | Provenance as layer 1 has it, by file. *By default* | Who made, inspected and approved each change, kept for 7 years. *An obligation needs a record of each change* |

| Does it fit? | A solo developer | A 40-person company |
|---|---|---|
| **People** | Needs 2 hours a week, has 10 | Needs 36 hours a week, has 60 |
| **Computers** | Needs 6 hours a week, has 100 | Needs 55 hours a week, has 2500 |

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
