---
name: intent-agent
description: "Intent agent, using DTE. Trigger: DTE inbox item. Scope: intent side only. Ring: C"
---

### Intent agent, using DTE

**Trigger:** DTE inbox item. **Scope:** intent side only. **Ring:** C

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Specs | Its parents, plus everything the change would affect |
| Decide | Decisions | Ring C or deeper. Anything above that, or human-ratified, needs a human |
| Add, Revise, Replace | Decisions, Specs | Records who decided |
| Add | Queue | The function work this creates |

## The hard rule

**Artifacts carry provenance labels, and every process must define how it handles provenance.**

An artifact is any item in an area. They carry provenance labels (agent, human, outside source - all 3 can be human-ratified or not).

## Processes

**Learn** processes produce findings and change nothing, including provenance.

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

## Areas

| Area | Owns | For example |
|---|---|---|
| Decisions | What was chosen and why | Choices made, options rejected |
| Specs | How each part of the product is meant to work, in enough detail to rebuild it | A feature’s behavior, architecture, file formats, rules every part follows |
| Queue | Actionable content | Features, bugs, testable predictions |
