# Layer 2: the factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 defines what a chain does logically. Layer 2 binds it to a real operation through six resources that constrain execution and five settings that govern how each chain uses them. Like an ISA-88 recipe, the logical chain stays portable while its settings and compliance gates adapt to your organization.

**Every setting must cite the input that justifies it.**

Inputs are your available resources, external obligations, authority rules, and priority goals. When an input changes, the dependent setting is revised. Without baseline measurements, take the conservative setting and flag it as an assumption until measured.

**Satisfy obligations and authority first, then optimize the constraint.**

In Theory of Constraints terms, the constraint is the single bottleneck limiting throughput—a reviewer, shared machine, contested file, or budget ceiling. Improving non-bottleneck steps adds no throughput until the constraint shifts.

## Resources

Agent instances can be spawned on demand; the resources they consume cannot. [ISA-95](https://en.wikipedia.org/wiki/ANSI/ISA-95) models factory resources as personnel, equipment (including physical assets), and material—here mapped to attention and context, machines, and files—while money and time measure consumption. Learn reads concurrently; Choose waits on decision authority; Balance and Refine serialize writes on the files they hold.

### Files

The repository artifacts and data processes operate on (ISA-95 material).

- Reads and copies run concurrently; mutations serialize per file.
- Contested files cannot be scaled with extra spend or agents.

*Suggested:* when files are the constraint, Split monuments (files touched by unrelated jobs) or generate them at merge.

### Machines

Local hardware and cloud compute that execute processes (ISA-95 equipment and physical assets).

- Finite capacity per time window; unused machine-hours expire.

*Suggested:* when machines are the constraint, schedule lights-out runs in off-peak hours, rebalance across available hosts, and lease elastic capacity last.

### Attention

Human review capacity, judgment, and organizational authority (ISA-95 personnel).

- Governs anything only a named human role may Decide, spend on, or Ratify.

*Suggested:* when attention is the constraint, delegate reversible Decides to agents and run an independent agent Review before human escalation.

### Context

The working memory available to a single agent run.

- Every file and tool output accumulated in context increases token cost and degrades accuracy on subsequent turns.

*Suggested:* when context is the constraint, apply kitting (pre-select governing intent and files), strip startup tools (SMED), or divide work across smaller runs.

### Money

Operating budget across token agreements, compute, dependencies, and human labor.

- Committed flat-rate capacity has zero marginal cost up to its quota; metered usage incurs direct cost up to its cap.

*Suggested:* when money is the constraint, fill flat-rate base load before metered peak capacity and assign the smallest qualified model class per process.

### Time

Wall-clock lead time across execution, queuing, and approval waits.

- Non-renewable; queue wait time usually dominates execution time.

*Suggested:* when time is the constraint, parallelize independent cells and decouple slow verification from fast frontline runs.

## Settings

Every active chain specifies all five settings in the Playbook; individual process segments may override them.

### Assignment

Maps each process segment to a qualified personnel class (human role or model tier) and equipment class.

- Enforces least privilege: grant only the files, credentials, and machines the segment requires.

*Suggested:* apply segregation of duties so no actor Reviews its own mutation or weakens the checks governing it (use compensating controls for a solo operator).

### Layout

Defines file-ownership boundaries and write-lock scopes across concurrent chains.

- Mutating runs that touch overlapping files must serialize.

*Suggested:* apply cellular manufacturing: cluster co-changing files into cells, each with its own Queue lane and one mutating run at a time.

### Release

Governs dispatching rules, operating windows, and the rate at which runs enter the factory.

- Average release rate cannot exceed the throughput of the active constraint.

*Suggested:* use drum-buffer-rope: hold a small Kanban buffer ahead of the constraint to prevent starvation, and throttle release everywhere else.

### Lot size

Determines how many Queue items or files a single run batches together.

- Bounded by the operator’s attention span or the agent’s effective context window.

*Suggested:* batch larger when startup overhead dominates, and smaller when downstream chains wait on the cell’s files.

### Inspection

Specifies verification depth, timing, fault response (Andon), and audit retention.

- Irreversible actions, external inputs, and compliance gates are mandatory hold points: verified and released before proceeding.

*Suggested:* move slower Tests and Reviews to an off-line inspection chain—software rework is cheap—and tighten checks or halt acceptance under ISO 2859-1 switching rules if defect rates climb.

## Factory planning chain

### Factory agent

Initializes all five settings for a new chain, then adjusts one setting at a time using Theory of Constraints focusing steps.

**Trigger:** schedule, changed input, or trial checkpoint

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Playbook, Queue | Load priority goals, obligations, current settings, and any open prediction |
| Observe | Playbook, Queue, Audit | Measure resource capacity, cycle times, and queue waits; identify the active constraint |
| Prove | Decisions, Playbook, Queue, Audit | Check whether priority goals are met and whether the prior change matched its prediction |
| Ponder, Predict | Playbook | Propose one change in TOC order: exploit the constraint, subordinate other chains, and elevate capacity last |
| Decide | Playbook | Agent: changes within delegated authority that are reversible and do not weaken checks |
| Add, Revise | Queue | Escalate changes needing a human Decide (spend caps, authority, ratified rules, looser checks, or irreversible actions). Ends the chain for that item |
| Add, Revise, Revert | Playbook | Record each setting with its justifying input; Revert any failed trial before applying a new change |
| Review | Playbook, Decisions | Verify all five settings against obligations, goals, and Layer 1 bounds before activation |
| Add, Revise | Queue | Log the new testable prediction and close the completed one |
