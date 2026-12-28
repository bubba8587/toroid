# Layer 2: production

*Draft 2, 2026-12-28. Agent-made and unratified. Nothing in `framework.json` or on the site has changed.*

Layer 1 is logic: areas, processes and provenance. It holds even if nothing is scarce. Layer 2 is what happens when that logic is put into production with limited resources. Every term in bold is an established one from manufacturing or operations.

**Where a rule belongs:** true with nothing scarce, layer 1. True wherever something is scarce, layer 2. Different with your people, tools or budget, your Playbook.

## Layer 1 in shop terms

| Toroid | Shop floor |
|---|---|
| Process chain | **Routing**: the ordered operations a job goes through |
| Playbook | **Standard work** |
| Provenance labels | **Lot traceability** |
| Human-ratified | A **released drawing**: locked, and changed only by an **engineering change order** |
| Observe | **Inspection** |
| Search | Pulling the current drawing from **document control** |
| Ponder, Predict | **Failure mode and effects analysis (FMEA)** |
| Prove | **Conformance inspection**, the part against the drawing |
| Decide | **Disposition** |
| Revise | **Rework** |
| Prune | **Scrap** |

## The six scarce resources

| Resource | In production terms | How it runs short |
|---|---|---|
| **Files** | A machine in a **job shop** | It takes one operation at a time |
| **Context** | **Work in process** on the bench | It has a **holding cost**: an agent pays again, every turn, for everything it has read |
| **Attention** | **Skilled labor** | Its **capacity** is fixed in the short run, so work queues for it |
| **Machines** | **Work centers**: the actual computers | **Finite capacity**: a build or test run occupies one |
| **Time** | **Lead time** | Most of it is usually **queue time**, not work |
| **Money** | **Operating budget** | Tokens, paid dependencies, hired reviewers and designers |

**Agents aren’t on the list.** Labor is what most factories run short of. Here it can be added in seconds, and its limit is tokens, a **variable cost** that comes out of money.

**What money can buy:** tokens, more machines, and attention, by **subcontracting** a reviewer or designer. It can’t buy a second turn on the same file. It buys time only on the **critical path**.

## Plant layout

- **Production flow analysis.** Groups machines and parts by the routes past jobs really took, not by how the parts look. *Here:* group files by which ones past work changed together, not by topic.
- **Cellular manufacturing.** Each group becomes a cell that can finish its own family of parts. *Here:* each group of files gets its own queue and one worker at a time, so cells run side by side.
- **Feeder lines and final assembly.** Subassemblies are made in parallel and joined at the end. *Here:* agents deliver source. Anything generated from everyone’s work is built once, at merge.
- **Monument.** Equipment so big that all work has to come and wait for it. *Here:* a file nearly every job has to change. Break it up, or take it out of the route.

**Learn is nondestructive inspection.** It changes nothing, so any number of runs can Learn from the same files at once. Only Balance and Refine have to wait for a turn.

## Lot sizing

- **Economic production quantity.** The batch size where setup cost and holding cost balance. *Here:* too few items, and loading the agent is most of the bill. Too many, and it pays to carry everything it has read.
- **SMED (single-minute exchange of die).** Move setup work outside the time the machine is stopped, and small batches become affordable. *Here:* prepare before the agent starts, and load only what its chain needs.
- **Kitting.** Gather a job’s parts before it reaches the station. *Here:* hand the agent the files and rulings its job needs, so it doesn’t spend context looking.
- **Go/no-go gauge.** Passes or fails a part without measuring it, so no skilled inspector is needed. *Here:* a script that says whether there’s anything for an agent to do.

## Scheduling

- **Theory of constraints, the five focusing steps.** Identify the constraint, exploit it, subordinate everything else to it, elevate it, repeat. *Here:* on a solo project the constraint is usually the human’s attention.
- **Drum-buffer-rope.** The constraint sets the pace, a small buffer keeps it from running dry, and new work is released only as fast as it can take it. *Here:* keep a few prepared questions ready for the human, not a hundred.
- **CONWIP (constant work in process).** A cap on the jobs in a line: one leaves before another enters. *Here:* cap open questions and unmerged runs.
- **Crashing.** Paying to shorten a job. It only helps on the critical path. *Here:* more agents on work nothing is waiting for saves no time.
- **Make or buy.** *Here:* build it, take a dependency, or pay a person.

## Quality control

- **Self-check, then successive check.** The worker checks the obvious, and the next station, which didn’t do the work, judges it. *Here:* the maker confirms it compiles and looks at it. Someone else Reviews it.
- **Poka-yoke.** A device that makes the mistake impossible. *Here:* a hook that refuses the edit, not a sentence that forbids it.
- **Jidoka and andon.** Stop at the defect and signal for help. *Here:* a break goes to the front of its cell’s queue before new work starts.
- **Nonconforming material.** Tag it, hold it, and let a **material review board** decide. *Here:* an item a Prove couldn’t settle is tagged and held, never passed.
- **Reinspection after rework.** *Here:* after a chain changes something, Observe it again before you Prove anything about it.
- **First-pass yield and rolled throughput yield.** The share of work that’s right the first time, and those shares multiplied across every step. *Here:* count the runs whose work had to be undone.

**A warning from Deming:** “cease dependence on inspection.” Leaving all testing to one late chain is final inspection, which finds defects after more work is stacked on them. Keep the self-check, and run the inspection often.

## Human in the loop

This is **staffing**, not a different routing. The steps stay the same, and what changes is which stations a human works. Each one is skilled labor with a queue in front of it, so staff it on purpose.

## Where the analogy breaks

- **Material copies for free.** Ten agents can work from the same original.
- **There’s no learning curve.** An agent forgets the job when it ends. Only the routing and the standard work improve.
- **Most scrap is recoverable.** Work can be reverted, so the costly defect is the one nobody notices.

## What this rests on

One project, one person, one day: [Solenoid](https://github.com/bubba8587/solenoid), 2026-12-28. The terms are established. Whether they carry over to agents is still a guess in most cases.

| Term | Result there |
|---|---|
| Production flow analysis | Of nearby pairs of commits over a month, 31% shared a file. Between cells drawn from that history, 13% did |
| Monument | One compiled file was in 22% of commits, and git can’t merge it |
| Economic production quantity | Checking 4 items cost about four times as much per item as checking 18, though the items differed too |
| SMED | An agent with only its chain’s tools started at 16,000 tokens. A general one started at 62,000 |
| Go/no-go gauge | A script cut 249 items to 50 worth checking, and kept all 3 known to be finished |

Self-check, poka-yoke and reinspection are in use there with no result to show yet. CONWIP, drum-buffer-rope, crashing, make or buy, and yield haven’t been tried.

## Sources

- **Layout:** [production flow analysis](https://www.brainkart.com/article/Production-Flow-Analysis_6419/), [monument](https://www.lean.org/lexicon-terms/monument/), [feeder line](https://www.wikipedia.org/wiki/Feeder_line_(manufacturing)), [job-shop scheduling](https://www.wikipedia.com/wiki/Job-shop_problem)
- **Lot sizing:** [economic production quantity](https://en.wikipedia.org/wiki/Economic_production_quantity), [SMED](https://leanproduction.com/smed), [kitting](https://www.ease.io/blog/kitting-in-manufacturing/), [go/no-go gauge](https://en.wikipedia.org/wiki/Go/no-go_gauge)
- **Scheduling:** [theory of constraints](https://leanproduction.com/theory-of-constraints), [drum-buffer-rope](https://www.bdc.ca/en/articles-tools/operations/operational-efficiency/production-planning-drum-buffer-rope), [CONWIP](https://en.wikipedia.org/wiki/CONWIP), [crashing](https://www.pmi.org/learning/library/critical-path-management-crashing-strategy-1957), [make or buy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/make-or-buy-decisions), [lead time](https://leanconstruction.org/blog/key-definitions-cycle-time-lead-time-takt-time/)
- **Quality:** [self-checks and successive checks](https://www.championx.com/resource-library/improving-quality-successive-checks/), [poka-yoke](https://mag.toyota.co.uk/poka-yoke/), [jidoka](https://mag.toyota.co.uk/jidoka-toyota-production-system/), [material review board](https://tulip.co/blog/material-review-board/), [reinspection after rework](https://www.law.cornell.edu/cfr/text/21/820.90), [first-pass yield](https://en.wikipedia.org/wiki/First-pass_yield), [rolled throughput yield](https://en.wikipedia.org/wiki/Rolled_throughput_yield), [Deming’s third point](https://curiouscat.com/management/deming/ceasedependanceonmassinspection)
- **Shop terms:** [lot traceability](https://www.siemens.com/en-us/technology/lot-traceability/), [engineering change order](https://www.autodesk.com/blogs/design-and-manufacturing/engineering-change-management-process/), [FMEA](https://www.ibm.com/think/topics/fmea)

Not looked up yet: standard work, routing, disposition, nondestructive inspection. They’re common terms, but they need a source before this is ratified.
