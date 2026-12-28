# Toroid: Setup guide

*Draft: agent-made, unratified. Back to [Toroid](README.md) · [The factory](layer-2.md).*

Turning Toroid into a working factory takes judgment about your organization, hardware, and budgets—not a static calculator. Walk through these steps yourself, or hand this guide and your repository to an agent to interview you and draft your Playbook.

## 1. Inventory your business inputs

Record what you actually have, owe, and care about before configuring any chain. These six inputs drive every Playbook decision that follows.

| Input | What to record | Example |
|---|---|---|
| People & authority | Who owns each of the 13 areas, who may approve spending, who may Ratify Decisions and Specs, and where Segregation of Duties applies—or independent agent Review plus periodic spot-checks as a compensating control for a solo operator. | Founder owns Decisions and releases; senior engineers own Functional code and Tests |
| Computers | Every local workstation, dedicated test device, staging environment, CI runner, and cloud or GPU host—including which ones are shared and when they sit idle. | Two developer laptops, one shared iOS test phone, two CI runners, one staging database |
| Money & spend agreements | Owned hardware, flat-rate subscriptions, reserved cloud commitments, metered API accounts, rate limits, and hard monthly spend caps. | Flat-rate Pro plan for daily work; metered frontier API capped at $1,500/month |
| Obligations | Regulatory standards, customer contracts, data-residency boundaries, and audit records you must retain. | SOC 2 change control, GDPR data residency, 1-year approval logs |
| Work & cadence | What enters your Queue, how often it arrives, how much it varies, and any external SLAs or release schedules. | Daily customer bug reports, biweekly product releases, 4-hour P1 SLA |
| Business priorities | Your ranking across the five SCOR performance dimensions: reliability, responsiveness, agility, cost, and asset efficiency. | Reliability first, delivery speed second, token spend third |

## 2. Map your repository

Before running multiple agents concurrently, inspect 30 to 90 days of non-merge commit history—skipping generated or lock files and bulk formatting or rename commits touching more than 20 files—so file ownership reflects real day-to-day changes.

- **Find and remove monuments.** Flag files touched in more than ~15% of commits or across three or more otherwise unrelated areas—such as lockfiles, barrel indexes, generated schemas, or compiled bundles. Split them or generate them at merge so unrelated runs stop queuing behind one file.
- **Draw file cells.** Cluster directories or files by co-change frequency—for example, grouping paths that change together in at least 30% of their commits, aiming for 3 to 8 cells with low cross-cell overlap (cellular manufacturing). Give each cell its own Queue lane with one mutating run at a time, and set a fixed lock order for multi-cell work.
- **Separate intent from function.** Establish where Decisions, Specs, UX/User Flow, and Playbook live versus Functional code and Tests. Consider Decision Tree Engineering (DTE) for hierarchical decisions, and keep each Revise scoped to one side at a time.

## 3. Draft your Playbook

Capture your shared operating rules in one place before turning on automated chains. If an agent drafts the Playbook, mark it unratified agent-made until a human Ratifies it.

- **Provenance & ratification:** Satisfy both hard rules: set provenance granularity (default: whole-file), define how every process handles provenance, and specify who may Ratify, how ratification is recorded, and what ratification locks to agents.
- **Area owners & decision scope:** Assign an owner to each of the 13 areas. State which reversible, bounded Decides an agent may make and which must escalate to a human Queue item.
- **Cells & least privilege:** Record cell file boundaries, multi-cell lock rules, and least-privilege access—each run gets only the paths, secrets, computers, and network access its processes need.
- **Computers, models & budgets:** Put shared hardware on one finite-capacity schedule, saturate owned computers and flat-rate plans (base load) before metered APIs (peak load), route unattended work to overnight lights-out windows, and assign model tiers to match process difficulty.
- **Quality gates & fault response:** Place inline hold points on irreversible releases, live data, and compliance gates. Run slower Tests and Reviews off-line. Weight verification depth by failure impact (FMEA), tighten or pause chains on repeated failures (ISO 2859-1 switching rules), and define what halts and who gets notified on faults (Andon).

## 4. Cover all four operations

Following ISA-88, logical chains stay portable across teams and hardware; your Playbook supplies the local bindings. Following ISA-95 Part 3, build chains across all four operational categories so maintenance and quality keep pace with feature work.

- **Production.** Chains that change intent or implementation (such as Fix agent and Intent agent). Scope each Revise to one side, cite the governing decision, and add out-of-scope issues to the Queue instead of widening the run.
- **Quality.** Dedicated off-line Tests, independent Review (a separate agent and fresh context from whoever made the change), and Audit chains running often enough to stay close behind Production. Prove tests and reusable components once, then reuse them.
- **Maintenance.** Chains for Dependencies upgrades, Builds and releases, Tools/scripts, and poka-yoke hardening—turning repeat prompt corrections into static types, linters, permissions, or hooks. Ideal for overnight lights-out runs.
- **Inventory.** Chains for Queue Triage, Docs cleanup, and preparation—kitting the work item, governing Decisions/Specs, and relevant files before a run starts, and trimming startup tools (SMED) so context stays lean. Pull-trigger preparation via Kanban to keep a small buffer ready.

### What do these agents look like?

<details><summary>Production: <b>Fix agent, using Decision Tree Engineering (DTE)</b></summary>

DTE keeps decisions in rings, with A at the core. Each ring answers to the ones above it.

**Trigger:** bug in the Queue. **Scope:** function side only. **Ring:** C

| Process | Areas | Config |
|---|---|---|
| Search | Queue, Decisions, Specs | Only the governing decision, its parents and its spec |
| Observe | Functional code, Tests | Reproduce the bug |
| Prove | Functional code, Specs | Must say which side is wrong |
| Add | Queue (DTE inbox) | If the intent is wrong or missing. Ends the chain |
| Decide | Functional code | How to fix it, within the governing decision |
| Add | Tests | The check that would have caught it |
| Fix | Functional code | Cites the decision it serves |
| Review | Tests, Specs | Checks against the governing ring and its parent |
| Revise | Queue | Close the item |

```text
Run this process chain in order.

Fix agent, using Decision Tree Engineering (DTE)
DTE keeps decisions in rings, with A at the core. Each ring answers to the ones above it.
Trigger: bug in the Queue
Scope: function side only
Ring: C

1. Search (Queue, Decisions, Specs): Only the governing decision, its parents and its spec
2. Observe (Functional code, Tests): Reproduce the bug
3. Prove (Functional code, Specs): Must say which side is wrong
4. Add (Queue (DTE inbox)): If the intent is wrong or missing. Ends the chain
5. Decide (Functional code): How to fix it, within the governing decision
6. Add (Tests): The check that would have caught it
7. Fix (Functional code): Cites the decision it serves
8. Review (Tests, Specs): Checks against the governing ring and its parent
9. Revise (Queue): Close the item

Processes
- Observe: Establishes what is true.
- Search: Establishes what should be true.
- Prove: Establishes whether what is true matches what should be true, and why.
- Decide: Establishes what should be true from now on.
- Add: Creates new artifacts.
- Revise: Alters an artifact’s content, form or location.
- Review: a Prove by someone other than whoever did the work
- Fix: a Revise with the intent locked

Artifacts carry provenance labels, and every process must define how it handles provenance.
Your Playbook must define your ratification rules.
```

</details>

<details><summary>Production: <b>Intent agent, using DTE</b></summary>

**Trigger:** DTE inbox item. **Scope:** intent side only. **Ring:** C

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Specs | Its parents, plus everything the change would affect |
| Decide | Decisions | Ring C or deeper |
| Add, Revise | Queue | Anything above Ring C, or human-ratified, needs a human. Ends the chain |
| Add, Revise, Replace | Decisions, Specs | Records who decided |
| Add | Queue | The function work this creates |
| Revise | Queue | Close the DTE inbox item |

```text
Run this process chain in order.

Intent agent, using DTE
Trigger: DTE inbox item
Scope: intent side only
Ring: C

1. Search (Decisions, Specs): Its parents, plus everything the change would affect
2. Decide (Decisions): Ring C or deeper
3. Add, Revise (Queue): Anything above Ring C, or human-ratified, needs a human. Ends the chain
4. Add, Revise, Replace (Decisions, Specs): Records who decided
5. Add (Queue): The function work this creates
6. Revise (Queue): Close the DTE inbox item

Processes
- Search: Establishes what should be true.
- Decide: Establishes what should be true from now on.
- Add: Creates new artifacts.
- Replace: Swaps an artifact for a different one.
- Revise: Alters an artifact’s content, form or location.

Artifacts carry provenance labels, and every process must define how it handles provenance.
Your Playbook must define your ratification rules.
```

</details>

<details><summary>Quality: <b>Tests agent</b></summary>

**Trigger:** something is red. **Scope:** the tests and what they say, never the code they judge

| Process | Areas | Config |
|---|---|---|
| Observe | Tests | What is red, since when, which commits |
| Search | Decisions, Specs, Queue | What each failing test holds the code to |
| Observe | Tests, Functional code | Each failing test run alone, then the commit that broke it |
| Prove | Tests, Functional code, Specs | Which side is wrong: the code or the test |
| Add | Queue | The code is wrong: an item with the commit, the test and how to see it. Ends the chain for that item |
| Decide | Tests | Agent: how a test that is wrong should read |
| Add, Revise, Prune | Tests | The checks asked for; the tests Proven wrong |
| Review | Tests, Specs | No test holds the code to less than it did |

```text
Run this process chain in order.

Tests agent
Trigger: something is red
Scope: the tests and what they say, never the code they judge

1. Observe (Tests): What is red, since when, which commits
2. Search (Decisions, Specs, Queue): What each failing test holds the code to
3. Observe (Tests, Functional code): Each failing test run alone, then the commit that broke it
4. Prove (Tests, Functional code, Specs): Which side is wrong: the code or the test
5. Add (Queue): The code is wrong: an item with the commit, the test and how to see it. Ends the chain for that item
6. Decide (Tests): Agent: how a test that is wrong should read
7. Add, Revise, Prune (Tests): The checks asked for; the tests Proven wrong
8. Review (Tests, Specs): No test holds the code to less than it did

Processes
- Observe: Establishes what is true.
- Search: Establishes what should be true.
- Prove: Establishes whether what is true matches what should be true, and why.
- Decide: Establishes what should be true from now on.
- Add: Creates new artifacts.
- Prune: Removes unneeded artifacts.
- Revise: Alters an artifact’s content, form or location.
- Review: a Prove by someone other than whoever did the work

Artifacts carry provenance labels, and every process must define how it handles provenance.
Your Playbook must define your ratification rules.
```

</details>

<details><summary>Maintenance: <b>Dependencies agent</b></summary>

**Trigger:** schedule

| Process | Areas | Config |
|---|---|---|
| Observe | Dependencies, Functional code, Tests |  |
| Search | Decisions, Specs, Queue |  |
| Ponder, Predict | Dependencies | Compare alternatives, predict what breaks |
| Decide | Dependencies | Agent: minor versions, unused packages |
| Add, Revise | Queue | Anything needing a human Decide. Ends the chain for that item |
| Add, Prune, Deduplicate, Replace | Dependencies | Only what the agent Decided |
| Fix | Functional code | Limited to what the change broke |
| Review | Tests, Specs |  |

**Upgrade branch**

- **Observe:** a newer version exists
- **Search:** Decisions, Specs for any pin or rule on this dependency
- **Ponder:** its release notes, for anything that affects the project
- **Upgrade:** on a trial copy
- **Observe:** Proven tests still pass
- **Nothing new and all pass:** keep it, end of chain
- **Anything else:** back to the full chain, at Decide

```text
Run this process chain in order.

Dependencies agent
Trigger: schedule

1. Observe (Dependencies, Functional code, Tests)
2. Search (Decisions, Specs, Queue)
3. Ponder, Predict (Dependencies): Compare alternatives, predict what breaks
4. Decide (Dependencies): Agent: minor versions, unused packages
5. Add, Revise (Queue): Anything needing a human Decide. Ends the chain for that item
6. Add, Prune, Deduplicate, Replace (Dependencies): Only what the agent Decided
7. Fix (Functional code): Limited to what the change broke
8. Review (Tests, Specs)

Upgrade branch
- Observe: a newer version exists
- Search: Decisions, Specs for any pin or rule on this dependency
- Ponder: its release notes, for anything that affects the project
- Upgrade: on a trial copy
- Observe: Proven tests still pass
- Nothing new and all pass: keep it, end of chain
- Anything else: back to the full chain, at Decide

Processes
- Observe: Establishes what is true.
- Search: Establishes what should be true.
- Ponder: Establishes what could be true.
- Prove: Establishes whether what is true matches what should be true, and why.
- Decide: Establishes what should be true from now on.
- Add: Creates new artifacts.
- Prune: Removes unneeded artifacts.
- Deduplicate: Merges redundant artifacts.
- Replace: Swaps an artifact for a different one.
- Revise: Alters an artifact’s content, form or location.
- Predict: a Ponder whose output is testable predictions
- Review: a Prove by someone other than whoever did the work
- Upgrade: a Replace with a newer version of the same artifact
- Fix: a Revise with the intent locked

Artifacts carry provenance labels, and every process must define how it handles provenance.
Your Playbook must define your ratification rules.
```

</details>

<details><summary>Inventory: <b>Triage agent</b></summary>

**Trigger:** a sort is asked for. **Scope:** where each open item sits, never the work in it or whether it’s done

| Process | Areas | Config |
|---|---|---|
| Observe | Queue | Every item in the batch, read whole |
| Search | Playbook, Decisions, Specs | Whatever recorded intent answers an item. Report conflicts |
| Triage | Queue | One place for each part of an item |
| Split | Queue | An item whose parts got different places |
| Move | Queue | To its place, whole |
| Append | Queue | Existing words locked. The question, for an item that needs a human |
| Review | Queue, Playbook | Every item is accounted for |

```text
Run this process chain in order.

Triage agent
Trigger: a sort is asked for
Scope: where each open item sits, never the work in it or whether it’s done

1. Observe (Queue): Every item in the batch, read whole
2. Search (Playbook, Decisions, Specs): Whatever recorded intent answers an item. Report conflicts
3. Triage (Queue): One place for each part of an item
4. Split (Queue): An item whose parts got different places
5. Move (Queue): To its place, whole
6. Append (Queue): Existing words locked. The question, for an item that needs a human
7. Review (Queue, Playbook): Every item is accounted for

Processes
- Observe: Establishes what is true.
- Search: Establishes what should be true.
- Prove: Establishes whether what is true matches what should be true, and why.
- Decide: Establishes what should be true from now on.
- Split: Separates multipurpose artifacts into single-purpose artifacts.
- Revise: Alters an artifact’s content, form or location.
- Review: a Prove by someone other than whoever did the work
- Triage: a Decide limited to the Queue
- Append: a Revise with the existing content locked
- Move: a Revise where only the location changes

Artifacts carry provenance labels, and every process must define how it handles provenance.
Your Playbook must define your ratification rules.
```

</details>

<details><summary>Inventory: <b>Docs agent</b></summary>

**Trigger:** a range of commits. **Scope:** what the commits made untrue, and nothing else

| Process | Areas | Config |
|---|---|---|
| Observe | Functional code, UX/User Flow, Tests | What a user or another module would now see differently |
| Search | Decisions, Specs, Docs, Queue | Every place that describes what changed |
| Prove | Specs, Docs, Queue | Which statements are now false, or finished, with the code line that shows it |
| Add | Queue | What this chain can’t settle, as an item saying both sides. Ends the chain for that item |
| Decide | Specs, Docs, Queue | The smallest edit that makes each false statement true |
| Revise, Prune | Specs, Docs, Queue | Correct the statement; delete an item the code has finished |
| Review | Specs, Docs, Queue | Against the code |

```text
Run this process chain in order.

Docs agent
Trigger: a range of commits
Scope: what the commits made untrue, and nothing else

1. Observe (Functional code, UX/User Flow, Tests): What a user or another module would now see differently
2. Search (Decisions, Specs, Docs, Queue): Every place that describes what changed
3. Prove (Specs, Docs, Queue): Which statements are now false, or finished, with the code line that shows it
4. Add (Queue): What this chain can’t settle, as an item saying both sides. Ends the chain for that item
5. Decide (Specs, Docs, Queue): The smallest edit that makes each false statement true
6. Revise, Prune (Specs, Docs, Queue): Correct the statement; delete an item the code has finished
7. Review (Specs, Docs, Queue): Against the code

Processes
- Observe: Establishes what is true.
- Search: Establishes what should be true.
- Prove: Establishes whether what is true matches what should be true, and why.
- Decide: Establishes what should be true from now on.
- Add: Creates new artifacts.
- Prune: Removes unneeded artifacts.
- Revise: Alters an artifact’s content, form or location.
- Review: a Prove by someone other than whoever did the work

Artifacts carry provenance labels, and every process must define how it handles provenance.
Your Playbook must define your ratification rules.
```

</details>

## 5. Same base chain, two factories

Here is how the same base Fix agent chain adapts to two different businesses through the Playbook—keeping its core sequence while adding any approval or compliance stops each organization requires.

### Solo developer

*1 laptop · flat-rate subscription · no compliance audits · speed and low spend first*

- **Cells & monuments:** 3 module cells; package lockfile regenerated at merge
- **Authority & ratification:** Agent Decides fixes within Specs; human approves releases and Ratifies agent-drafted Decisions and Specs
- **Computers & budget:** Local laptop + flat-rate plan for daytime fixes; overnight lights-out runs for Dependencies and Docs; $0 metered API spend
- **Quality & controls:** Clean-context agent Review plus weekly human spot-checks (compensating control); fast unit tests inline, full suite off-line every 30 minutes; hold point on release

### 12-person audited B2B company

*4 engineers, 1 CTO · SOC 2 Type II · 2 CI runners, 1 staging DB · flat-rate fast model + $1,500/mo metered frontier cap · reliability first*

- **Cells & monuments:** 5 service cells; shared OpenAPI schema split per service; fixed lock order for cross-service bugs
- **Authority & ratification:** Engineers own areas; CTO approves security and schema changes and Ratifies agent-drafted Decisions and Specs; Segregation of Duties enforced by repo permissions (an agent may Add new tests, but cannot Review its own change or weaken, skip, or delete existing Tests or CI checks)
- **Computers & budget:** Shared CI runners and staging DB on one finite-capacity schedule; flat-rate fast model runs Observe, Search, and kitting; metered frontier model runs Prove and Fix up to the monthly cap
- **Quality & controls:** Mandatory inline hold points on auth, billing, and migrations (FMEA); off-line full suite and independent Review on low-risk cells; ISO 2859-1 switching tightens review after 2 failures in 5 runs and pauses auto-merge on continued failures; run ID, model version, and intent logged for SOC 2 traceability

## 6. Measure and improve

Record four lightweight facts in your run logs on every execution—then review them on a regular cadence: find the constraint where work waits or fails most, change one Playbook setting at a time, log a testable prediction in the Queue, and verify after enough runs to tell (reverting if it didn’t help or made something else worse). Audit checks turn recurring log patterns into findings and actionable Queue items.

- Timestamps per run and per process step (queued, started, waiting, completed)
- Files touched and any merge conflicts or cell-lock waits
- Computer used, model tier, and token or compute spend
- Defect escapes, rework runs, and hold-point rejections

### Run this with an agent

Hand this starter prompt to an agent inside your repository to bootstrap your first Playbook:

```text
Read Toroid’s framework and setup guide from https://bubba8587.github.io/toroid/ and https://bubba8587.github.io/toroid/setup.html (or framework.json, layer-2.json, and setup.json in https://github.com/bubba8587/toroid), then set up this repository:
1. Inspect the last 60 days of non-merge git log—excluding generated/lock files and bulk commits touching >20 files—to flag monuments (files in >15% of commits or 3+ unrelated areas) and cluster candidate file cells (paths co-changing in >=30% of their commits, aiming for 3–8 cells).
2. Interview me for the six Step 1 inputs: people & authority, computers, spend agreements, obligations, work cadence, and business priorities. Do not guess missing inputs.
3. Draft PLAYBOOK.md—marked unratified agent-made until a human Ratifies it—defining provenance granularity, how every process handles provenance, ratification rules, area owners for all 13 areas, file cells, computer/model schedules, hold points, off-line inspection, initial chains across Production, Quality, Maintenance, and Inventory, and a run-log + regular improvement loop (find the constraint, change one setting at a time, check the prediction, and revert if worse).
```
