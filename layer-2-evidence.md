# The factory: evidence and sources

*Companion notes for [The factory](layer-2.md). Agent-made and unratified.*

## Sources

Because the published ISO/ISA standards are paywalled, this section relies on public technical summaries and reference specifications. **Verify against the published standards before ratifying.**

| Concept | Source |
|---|---|
| Six scarce resources (files, computers, attention, context, money, time) | Project author |
| Resource model (material, equipment, physical assets, personnel) and Part 3 four operations (production, quality, maintenance, inventory) | [ISA-95 / IEC 62264](https://en.wikipedia.org/wiki/ANSI/ISA-95) |
| Separating logical recipes from site/hardware configuration | [ISA-88 / IEC 61512](https://en.wikipedia.org/wiki/ISA-88) |
| Continuous improvement and constraint analysis | [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints), [DMAIC](https://en.wikipedia.org/wiki/DMAIC) |
| Monuments, startup reduction (SMED), mistake-proofing (poka-yoke), Kaizen | [Monument](https://www.lean.org/lexicon-terms/monument/), [SMED](https://www.lean.org/lexicon-terms/single-minute-exchange-of-die/), [Error-proofing](https://www.lean.org/lexicon-terms/error-proofing/) |
| File-ownership cells, pull buffers, and kitting | [Cellular manufacturing](https://en.wikipedia.org/wiki/Cellular_manufacturing), [Kanban](https://en.wikipedia.org/wiki/Kanban) |
| Fixed vs. metered capacity, finite-capacity scheduling, lights-out runs | [Base load](https://en.wikipedia.org/wiki/Base_load), [Finite-capacity scheduling](https://www.ifm.eng.cam.ac.uk/research/dstools/finite-capacity-scheduling/), [Lights-out manufacturing](https://en.wikipedia.org/wiki/Lights_out_(manufacturing)) |
| Independent approval and solo compensating controls | [Separation of duties](https://en.wikipedia.org/wiki/Separation_of_duties), [Compensating controls](https://cfo.ufl.edu/procedures-training-resources/internal-controls/compensating-controls/) |
| Risk-weighted verification, mandatory gates, off-line checks, and adaptive inspection | [FMEA](https://asq.org/quality-resources/fmea), [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/), [Off-line inspection](https://roboflow.com/blog/inline-vs-offline-inspection), [ISO 2859-1:2026](https://www.iso.org/standard/2859-1) |

## Trials

- **Setup guide trial (Solenoid, 2026-12-28):** Running the starter prompt with a fresh agent inside [Solenoid](https://github.com/bubba8587/solenoid) surfaced eight concrete improvements—closing the improvement loop after logging, adding direct URLs to Toroid’s files, tightening the “same base chain” and test-gate wording, clarifying `Ratify` vs. release approval, keeping raw run logs out of `Queue`/`Audit`, enforcing Hard Rule 1 provenance labels and per-process rules on drafted Playbooks, clarifying how to find monuments and cells, and grounding the expected outcomes—all incorporated into the current draft.
- Earlier paper trials of prior drafts remain in git history. Production telemetry from full live rollouts will be added as projects adopt the guide.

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
| Context degradation | A single run asked to triage and verify 249 items skipped entire sections. |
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

## Open questions for the core framework

1. **Stale observations:** If a chain mutates an artifact it already Observed, must it run a fresh Observe before a subsequent Prove?
2. **Partial learning:** How should a Prove represent checking only a subset of items in scope?
3. **Playbook Search rank:** Decisions, Specs, and UX/User Flow are named as intent areas; where does Playbook sit in Search provenance ranking?
4. **Paraphrased human intent:** When an agent records “the author decided X” without human ratification, should Search rank it as unratified agent intent?
