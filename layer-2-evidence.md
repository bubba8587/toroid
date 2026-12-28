# Layer 2: evidence and sources

*Companion notes for [Layer 2](layer-2.md). Agent-made and unratified.*

## Standards

Because the published ISO/ISA standards are paywalled, Layer 2 relies on public technical summaries and companion specifications. **Verify against the published standards before ratifying Layer 2.**

| Standard | Used for | Verified via | Not checked |
|---|---|---|---|
| ISA-95 / IEC 62264 (Parts 1–2) | Resource model (personnel, equipment, physical assets, material), capability states (committed, available, unattainable), personnel qualification, process segments | [1999 public draft of Part 1](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf) for all but physical assets, which come from the [OPC UA ISA-95 companion spec](https://reference.opcfoundation.org/specs/OPC-10030/7) (OPC 10030) | Paid standard text |
| ISA-95 / IEC 62264 (Part 3) | Four operations management categories: production, quality, maintenance, inventory | [ISA Part 3 summary](https://www.isa.org/standard/isa-95-00-03) and [Wikipedia](https://en.wikipedia.org/wiki/ANSI/ISA-95) | Paid standard text |
| ISA-88 / IEC 61512 | Four-level recipe hierarchy (general, site, master, control) separating process logic from cell/equipment binding | [Hallam-ICS S88 guide](https://www.hallam-ics.com/hubfs/Gated_Content/Guide-Introduction_to_Batch_Processing_With_S88-Hallam-ICS.pdf) | Paid standard text |
| ISO 2859-1:2026 | Switching rules across normal, tightened, reduced, and discontinuation of inspection | [ISO 2859-1:2026 catalogue](https://www.iso.org/standard/2859-1) and NIST/SEMATECH e-Handbook | Paid standard text and exact switching-score tables |
| SCOR / SCOR-DS | Five core performance attributes: reliability, responsiveness, agility, cost, asset efficiency | ASCM SCOR-DS overview and summary references | Extended SCOR-DS attributes (profit, environmental, social) |

Each operations pattern links to its reference source on the site.

## Paper trials

On 2026-12-28, paper trials were run against `Process planning agent` without executing the resulting plans in production:

| Trial | Findings |
|---|---|
| [Solenoid](https://github.com/bubba8587/solenoid) bug-fixing workflow | Arrived at off-line test execution, human hold points on answer changes, and merge-time monument generation, all of which Solenoid already does. The agent had read Solenoid’s docs, so this isn’t independent confirmation. Surfaced adding an independent Review and a lighter agent. |
| 40-person regulated billing org | Rough-cut capacity planning (RCCP) identified a shared monument file and one lead’s review hours as the binding constraints; spawning more agents relieved neither. |
| 6-person B2B SaaS (post-revision trial; reported by the agent that ran it, with no record kept here) | Exposed missing fields for model-tier qualification (`Personnel qualification`), token/spend caps in the Playbook, multi-cell lock ordering, and downstream handoff triggers in the route sheet—all incorporated into this draft. |

**None of these plans have been run live yet.**

## Baseline measurements (Solenoid)

Single-project, single-day telemetry from [Solenoid](https://github.com/bubba8587/solenoid) (2026-12-28), showing that startup overhead, file contention, and inspection cost can be measured directly. **Exact numbers are project-specific and not general constants.**

**Weighted tokens** (illustrative pricing ratio): cache write = 1.25, cache read = 0.1, output = 5, uncached input = 1. Substitute your provider’s rates.

### Run cost breakdown

`Calculated = 1.25 × final_context + 0.1 × turns × (start_context + final_context) / 2 + 5 × output_tokens`

| Run | Items | Turns | Context (start → end) | Measured | Calculated | Setup | Material | Writing |
|---|---|---|---|---|---|---|---|---|
| Docs, large range | – | 14 | 61k → 306k | 724k | 735k | 22% | 65% | 13% |
| Docs, small range | – | 14 | 61k → 178k | 442k | 455k | 35% | 50% | 15% |
| Triage, first | 249 | 23 | 68k → 339k | 1,161k | 1,132k | 20% | 59% | 21% |
| Triage, second | 250 | 26 | 16k → 317k | 1,232k | 1,203k | 5% | 65% | 30% |
| Clear, charts | 18 | 13 | 63k → 195k | 475k | 482k | 32% | 53% | 15% |
| Clear, worldbuilding | 11 | 16 | 63k → 199k | 539k | 533k | 32% | 54% | 14% |
| Clear, performance | 4 | 14 | 63k → 160k | 425k | 422k | 38% | 46% | 16% |

This formula decomposes completed runs after the fact; it does not predict turn count or output volume in advance. Starting at 16k instead of 61k–68k would reduce weighted cost by 24%–28% on the smaller runs assuming identical turns, though the second Triage run still cost more overall because it took more turns and wrote more output.

### Supporting observations

| Pattern | Observation |
|---|---|
| Cellular manufacturing | 31% of adjacent commit pairs over one month shared a file; between cells drawn from the same window, 13% did (needs out-of-sample next-month validation). |
| Monument | One generated binary/compiled file appeared in 22% of commits and could not be auto-merged by git. |
| Batch sizing / context degradation | A single run asked to triage and verify 249 items skipped entire sections. |
| SMED (startup stripping) | Restricting an agent to its chain’s toolset reduced initial context from 61k–68k tokens to 16k tokens. |
| Kanban / kitting | A deterministic pre-filter narrowed 249 Queue items to 50 candidates while retaining all 3 confirmed completed items. |
| Off-line inspection | In one long session, test turns accounted for at most 32% of weighted token cost and 48% of tool wait time (upper bound: mixed turns counted whole); 43 runs caught 5 real defects. |
| Cheap rework | [Empirical study of 171 software projects](https://arxiv.org/abs/1609.04886) found no consistent increase in fix effort when defects were resolved later. |

### Off-line inspection break-even

On those seven runs, 18 test turns averaged ~20k weighted tokens each (~60k per job at 3 inline test turns). Comparing inline testing against deferred repair depends on the *incremental* cost of spawning a repair run (setup + re-learning):

| Incremental late-repair cost | Off-line inspection saves tokens when defect rate is below |
|---|---|
| < 60k | Always |
| 150k | 40% (2 in 5 jobs) |
| 425k (full small run) | 14% (1 in 7 jobs) |

Wall-clock latency favors off-line inspection even more strongly because frontline runs do not block waiting on test execution.

## Open questions for Layer 1

1. **Stale observations:** If a chain mutates an artifact it already Observed, must Layer 1 require a fresh Observe before a subsequent Prove?
2. **Partial learning:** How should Layer 1 represent a Prove that only checked a subset of items in scope?
3. **Playbook Search rank:** Layer 1 names Decisions, Specs, and UX/User Flow as intent areas; where does Playbook sit in Search provenance ranking?
4. **Paraphrased human intent:** When an agent records “the author decided X” without human ratification, should Search rank it as unratified agent intent?
