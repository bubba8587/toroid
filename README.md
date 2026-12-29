# <a href="https://bubba8587.github.io/toroid/"><img src="wordmark.svg" width="560" alt="Toroid"></a>

**A logical framework for software factories**

Toroid is an effort to break down the nebulous concept of “software factories” into 13 areas and 11 distinct processes you can chain together for your own creations.

[bubba8587.github.io/toroid](https://bubba8587.github.io/toroid/)

## From the assembly line to agents

In 1913, Henry Ford’s moving assembly line cut the time to build a Model T from more than 12 hours to 93 minutes. Between 1948 and 1975, Toyota rebuilt the idea around making only what’s needed, when it’s needed, and stopping to fix problems where they start. The rest of the world came to know that as just-in-time, and later as lean. Statistical quality control, the theory of constraints and Six Sigma grew up alongside it, and today’s plants run on shared international standards, with software that schedules and tracks every step.

The latest LLMs are machines in their own right, so we can use real manufacturing principles to create the best possible software factories. Toroid is a framework that derives from those principles and applies them.

## Areas

Picture the virtual software factory floor, and you can identify 13 areas, each with its own types of digital artifacts and documents. They’re a map, not a staff list: humans move their focus between them, and agents can walk from one to another during a job. Each area has its own owner, rules and scheduled automations, recorded in the Playbook. Some areas hold intent (what should be true, such as Decisions, the Playbook, Specs and UX/User Flow); others hold function (what implements and checks it, such as Functional code and Tests).

| # | Area | Owns | For example |
|---|---|---|---|
| 1 | Decisions | What was chosen and why | Choices made, options rejected |
| 2 | Specs | How each part of the product is meant to work, in enough detail to rebuild it | A feature’s behavior, architecture, file formats, rules every part follows |
| 3 | UX/User Flow | What users or agents see, read and do in the product, independent of code or theme | Flows, screens, CLI commands, API surfaces, labels, error messages, help |
| 4 | Functional code | How the product works underneath | Logic, calculations, saving and loading |
| 5 | Tests | What the product gets checked against | Acceptance checks, benchmarks, old sample files |
| 6 | Playbook | How humans and agents work in the project | Skills, instructions, permissions, ratification rules, guardrails, budgets, area owners |
| 7 | Audit | Meta-level checks and findings across areas | Commit-log provenance checks, security findings, areas out of sync, unowned work |
| 8 | Dependencies | What the product relies on but doesn’t control | Packages, tax rates |
| 9 | Pure Visuals | How the product looks: whatever a retheme throws out | Color, type, spacing, icon and animation style |
| 10 | Builds and releases | How the product gets built, and what’s in each version | Build setup, CI workflows, version contents |
| 11 | Tools/scripts | What helps build the product but never ships | Generators, one-off scripts |
| 12 | Docs | Recorded information that doesn’t live elsewhere | Research, background, how-tos |
| 13 | Queue | Actionable content | Features, bugs, testable predictions |

Toroid recommends [Decision Tree Engineering (DTE)](https://github.com/bubba8587/decision-tree-engineering) for hierarchical decisions. It includes Python tools you can vendor into your repo.

## Operations and usage

Toroid is for building and maintaining software products. It does not cover deployment, service or other live operations. Your live operations should send relevant items to the factory’s Queue or Docs areas.

## Processes

Eleven processes, in four domains, can happen across the areas: Learn, Choose, Balance and Refine.

**Learn** processes produce findings and change nothing, including provenance.

### Observe

Establishes what is true.

- Does not care about what *should* be true (Search).
- Human/agent provenance is irrelevant. Only the truth of the observation matters.

### Search

Establishes what *should* be true.

- Does not care about what *is* true (Observe).
- Findings are ranked by provenance:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Other unratified agent artifacts
    6. Unratified outside source
- Within a rank, Decisions come first, then the Playbook, and Docs and Queue come last. Your Playbook breaks any other ties.

*Suggested:* report conflicts, even when the ranking settles them.

### Ponder

Establishes what *could* be true.

- Needs no recorded intent.
- Its findings are speculation until Observed or Decided.

*Suggested:* direct its output, such as predict, compare or brainstorm.

### Prove

Establishes whether what is true matches what should be true, and why.

- Needs both an Observe and a Search.
- Anything changed since it was Observed must be Observed again first.

*Suggested:* use a different agent from the one that did the work.

*Suggested:* cut Prove out of routine process chains by Proving tests and components once and then reusing them.

**Choose** produces intent.

### Decide

Establishes what should be true from now on.

- Comes after a Search.
- Must record its own provenance.
- A human Decide can also directly Revise the provenance of other artifacts, such as ratifying an agent’s spec.

*Suggested:* bound each Decide by its area and context, including who can make it.

**Balance** processes add and remove artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.

### Add

Creates new artifacts.

*Suggested:* chain after Observe and Search, to find any existing artifact that already does it.

### Prune

Removes unneeded artifacts.

*Suggested:* chain after Prove, to confirm it’s unneeded.

*Suggested:* chain after a human Decide when removing human-made content.

### Deduplicate

Merges redundant artifacts.

### Split

Separates multipurpose artifacts into single-purpose artifacts.

### Replace

Swaps an artifact for a different one.

*Suggested:* include in an automated chain with Observe and Search, to catch outdated or superseded artifacts.

**Refine** processes alter artifacts. New content carries the provenance of whoever made it, and existing content keeps its own.

### Revise

Alters an artifact’s content, form or location.

*Suggested:*

- Set whether the result may change. If not, chain into Prove to confirm it didn’t.
- Scope each Revise to one side: function (code, tests) or intent (specs, decisions).
- If intent has levels, limit a Revise to its own level and below.
- Limit its Search to the intent its scope needs. A function Revise needs its spec and any broader specs that govern it.
- Add problems outside its scope to the Queue instead of revising them.
- Chain after a human Decide when changing human-ratified content.

## Child forms

A child form is a process with a preset configuration.

- **Predict:** a Ponder whose output is testable predictions
- **Review:** a Prove by someone other than whoever did the work
- **Ratify:** a human Decide that changes nothing but provenance
- **Triage:** a Decide limited to the Queue
- **Fork:** an Add that starts as a copy of an existing artifact
- **Upgrade:** a Replace with a newer version of the same artifact
- **Revert:** a Replace with an earlier version of the same artifact
- **Append:** a Revise with the existing content locked
- **Fix:** a Revise with the intent locked
- **Reorganize:** a Revise with the result locked
- **Move:** a Revise where only the location changes

## The hard rules

**Artifacts carry provenance labels, and every process must define how it handles provenance.**

An artifact is any item in an area. Each carries a provenance label (agent, human or outside source; any can be human-ratified or not). Granularity is set in the Playbook, defaulting to whole-file provenance.

**Your Playbook must define your ratification rules.**

Ratification is a flag: your Playbook sets who can ratify, how, and what ratification entails. By default in Toroid and DTE, there is one universal human-ratified status and ratified artifacts are locked to agents.

## Example process chains

A process chain is a trigger and a sequence of processes, each with its areas and configuration.

### Dependencies agent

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

### Fix agent, using Decision Tree Engineering (DTE)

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

### Intent agent, using DTE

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

## The factory

*Draft: agent-made, unratified.* The areas, processes and hard rules above are the logical model. Running a factory means mapping them onto your people, computers, budgets and obligations so you can run, measure and improve the work.

[Read it here](layer-2.md) · [Setup guide](setup.md)
