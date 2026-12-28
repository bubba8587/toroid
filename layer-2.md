# Layer 2: the factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 (the areas, processes, and rules) is pure logic, identical across projects. Layer 2 binds that logic to your organization’s goals, constraints, people, machines, and budgets. An agent reads those inputs, selects from established operations and internal-control patterns, and drafts your Playbook, route sheets, and control plans.

- Layer 2 may add a process, schedule when it runs, assign who executes it, or hand it off to another chain by name. It cannot omit a process required by a Layer 1 bound or hard rule.
- Every factory setting cites the input behind it—and the operations pattern, when applicable—so it can be audited and revised when inputs change.
- Without baseline measurements, choose the conservative setting and flag it as an assumption until measured.
- When inputs or patterns conflict, precedence is:
    1. Obligations, authority, and vendor agreements
    2. Irreversible actions
    3. Priority goals, in your ranked order

## Where software differs from a physical factory

Manufacturing patterns apply because software factories share scheduling, contention, and quality-control problems—except at four boundaries where physical intuition breaks down.

- **Rework is cheap.** Defective physical parts are scrapped; defective code is patched. Until code ships or mutates live data, catching a defect slightly downstream often costs little more than catching it inline.
- **Agents aren’t scarce.** Agent instances can be spawned in seconds as a function of tokens. The actual bottlenecks are human attention, context windows, physical machines, spend limits, and exclusive write access to files.
- **Reads don’t contend.** Any number of runs can Observe or Search the same repository simultaneously. Only mutating a file requires serialization.
- **Runs are stateless.** Shop-floor operators build tacit skill over time; fresh agent runs do not. Operational improvements only persist once encoded in the Playbook, route sheets, or tooling.

## Factory inputs

Adapted from [ISA-95](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf)’s enterprise-control model (personnel, equipment, physical assets, and material—each with committed, available, or unattainable capability), extended with SCOR performance priorities, compliance obligations, authority structure, and vendor agreements.

| Input | Scope | Example |
|---|---|---|
| Goals | Priority ranking across SCOR performance attributes: reliability, responsiveness, agility, cost, and asset efficiency | Responsiveness (fast bug fixes) ahead of cost |
| Demand | Work arrival rate, variance across item types, and external service-level commitments | Daily bug reports, biweekly releases, 4-hour P1 SLA |
| Obligations | Regulatory, contractual, and audit requirements—plus the evidence required to prove compliance | SOC 2 change control, customer DPAs, GDPR data residency |
| Authority | Accountable owners for all 13 areas, approval and spending thresholds, and ratification rules | Org chart, budget sign-off limits, who may Ratify |
| Personnel | Human roles and agent model tiers grouped into capability classes | Two senior engineers, one designer, fast-tier and frontier models |
| Equipment | Role-based compute and physical assets, owned locally or leased in the cloud | Developer workstation, test phone, two CI runners, GPU host |
| Material | Repositories, codebases, datasets, historical logs, and where each may reside or travel | Monorepo, customer fixtures, commit and run history |
| Agreements | Supply contracts, pricing structures (flat-rate vs. metered), rate ceilings, and hard spend caps | Flat-rate subscription, metered API with monthly cap, reserved cloud instances |

## Operations patterns

Established patterns from manufacturing, operations research, and internal control, applied under their standard names.

**Layout** isolates file ownership so concurrent runs don’t collide.

| Pattern | In operations | In a software factory | Applies when |
|---|---|---|---|
| [Monument](https://www.lean.org/lexicon-terms/monument/) | A shared, high-changeover machine that forces every job to queue behind it. | A shared file touched by nearly every change (lockfile, barrel index, generated schema). Split it or generate it at merge before drawing cells. | One file appears across unrelated commits and causes merge conflicts |
| [Cellular manufacturing](https://en.wikipedia.org/wiki/Cellular_manufacturing) | Groups parts with similar routings into dedicated cells with their own equipment and queues. | Cluster files that historically change together into cells, each with its own line in the Queue and one mutating run at a time. Split multi-cell work or acquire cell locks in a fixed order. | Multiple chains or runs mutate the repository concurrently |
| [Kitting](https://www.ease.io/blog/kitting-in-manufacturing/) | Pre-assembles every part and specification required for a job before release to the line. | Package the Queue item, governing Decisions/Specs, and relevant file slice before a run starts so its Search stays narrow and context stays small. | Runs spend significant context or turns locating governing intent and files |

**Flow** governs work release, changeover overhead, and queue order.

| Pattern | In operations | In a software factory | Applies when |
|---|---|---|---|
| [Drum-buffer-rope](https://en.wikipedia.org/wiki/Theory_of_constraints) | The system constraint (drum) sets pace, a bounded buffer protects it from starvation, and release (rope) is throttled to match. | Release new runs only as fast as the active bottleneck—typically human Ratify/Review capacity, a shared machine, or an API limit—can clear them. | Work-in-progress piles up waiting on one person, machine, or rate limit |
| [Kanban](https://en.wikipedia.org/wiki/Kanban) | Downstream consumption sends a pull signal to replenish upstream stock under a WIP cap. | Keep a small bounded buffer of triaged or kitted items; pulling one triggers the upstream preparation chain to refill the slot. | One chain stalls waiting on preparation from an upstream chain |
| [Single-minute exchange of die (SMED)](https://www.lean.org/lexicon-terms/single-minute-exchange-of-die/) | Separates internal (stopped) from external (offline) setup, converts internal steps to external, and streamlines changeover. | Pre-warm environments and load only the chain’s required tools, skills, and context so startup token overhead stays minimal. | Startup context or environment provisioning dominates run cost or latency |
| [Economic production quantity (EPQ)](https://en.wikipedia.org/wiki/Economic_production_quantity) | The batch size that minimizes combined setup and holding cost. | Set items per run to balance startup overhead against accumulated context, keeping each run small enough to finish every item. | Queue items are small and similar |
| [Dispatching rules](https://en.wikipedia.org/wiki/Scheduling_(production_processes)) | Priority heuristics (e.g., Earliest Due Date, Shortest Processing Time) that sequence queued jobs. | Define explicit Queue ordering and preemption rules so urgent incidents bypass routine work predictably. | Queued demand exceeds available execution or review capacity |

**Capacity** matches demand to personnel, machines, and spend agreements.

| Pattern | In operations | In a software factory | Applies when |
|---|---|---|---|
| [Rough-cut capacity planning (RCCP)](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/understanding-capacity-planning.html) | Validates a production plan against critical bottleneck resources before committing schedules. | Check projected weekly chain volume against human review hours, shared machine slots, and API rate or budget ceilings before finalizing settings. | Planning a new factory layout or changing chain cadence |
| [Base load and peak load](https://world-kinect.com/news-insights/energy/planning-peak-load-how-organizations-manage-energy-procurement) | Fixed, committed capacity carries steady base demand; flexible metered capacity absorbs spikes. | Saturate flat-rate subscriptions, reserved compute, and local machines first—backfilling idle capacity with maintenance that won’t queue at the bottleneck—and spill peaks to metered APIs up to a spend cap. | You combine flat-rate or local resources with metered cloud or token pricing |
| [Finite-capacity scheduling](https://www.ifm.eng.cam.ac.uk/research/dstools/finite-capacity-scheduling/) | Schedules jobs against actual equipment availability so no shared machine is double-booked. | Maintain a single reservation schedule for every scarce shared resource (test hardware, staging database, CI runner pool, GPU host) across all chains. | Multiple chains contend for the same physical or virtual machine |
| [Lights-out production](https://en.wikipedia.org/wiki/Lights_out_(manufacturing)) | Runs automated production during unattended hours without floor operators. | Schedule long-running, no-human-in-the-loop chains (dependency updates, test sweeps, audits, Docs) overnight or off-peak. | Local hardware or flat-rate quotas sit idle outside working hours |
| [Personnel qualification](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf) | ISA-95 qualification tests verify which personnel classes may execute each process segment. | Match model tiers and human roles to step complexity: fast/cheap models for bounded Observe and Search, frontier models for Ponder, Prove, and complex Revise, qualified humans for ratification, and Decide by whichever class the delegation of authority names. | Multiple model tiers or human roles share a chain |
| [Make or buy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/make-or-buy-decisions) | Compares producing a part in-house with purchasing it. | Compare building in-house against adopting a dependency, paying for a service, or contracting a human reviewer or designer. | Work falls outside available skills or capacity, or a supplier already provides it |

**Authority** defines decision rights, independence, and access boundaries.

| Pattern | In operations | In a software factory | Applies when |
|---|---|---|---|
| [Delegation of authority (DoA)](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) | Specifies who may commit the organization, within what scope, and up to what financial limit. | Define which Decide scopes agents may execute autonomously and which escalate to named area owners or approvers. | Agents execute Decide steps, or multiple humans share governance |
| [Segregation of duties (SoD)](https://en.wikipedia.org/wiki/Separation_of_duties) | Splits execution, approval, and control changes across distinct actors to prevent unilateral error or abuse. | The actor that mutates an artifact cannot Review (Prove) it, approve its release, or weaken the Tests or Playbook rules governing it. | Mistakes carry high impact or compliance obligations mandate independent review |
| [Compensating controls](https://cfo.ufl.edu/procedures-training-resources/internal-controls/compensating-controls/) | Alternative controls that mitigate risk when team size prevents full segregation of duties. | For a solo developer, run an independent Review agent in a clean context, enforce automated provenance audits, and perform periodic human spot-checks. | A single operator owns both execution and approval |
| [Least privilege](https://csrc.nist.gov/glossary/term/least_privilege) | Grants each actor only the minimum permissions required to perform its task. | Scope each run’s filesystem paths, repository write access, secrets, network egress, and equipment access to its active process segments. | Runs operate near sensitive data, credentials, or irreversible actions |

**Quality** sets verification depth, inspection timing, and fault response.

| Pattern | In operations | In a software factory | Applies when |
|---|---|---|---|
| [Failure mode and effects analysis (FMEA)](https://asq.org/quality-resources/fmea) | Ranks potential failure modes by severity, occurrence likelihood, and detection difficulty to prioritize controls. | Scale Tests, Review depth, and hold points to the blast radius and detectability of a failure—not the size of the diff. | Verification budgets cannot give every change equal scrutiny |
| [Poka-yoke](https://www.lean.org/lexicon-terms/error-proofing/) | Mistake-proofing that makes a defect structurally impossible or flags it at the moment of creation. | Swap recurring prompt instructions with hard constraints: static types, schemas, linters, file permissions, and pre-commit hooks. | The same defect class recurs across runs |
| [Off-line inspection](https://roboflow.com/blog/inline-vs-offline-inspection) | Moves slow verification off the primary line so production keeps flowing while checks run asynchronously. | Run heavy Tests and Reviews in a dedicated chain frequent enough to stay near real time, rather than stalling fast frontline runs. | Checking is slower than execution and defects remain cheap to patch |
| [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) | A mandatory stop where work cannot proceed until explicitly inspected and released. | Block advancement on an explicit release—human Ratify, security sign-off, or incoming-dependency pass—before merging or shipping. | An action is irreversible, ingests untrusted external code/data, or carries a compliance gate |
| [Switching rules (ISO 2859-1)](https://www.iso.org/standard/2859-1) | Shifts lot inspection between normal, tightened, reduced, and discontinuation based on consecutive pass/fail history. | Tighten Review and Tests after failures, relax them after a sustained clean streak, and halt automated acceptance if tightened checks keep failing. After any model or chain change, restart at normal inspection, or stay tightened if already there. | A chain repeatedly executes comparable work over time |
| [Andon](https://mag.toyota.co.uk/andon-toyota-production-system/) | Alert system that lets anyone flag any abnormality and summons the responsible owner; the line stops if it isn’t resolved in time. | On any failed check or abnormality, alert the area owner and invoke the reaction plan. Pause affected unattended chains if it isn’t resolved in time, and immediately on systemic failure—broken main branch, switching-rule discontinuation, or runaway spend. | Chains execute unattended or across shared branches |
| [Lot traceability](https://www.siemens.com/en-us/technology/lot-traceability/) | Links every finished unit back to its production batch, materials, and machine settings. | Log the run ID, model version, chain revision, and governing intent alongside Toroid provenance so every artifact touched by a faulty run can be audited or Reverted. | Audits or incident response require tracing the blast radius of a bad run or model |

## Factory outputs

Factory-wide settings live in the Playbook. Each active chain gets two sheets: a route sheet defining execution and resources, and a control plan defining verification and fault response.

**Playbook**

- **Cells & monuments:** File-ownership cells, monuments to Split or generate at merge, and lock order for multi-cell changes
- **Authority & ratification:** Owners for all 13 areas, Delegation of Authority for Decide scopes, spend limits, and ratification rules (who may Ratify, how, and what it locks)
- **Provenance & access:** Provenance granularity (default: whole-file), least-privilege file/secret/network scopes per class, and data-residency boundaries
- **Resources & budgets:** Finite-capacity schedules for shared machines, qualified model and human classes, and base-load vs. metered spend caps
- **Queue & dispatch:** Dispatching rules, WIP caps, and incident preemption criteria

**Route sheet**

- **Trigger & batching:** Start event or schedule, Queue dispatching rule, and batch size per run
- **Cell & locking:** Assigned cell—or dynamic per-item cell lock—and multi-cell conflict rule
- **Process segments:** ISA-95 resource requirements per process: personnel class (human or model tier), equipment class, and material scope
- **Kit & setup (SMED):** Pre-assembled context kit, pre-warmed environment, and minimal toolset loaded at run start
- **Schedule & handoff:** Operating window (active vs. lights-out), release rate, and downstream Queue or chain triggered on completion

**Control plan**

- **Inspection & timing:** Checks required, independent reviewer (SoD or compensating control), in-line vs. off-line chain, and ISO 2859-1 switching state
- **Hold points:** Mandatory release gates (irreversible actions, external inputs, compliance checks) and release authority
- **Reaction plan (Andon):** Fault conditions that pause runs or chains, escalation target, and rollback procedure
- **Provenance & lot logs:** How each process tags provenance and records run ID, model version, chain revision, and governing intent
- **Records & retention:** Compliance evidence retained and retention window required by Obligations

## ISA-88 recipe binding

[ISA-88](https://www.hallam-ics.com/hubfs/Gated_Content/Guide-Introduction_to_Batch_Processing_With_S88-Hallam-ICS.pdf) separates process logic from plant equipment across four recipe levels so one logical chain can be bound cleanly to different teams, cells, and hardware.

1. **General recipe:** A Layer 1 process chain: processes, areas, and ordering, independent of any organization or hardware
2. **Site recipe:** The chain adapted to your Playbook: authority, obligations, provenance granularity, and ratification rules (still cell-independent)
3. **Master recipe:** The chain bound to a cell with its route sheet and control plan: qualified personnel/model classes, equipment classes, and checks
4. **Control recipe:** One concrete execution: this Queue item, this commit, this model version, and this assigned machine

## ISA-95 operations coverage

ISA-95 Part 3 divides plant operations into four categories. A factory that only plans Production accumulates uninspected defects, stale dependencies, and Queue rot.

| Category | Role | Example |
|---|---|---|
| Production | Delivers changes to product intent and implementation | Features, Fixes, Specs, Decisions |
| Quality | Verifies what is true against what should be true | Tests, off-line Reviews, Audit checks |
| Maintenance | Keeps infrastructure, tooling, and dependencies healthy | Dependencies upgrades, Builds and releases, Tools/scripts |
| Inventory | Manages queued work, kitting, and recorded knowledge | Queue Triage, kitting, closing completed items, Docs |

## Factory planning and optimization chains

Fitting operations patterns to a real business requires judgment rather than static formulas, so agents run it as standard Toroid chains: one plans the factory, and the other resolves its active constraint.

### Process planning agent

Turns a general Layer 1 chain and your factory inputs into Playbook settings, a route sheet, and a control plan.

**Trigger:** new chain, change to factory inputs, or measured assumption

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Playbook | Load the general chain, existing Playbook, and recorded factory inputs |
| Add | Queue | If inputs are missing, list them for a human Decide. Ends the chain |
| Observe | Queue, Audit, Functional code | Measure arrival rates, commit co-change clusters (cells and monuments), run history, and available capacity |
| Ponder, Predict | Playbook | Match operations patterns, walk a sample item through the chain, and run rough-cut capacity planning (RCCP) |
| Decide | Playbook | Human: spend past agreements, authority shifts, looser checks, ratified rules, or irreversible changes. Agent: remaining settings (mark unmeasured values as assumptions) |
| Add, Revise | Playbook | Write shared Playbook settings, route sheet, and control plan, citing the input and pattern behind each |
| Add | Queue | Prerequisite work (e.g., splitting a monument) and testable predictions to verify assumptions |
| Observe | Playbook | Read the written Playbook, route sheet, and control plan |
| Review | Playbook, Decisions | Confirm all fields are complete, no Layer 1 bound or hard rule is broken, and flag any uncovered ISA-95 operation kind |

### Constraint agent

Executes the Theory of Constraints five focusing steps across runs: identify, exploit, subordinate, elevate, and repeat.

**Trigger:** schedule, missed goal, or trial checkpoint

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Playbook, Queue | Load priority goals, active Playbook settings, and any open optimization trial |
| Observe | Queue, Audit | Measure value-stream cycle times, queue waits, and defect rates; identify the active constraint |
| Review | Decisions, Playbook, Queue, Audit | Verify any open trial against its prediction and check whether priority goals are met |
| Revert, Revise | Playbook, Queue | Revert a failed trial or close the item if goals are met. Ends the chain |
| Ponder, Predict | Playbook | Propose one change in TOC order: exploit the constraint, subordinate other chains to it, or elevate capacity last |
| Decide | Playbook | Human: spend past agreements, authority shifts, looser checks, ratified rules, or irreversible changes. Agent: one bounded change |
| Revise | Playbook | Apply the single change, retaining the prior version for rollback |
| Add | Queue | Record the testable prediction and sample size to check on a later run |
