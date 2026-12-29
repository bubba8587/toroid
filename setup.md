# Toroid: Setup guide

*Draft: agent-made, unratified. Back to [Toroid](README.md) · [The factory](layer-2.md).*

Setting up a Toroid factory takes judgment about your team, hardware and budgets, not a formula. Work through these steps yourself, or give this guide and your repository to an agent to interview you and draft your Playbook.

## 1. Inventory your business inputs

Record what you actually have, owe, and care about before configuring any chain. These six inputs drive every Playbook decision that follows.

| Input | What to record | Example |
|---|---|---|
| People & authority | Who owns each of the 13 areas, who approves spending, who may Ratify Decisions and Specs, and where Segregation of Duties applies. Solo operators can pair independent agent Review with periodic spot-checks. | Founder owns Decisions and releases; senior engineers own Functional code and Tests |
| Computers | Every laptop, test device, staging server, CI runner and cloud or GPU host, plus which ones are shared and when they sit idle. | Two developer laptops, one shared iOS test phone, two CI runners, one staging database |
| Money & spend agreements | Owned hardware, flat-rate subscriptions, reserved cloud commitments, metered API accounts, rate limits, and hard monthly spend caps. | Flat-rate Pro plan for daily work; metered frontier API capped at $1,500/month |
| Obligations | Regulatory standards, customer contracts, data-residency boundaries, and audit records you must retain. | SOC 2 change control, GDPR data residency, 1-year approval logs |
| Work & cadence | What enters your Queue, how often it arrives, how much it varies, and any external SLAs or release schedules. | Daily customer bug reports, biweekly product releases, 4-hour P1 SLA |
| Business priorities | Your ranking across the five SCOR performance dimensions: reliability, responsiveness, agility, cost, and asset efficiency. | Reliability first, delivery speed second, token spend third |

## 2. Map your repository

Before running agents in parallel, inspect 30 to 90 days of non-merge commit history (skipping bulk formatting or rename commits) so file ownership reflects real day-to-day changes.

- **Find and remove monuments.** Flag files that keep turning up across otherwise unrelated commits, such as lockfiles, barrel indexes, generated schemas, or compiled bundles. Split them or generate them at merge so unrelated runs stop queuing behind one file.
- **Draw file cells.** Set monuments aside, then group files that usually change together into cells. Give each cell its own Queue lane with one editing run at a time, and set a fixed lock order for multi-cell work.
- **Separate intent from function.** Establish where intent lives (Decisions, Specs, UX/User Flow, and Playbook) versus function (Functional code and Tests). Consider [Decision Tree Engineering (DTE)](https://github.com/bubba8587/decision-tree-engineering) for hierarchical decisions, and scope each Revise to one side at a time.

## 3. Draft your Playbook

Capture your shared operating rules in one place before turning on automated chains. If an agent drafts the Playbook, mark it agent-made and unratified until a human Ratifies it.

- **Provenance & ratification:** Cover both hard rules: set provenance granularity (whole-file by default), state how every process handles provenance, and define who may Ratify, how ratification is recorded and what it locks to agents.
- **Area owners & decision scope:** Name an owner for each of the 13 areas. State which bounded, reversible Decides an agent may make and which must go to the Queue for a human.
- **Cells & least privilege:** Record each cell’s files, the lock order for multi-cell work and least-privilege access: every run gets only the paths, secrets, computers and network access its processes need.
- **Computers, models & budgets:** Put shared hardware on one schedule. Fill owned computers and flat-rate plans before metered APIs, run unattended work overnight and match model tiers to process difficulty.
- **Quality gates & fault response:** Put inline hold points on irreversible releases, live data, and compliance gates, and run slower Tests and Reviews off-line. Scale checking depth to failure impact (FMEA), tighten or pause chains on repeated failures (ISO 2859-1 switching rules), and state what halts and who gets notified on faults (Andon).

Start from the 1-page [Playbook template](PLAYBOOK.example.md) and fill in your inputs.

## 4. Cover all four operations

Following [ISA-88](https://en.wikipedia.org/wiki/ISA-88), logical chains stay portable across teams and hardware while your Playbook supplies the local bindings. Following ISA-95 Part 3, cover all four operations so maintenance and quality keep pace with feature work.

- **Production.** Chains that change intent or code (such as the Feature, Fix and Intent agents). Scope each Revise to one side, cite the governing decision and send out-of-scope issues to the Queue instead of widening the run.
- **Quality.** Off-line Tests, independent Review (a fresh agent and context from whoever made the change) and Audit chains running often enough to stay close behind Production. Prove tests and reusable components once, then reuse them.
- **Maintenance.** Chains for Dependencies, Builds and releases, Tools/scripts and mistake-proofing: turning repeat prompt corrections into types, linters, permissions or hooks. Well suited to overnight runs.
- **Inventory.** Chains for Queue Triage, Docs cleanup and run preparation: pulling the work item, its governing Decisions and Specs, and the relevant files together before a run starts, and trimming startup tools so context stays small. Prepare items on demand to keep a small ready buffer.

Check your own chains against Layer 1’s bounds with [tools/check-chain.mjs](tools/check-chain.mjs) (every Decide after a Search, every Prove after an Observe and a Search that between them cover its areas, and re-Observe after any edit before Prove).

### What do these agents look like?

<details><summary>Production: <b>Feature agent</b></summary>

**Trigger:** feature item in the Queue. **Scope:** Functional code and Tests for one cell; never alters ratified intent

| Process | Areas | Config |
|---|---|---|
| Search | Queue, Decisions, Specs, UX/User Flow | Read the Queue item and every governing Decision, Spec and flow |
| Observe | Functional code, Tests | Inspect the target cell, existing interfaces and current test results |
| Add | Queue | If the Spec is missing, ambiguous or conflicts with a Decision, file it for a human Decide. Ends the chain |
| Decide | Functional code, Tests | Plan the smallest implementation and test set that satisfies the Spec |
| Add, Revise | Tests | Add acceptance and unit tests covering the new behavior |
| Add, Revise | Functional code | Implement the feature within the target cell, citing the governing Spec |
| Observe | Functional code, Tests | New and existing tests pass, and the build succeeds |
| Review | Functional code, Tests, Specs, UX/User Flow | Confirm the implementation matches the Spec and flows without out-of-scope edits |
| Revise | Queue | Mark the feature item ready for release or close it |

```text
Run this process chain in order.

Feature agent
Trigger: feature item in the Queue
Scope: Functional code and Tests for one cell; never alters ratified intent

1. Search (Queue, Decisions, Specs, UX/User Flow): Read the Queue item and every governing Decision, Spec and flow
2. Observe (Functional code, Tests): Inspect the target cell, existing interfaces and current test results
3. Add (Queue): If the Spec is missing, ambiguous or conflicts with a Decision, file it for a human Decide. Ends the chain
4. Decide (Functional code, Tests): Plan the smallest implementation and test set that satisfies the Spec
5. Add, Revise (Tests): Add acceptance and unit tests covering the new behavior
6. Add, Revise (Functional code): Implement the feature within the target cell, citing the governing Spec
7. Observe (Functional code, Tests): New and existing tests pass, and the build succeeds
8. Review (Functional code, Tests, Specs, UX/User Flow): Confirm the implementation matches the Spec and flows without out-of-scope edits
9. Revise (Queue): Mark the feature item ready for release or close it

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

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
| Observe | Functional code, Tests | The bug is gone, and the new test fails without the Fix |
| Review | Functional code, Tests, Specs | Check the fix and new test against the governing ring and its parent |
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
8. Observe (Functional code, Tests): The bug is gone, and the new test fails without the Fix
9. Review (Functional code, Tests, Specs): Check the fix and new test against the governing ring and its parent
10. Revise (Queue): Close the item

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work
- Fix: a Revise with the intent locked

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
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
| Observe | Decisions, Specs | The changed intent as it now stands, and everything the change affects |
| Review | Decisions, Specs | Confirm the change agrees with its parents and nothing it affects contradicts it |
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
5. Observe (Decisions, Specs): The changed intent as it now stands, and everything the change affects
6. Review (Decisions, Specs): Confirm the change agrees with its parents and nothing it affects contradicts it
7. Add (Queue): The function work this creates
8. Revise (Queue): Close the DTE inbox item

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.
- Replace: Swaps an artifact for a different one.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

<details><summary>Quality: <b>Tests agent</b></summary>

**Trigger:** failing test run or CI check. **Scope:** Tests only; never modifies Functional code

| Process | Areas | Config |
|---|---|---|
| Observe | Tests | Which tests failed, since when and in which commits |
| Search | Decisions, Specs, Queue | The governing Decision or Spec behind each failing test |
| Observe | Tests, Functional code | Run each failing test alone and find the commit that broke it |
| Prove | Tests, Functional code, Specs | Establish what is wrong: the code, the test or neither (a flaky test, or one that relies on another test) |
| Add | Queue | If the code is wrong, file a bug with the commit, failing test and reproduction steps. Ends the chain for that item |
| Add | Queue | If it’s unclear which is wrong, file it for a human Decide with what was tried. Ends the chain for that item |
| Decide | Tests | Agent: how to update a test Proven wrong against Specs |
| Add, Revise, Prune | Tests | Add missing checks and update or Prune tests Proven wrong |
| Observe | Tests | Each new or changed test passes, and fails when what it guards is broken; then run the full suite once |
| Review | Tests, Specs | Confirm no updated test weakens coverage or relaxes a Spec |

```text
Run this process chain in order.

Tests agent
Trigger: failing test run or CI check
Scope: Tests only; never modifies Functional code

1. Observe (Tests): Which tests failed, since when and in which commits
2. Search (Decisions, Specs, Queue): The governing Decision or Spec behind each failing test
3. Observe (Tests, Functional code): Run each failing test alone and find the commit that broke it
4. Prove (Tests, Functional code, Specs): Establish what is wrong: the code, the test or neither (a flaky test, or one that relies on another test)
5. Add (Queue): If the code is wrong, file a bug with the commit, failing test and reproduction steps. Ends the chain for that item
6. Add (Queue): If it’s unclear which is wrong, file it for a human Decide with what was tried. Ends the chain for that item
7. Decide (Tests): Agent: how to update a test Proven wrong against Specs
8. Add, Revise, Prune (Tests): Add missing checks and update or Prune tests Proven wrong
9. Observe (Tests): Each new or changed test passes, and fails when what it guards is broken; then run the full suite once
10. Review (Tests, Specs): Confirm no updated test weakens coverage or relaxes a Spec

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.
- Prune: Removes unneeded artifacts.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

<details><summary>Quality: <b>Audit agent</b></summary>

**Trigger:** schedule (weekly or per milestone). **Scope:** Read-only inspection and findings; never modifies code or intent

| Process | Areas | Config |
|---|---|---|
| Search | Playbook, Decisions, Specs | Read provenance rules, ratification locks, area owners and active budgets |
| Observe | Docs, Functional code, Tests, Queue | Inspect run logs in Docs, recent commits, file provenance labels and Queue aging |
| Prove | Docs, Functional code, Tests, Playbook, Decisions, Specs | Flag ratification violations, missing provenance labels, recurring rework bottlenecks and out-of-sync areas |
| Decide | Audit, Queue | Rank findings by impact and pick one Playbook or process bottleneck to test next |
| Add | Audit | Write the audit report with commit and run-log evidence |
| Add | Queue | File provenance or security violations for a human Decide, plus one testable prediction for the top bottleneck |

```text
Run this process chain in order.

Audit agent
Trigger: schedule (weekly or per milestone)
Scope: Read-only inspection and findings; never modifies code or intent

1. Search (Playbook, Decisions, Specs): Read provenance rules, ratification locks, area owners and active budgets
2. Observe (Docs, Functional code, Tests, Queue): Inspect run logs in Docs, recent commits, file provenance labels and Queue aging
3. Prove (Docs, Functional code, Tests, Playbook, Decisions, Specs): Flag ratification violations, missing provenance labels, recurring rework bottlenecks and out-of-sync areas
4. Decide (Audit, Queue): Rank findings by impact and pick one Playbook or process bottleneck to test next
5. Add (Audit): Write the audit report with commit and run-log evidence
6. Add (Queue): File provenance or security violations for a human Decide, plus one testable prediction for the top bottleneck

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

<details><summary>Maintenance: <b>Dependencies agent</b></summary>

**Trigger:** schedule

| Process | Areas | Config |
|---|---|---|
| Observe | Dependencies, Functional code, Tests | Installed packages, usage and current test results |
| Search | Decisions, Specs, Queue | Version pins, upgrade policies and open items |
| Ponder, Predict | Dependencies | Compare alternatives, predict what breaks |
| Decide | Dependencies | Agent: minor versions, unused packages |
| Add, Revise | Queue | Anything needing a human Decide. Ends the chain for that item |
| Add, Prune, Deduplicate, Replace | Dependencies | Only what the agent Decided |
| Fix | Functional code | Limited to what the change broke |
| Revert | Dependencies, Functional code | Any update whose Fix would change how the product behaves |
| Observe | Dependencies, Functional code, Tests | Confirm it installs, builds and runs, and check current test results |
| Review | Functional code, Tests, Specs | Confirm the update matches policies and all checks pass |
| Add, Revise | Queue | What was updated, what was held back and why |

**Upgrade branch**

- **Observe:** a newer version exists and has been public for at least a week
- **Search:** Decisions and Specs for any pin or rule on this dependency
- **Ponder:** its release notes, for anything that affects the project
- **Upgrade:** on a trial copy
- **Observe:** Proven tests still pass
- **Nothing new and all pass:** keep it, end of chain
- **Anything else:** back to the full chain, at Decide

```text
Run this process chain in order.

Dependencies agent
Trigger: schedule

1. Observe (Dependencies, Functional code, Tests): Installed packages, usage and current test results
2. Search (Decisions, Specs, Queue): Version pins, upgrade policies and open items
3. Ponder, Predict (Dependencies): Compare alternatives, predict what breaks
4. Decide (Dependencies): Agent: minor versions, unused packages
5. Add, Revise (Queue): Anything needing a human Decide. Ends the chain for that item
6. Add, Prune, Deduplicate, Replace (Dependencies): Only what the agent Decided
7. Fix (Functional code): Limited to what the change broke
8. Revert (Dependencies, Functional code): Any update whose Fix would change how the product behaves
9. Observe (Dependencies, Functional code, Tests): Confirm it installs, builds and runs, and check current test results
10. Review (Functional code, Tests, Specs): Confirm the update matches policies and all checks pass
11. Add, Revise (Queue): What was updated, what was held back and why

Upgrade branch
- Observe: a newer version exists and has been public for at least a week
- Search: Decisions and Specs for any pin or rule on this dependency
- Ponder: its release notes, for anything that affects the project
- Upgrade: on a trial copy
- Observe: Proven tests still pass
- Nothing new and all pass: keep it, end of chain
- Anything else: back to the full chain, at Decide

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Ponder: Establishes what could be true.
  - Needs no recorded intent.
  - Its findings are speculation until Observed or Decided.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.
- Prune: Removes unneeded artifacts.
- Deduplicate: Merges redundant artifacts.
- Replace: Swaps an artifact for a different one.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Predict: a Ponder whose output is testable predictions
- Review: a Prove by someone other than whoever did the work
- Upgrade: a Replace with a newer version of the same artifact
- Revert: a Replace with an earlier version of the same artifact
- Fix: a Revise with the intent locked

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

<details><summary>Maintenance: <b>Release agent</b></summary>

**Trigger:** scheduled release window or Queue release item. **Scope:** Builds and releases; inline human hold point before publishing

| Process | Areas | Config |
|---|---|---|
| Search | Playbook, Decisions, Specs, Queue | Read release checklist, hold-point rules, compliance gates and items slated for this version |
| Observe | Builds and releases, Functional code, Tests, Dependencies | Inspect commits since the last tag, build artifacts, dependency audit and off-line test results |
| Prove | Builds and releases, Tests, Specs, Playbook | Verify required tests, Reviews and compliance checks passed for every included change |
| Add | Queue | If any check failed or an unratified Spec is shipping, block the release and file the gap. Ends the chain |
| Add, Revise | Builds and releases | Prepare release notes, version bump and candidate build |
| Observe | Builds and releases, Tests | Verify the candidate build installs and passes smoke checks |
| Review | Builds and releases, Tests, Playbook | Confirm the candidate build and release notes match the checklist |
| Ratify | Builds and releases | Inline human hold point: named owner approves the candidate before anything ships |
| Add | Queue | If the hold point is rejected, log the reason and next steps. Ends the chain |
| Revise | Builds and releases, Queue | Publish the ratified release and close the release item |

```text
Run this process chain in order.

Release agent
Trigger: scheduled release window or Queue release item
Scope: Builds and releases; inline human hold point before publishing

1. Search (Playbook, Decisions, Specs, Queue): Read release checklist, hold-point rules, compliance gates and items slated for this version
2. Observe (Builds and releases, Functional code, Tests, Dependencies): Inspect commits since the last tag, build artifacts, dependency audit and off-line test results
3. Prove (Builds and releases, Tests, Specs, Playbook): Verify required tests, Reviews and compliance checks passed for every included change
4. Add (Queue): If any check failed or an unratified Spec is shipping, block the release and file the gap. Ends the chain
5. Add, Revise (Builds and releases): Prepare release notes, version bump and candidate build
6. Observe (Builds and releases, Tests): Verify the candidate build installs and passes smoke checks
7. Review (Builds and releases, Tests, Playbook): Confirm the candidate build and release notes match the checklist
8. Ratify (Builds and releases): Inline human hold point: named owner approves the candidate before anything ships
9. Add (Queue): If the hold point is rejected, log the reason and next steps. Ends the chain
10. Revise (Builds and releases, Queue): Publish the ratified release and close the release item

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work
- Ratify: a human Decide that changes nothing but provenance

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

<details><summary>Inventory: <b>Triage agent</b></summary>

**Trigger:** schedule or uncategorized Queue batch. **Scope:** Routing and splitting open Queue items; never implements them or judges completion

| Process | Areas | Config |
|---|---|---|
| Observe | Queue | Read every open item in the batch in full |
| Search | Playbook, Decisions, Specs | Find recorded intent relevant to each item, with its provenance, and report conflicts. An unratified agent decision never stands in for a human’s answer |
| Triage | Queue | Separate what an agent can do now from what needs a human Decide, and assign each item or part to its Queue lane |
| Split | Queue | Split any multi-part item whose parts belong in different lanes |
| Move | Queue | Move each item intact into its assigned Queue lane |
| Append | Queue | Append clarifying questions for items needing human input, without changing existing text |
| Observe | Queue | The Queue as it now stands, checking the item count against the count before |
| Review | Queue, Playbook | Confirm every item in the batch is accounted for and routed correctly |

```text
Run this process chain in order.

Triage agent
Trigger: schedule or uncategorized Queue batch
Scope: Routing and splitting open Queue items; never implements them or judges completion

1. Observe (Queue): Read every open item in the batch in full
2. Search (Playbook, Decisions, Specs): Find recorded intent relevant to each item, with its provenance, and report conflicts. An unratified agent decision never stands in for a human’s answer
3. Triage (Queue): Separate what an agent can do now from what needs a human Decide, and assign each item or part to its Queue lane
4. Split (Queue): Split any multi-part item whose parts belong in different lanes
5. Move (Queue): Move each item intact into its assigned Queue lane
6. Append (Queue): Append clarifying questions for items needing human input, without changing existing text
7. Observe (Queue): The Queue as it now stands, checking the item count against the count before
8. Review (Queue, Playbook): Confirm every item in the batch is accounted for and routed correctly

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Split: Separates multipurpose artifacts into single-purpose artifacts.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work
- Triage: a Decide limited to the Queue
- Append: a Revise with the existing content locked
- Move: a Revise where only the location changes

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

<details><summary>Inventory: <b>Docs agent</b></summary>

**Trigger:** a range of commits. **Scope:** Outdated statements affected by the commit range, and nothing else

| Process | Areas | Config |
|---|---|---|
| Observe | Functional code, UX/User Flow, Tests | Behavior, APIs or user flows changed by the commits |
| Search | Decisions, Specs, Docs, Queue | Every recorded statement describing what changed |
| Prove | Specs, Docs, Queue | Find statements now outdated, or Queue items now done, citing exact code lines |
| Add | Queue | File for a human Decide: code that breaks a Decision or deliberate Spec rule, or any conflict with human-made or human-ratified intent. Ends the chain for that item |
| Decide | Specs, Docs, Queue | The smallest edit that makes each outdated statement true. Code isn’t automatically right: change an agent-made, unratified Spec only where the commits set out to change it |
| Revise, Prune | Specs, Docs, Queue | Update outdated Docs and agent-made, unratified Specs; Prune Queue items finished by the commits |
| Observe | Specs, Docs, Queue | Every edited statement as it now stands |
| Review | Specs, Docs, Queue | Check every edit against the code. Confirm no rule, number or exception was lost and no human-made or human-ratified Spec was changed |

```text
Run this process chain in order.

Docs agent
Trigger: a range of commits
Scope: Outdated statements affected by the commit range, and nothing else

1. Observe (Functional code, UX/User Flow, Tests): Behavior, APIs or user flows changed by the commits
2. Search (Decisions, Specs, Docs, Queue): Every recorded statement describing what changed
3. Prove (Specs, Docs, Queue): Find statements now outdated, or Queue items now done, citing exact code lines
4. Add (Queue): File for a human Decide: code that breaks a Decision or deliberate Spec rule, or any conflict with human-made or human-ratified intent. Ends the chain for that item
5. Decide (Specs, Docs, Queue): The smallest edit that makes each outdated statement true. Code isn’t automatically right: change an agent-made, unratified Spec only where the commits set out to change it
6. Revise, Prune (Specs, Docs, Queue): Update outdated Docs and agent-made, unratified Specs; Prune Queue items finished by the commits
7. Observe (Specs, Docs, Queue): Every edited statement as it now stands
8. Review (Specs, Docs, Queue): Check every edit against the code. Confirm no rule, number or exception was lost and no human-made or human-ratified Spec was changed

Learn processes produce findings and change nothing, including provenance.
- Observe: Establishes what is true.
  - Does not care about what should be true (Search).
  - Human/agent provenance is irrelevant. Only the truth of the observation matters.
- Search: Establishes what should be true.
  - Does not care about what is true (Observe).
  - Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
  - Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.
- Prove: Establishes whether what is true matches what should be true, and why.
  - Needs both an Observe and a Search.
  - Anything changed since it was Observed must be Observed again first.

Choose produces intent.
- Decide: Establishes what should be true from now on.
  - Comes after a Search.
  - Must record its own provenance.
  - A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

Balance processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Add: Creates new artifacts.
- Prune: Removes unneeded artifacts.

Refine processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.
- Revise: Alters an artifact’s content, form or location.

Child forms
- Review: a Prove by someone other than whoever did the work

The hard rules
- Artifacts carry provenance labels, and every process must define how it handles provenance. An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.
- Your Playbook must define your ratification rules. Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.
```

</details>

## 5. Same base chain, two factories

The same Fix agent chain adapts to two very different businesses through the Playbook, keeping its core sequence while adding the approvals and checks each needs.

### Solo developer

*1 laptop · flat-rate plan · no compliance audits · speed and low spend first*

- **Cells & monuments:** 3 module cells; lockfile regenerated at merge
- **Authority & ratification:** Agent Decides fixes within Specs; human approves releases and Ratifies agent-drafted Decisions and Specs
- **Computers & budget:** Laptop and flat-rate plan for daytime fixes; overnight runs for Dependencies and Docs; $0 metered API spend
- **Quality & controls:** Fresh-context agent Review plus weekly human spot-checks; fast unit tests inline, full suite off-line every 30 minutes; hold point on release

### 12-person audited B2B company

*4 engineers, 1 CTO · SOC 2 Type II · 2 CI runners, 1 staging DB · flat-rate fast model + $1,500/mo frontier cap · reliability first*

- **Cells & monuments:** 5 service cells; shared OpenAPI schema split per service; fixed lock order for cross-service bugs
- **Authority & ratification:** Engineers own areas; CTO approves security and schema changes and Ratifies agent-drafted Decisions and Specs. Repo permissions enforce Segregation of Duties: an agent may Add new tests, but cannot Review its own work or weaken, skip or delete existing Tests or CI checks
- **Computers & budget:** Shared CI runners and staging DB on one schedule; flat-rate fast model runs Observe, Search and preparation; metered frontier model runs Prove and Fix up to the monthly cap
- **Quality & controls:** Inline hold points on auth, billing and migrations; off-line full suite and independent Review on low-risk cells. Two failures in five runs tighten review, and continued failures pause auto-merge. Run ID, model version and intent are logged for SOC 2

## 6. Measure and improve

Log four facts for every run (kept in Docs) and review them on a regular schedule. Find where work waits or fails most, change one Playbook setting at a time and add a testable prediction to the Queue. Check the result after enough runs to tell, and revert if it didn’t help, or made something else worse. Audit turns recurring log patterns into findings and Queue items.

- Timestamps per run and per step (queued, started, waiting, completed)
- Files touched, merge conflicts and cell-lock waits
- Computer used, model tier and token or compute spend
- Escaped bugs, rework runs and hold-point rejections

### Run this with an agent

Hand this prompt to an agent in your repository to draft your first Playbook:

```text
Read Toroid’s framework and setup guide at https://bubba8587.github.io/toroid/ and https://bubba8587.github.io/toroid/setup.html (or framework.json, layer-2.json and setup.json in https://github.com/bubba8587/toroid), then set up this repository:
1. Inspect the last 60 days of non-merge git log (skipping bulk formatting or rename commits). Flag monuments (files that keep turning up across otherwise unrelated commits, including generated files and lockfiles), set them aside, and group files that usually change together into candidate cells.
2. Interview me for the six Step 1 inputs: people & authority, computers, money & spend agreements, obligations, work & cadence, and business priorities. Do not guess missing inputs.
3. Draft PLAYBOOK.md, marked agent-made and unratified until a human Ratifies it. Define provenance granularity, how every process handles provenance, ratification rules, owners for all 13 areas, file cells, computer and model schedules, hold points, off-line checks, initial chains across Production, Quality, Maintenance and Inventory, and a run log in Docs with a regular improvement loop (find the bottleneck, change one setting at a time, check the prediction and revert if worse).
```
