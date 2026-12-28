# Layer 2: evidence and sources

*Companion notes for [Layer 2](layer-2.md). Agent-made and unratified.*

## Sources

The standards are paywalled, so these are public drafts and summaries. **Check them before ratifying.**

| Used for | Source |
|---|---|
| What’s scarce: files, machines, attention, context, money, time | The author |
| Sorting them into personnel, equipment and material | [ISA-95 Part 1, 1999 public draft](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf) |
| A chain apart from its settings | [ISA-88 guide](https://www.hallam-ics.com/hubfs/Gated_Content/Guide-Introduction_to_Batch_Processing_With_S88-Hallam-ICS.pdf), which keeps a recipe apart from its equipment |
| The constraint, buffers, and adding to it last | [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints) |
| Cells | [Cellular manufacturing](https://en.wikipedia.org/wiki/Cellular_manufacturing) |
| Lot size | [Economic production quantity](https://en.wikipedia.org/wiki/Economic_production_quantity) |
| Narrow access | [Least privilege](https://csrc.nist.gov/glossary/term/least_privilege) |
| No one approves their own change | [Separation of duties](https://en.wikipedia.org/wiki/Separation_of_duties) |
| Hold points | [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) |
| Checking away from the line | [Off-line inspection](https://roboflow.com/blog/inline-vs-offline-inspection) |

## Trial

On 2026-12-28, an agent used a draft of this version to set layer 1’s Fix agent for two invented factories, on paper. A solo developer’s and an audited clinic-billing company’s came out differently, each from its own inputs. Its corrections and the author’s six resources came afterward, so **this exact text hasn’t been tried, and nothing has run live.** Three trials of earlier, longer versions are in git.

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
