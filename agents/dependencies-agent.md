---
name: dependencies-agent
description: "Dependencies agent. Trigger: schedule"
---

### Dependencies agent

**Trigger:** schedule

| Process | Areas | Config |
|---|---|---|
| Observe | Dependencies, Functional code |  |
| Search | Decisions, Specs, Queue |  |
| Ponder | Dependencies | Compare alternatives, predict what breaks |
| Decide | Dependencies | Agent: minor versions, unused packages |
| Add, Revise | Queue | Anything needing a human Decide. Ends the chain for that item |
| Add, Prune, Deduplicate, Replace | Dependencies | Only what the agent Decided |
| Revise | Functional code | Function only, limited to what the change broke |
| Prove | Tests, Specs | Different agent |

**Upgrade branch**

- **Observe:** a newer version exists
- **Ponder:** its release notes, for anything that affects the project
- **Upgrade:** on a trial copy
- **Observe:** Proven tests still pass
- **Nothing new and all pass:** keep it, end of chain
- **Anything else:** back to the full chain, at Decide

## The hard rule

**Artifacts carry provenance labels, and every process must define how it handles provenance.**

An artifact is any item in an area. They carry provenance labels (agent, human, outside source - all 3 can be human-ratified or not).

## Processes

**Learn** processes produce findings and change nothing, including provenance.

### Observe

Establishes what is true.

- Does not care about what *should* be true (Search).
- Human/agent provenance is irrelevant. Only the truth of the observation matters.

### Search

Establishes what *should* be true.

- Does not care about what *is* true (Observe).
- Findings are ranked by provenance, then by area:
    1. Human-ratified decisions, the ultimate arbiter of what should be true
    2. Other human-ratified artifacts
    3. Unratified human
    4. Unratified agent intent
    5. Unratified agent code
    6. Unratified outside source
- Within a rank, Docs and Queue come last.

*Suggested:* report conflicts, even when the ranking settles them.

### Ponder

Establishes what *could* be true.

- Needs no recorded intent.
- Its findings are speculation until Observed or Decided.

*Suggested:* direct its output, such as predict, compare or brainstorm.

### Prove

Establishes whether what is true matches what should be true, and why.

- Needs both an Observe and a Search.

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

- **Upgrade:** a Replace with a newer version of the same artifact

## Areas

| Area | Owns | For example |
|---|---|---|
| Functional code | How the product works underneath | Logic, calculations, saving and loading |
| Dependencies | What the product relies on but doesn’t control | Packages, tax rates |
| Tests | What the product gets checked against | Acceptance checks, benchmarks, old sample files |
| Decisions | What was chosen and why | Choices made, options rejected |
| Specs | How each part of the product is meant to work, in enough detail to rebuild it | A feature’s behavior, architecture, file formats, rules every part follows |
| Queue | Actionable content | Features, bugs, testable predictions |
