# Layer 2: evidence and sources

*Goes with [draft 4 of layer 2](layer-2.md). Agent-made and unratified.*

One project, one person, one day: [Solenoid](https://github.com/bubba8587/solenoid), 2026-12-28. The terms are established. Whether they hold for agents anywhere else is untested.

**Weighted tokens** count a token stored for re-reading as 1.25, a re-read one as 0.1 and a written one as 5, all beside a fresh token at 1. Prices differ. Use your own.

## The cost of a run

Predicted = 1.25 × context at the end + 0.1 × turns × (context at the start + context at the end) ÷ 2 + 5 × written.

| Run | Items | Turns | Context, start to end | Measured | Predicted | Setup | Material | Writing |
|---|---|---|---|---|---|---|---|---|
| Docs, large range | – | 14 | 61k to 306k | 724k | 735k | 22% | 65% | 13% |
| Docs, small range | – | 14 | 61k to 178k | 442k | 455k | 35% | 50% | 15% |
| Triage, first | 249 | 23 | 68k to 339k | 1,161k | 1,132k | 20% | 59% | 21% |
| Triage, second | 250 | 26 | 16k to 317k | 1,232k | 1,203k | 5% | 65% | 30% |
| Clear, charts | 18 | 13 | 63k to 195k | 475k | 482k | 32% | 53% | 15% |
| Clear, worldbuilding | 11 | 16 | 63k to 199k | 539k | 533k | 32% | 54% | 14% |
| Clear, performance | 4 | 14 | 63k to 160k | 425k | 422k | 38% | 46% | 16% |

The prices are part of both sides, so this shows that context grows steadily through a run, not that the prices are right. It needs testing on longer runs and other models.

By the same formula, starting at 16k in place of 61k to 68k would have saved the four small runs and the smaller Docs run 24% to 28%. That’s calculated, not measured.

## What else was measured

| Rule | Result |
|---|---|
| Layout: group by past work | Of nearby pairs of commits over a month, 31% shared a file. Between cells drawn from that same month, 13% did. A fair test would use the next month |
| Layout: monuments | One compiled file was in 22% of commits, and git can’t merge it |
| Lot size: quality | A run that sorted 249 items and also checked whether they were finished left whole sections unchecked |
| Preparation: setup | An agent with only its chain’s tools started at 16,000 tokens. General ones started at 61,000 to 68,000 |
| Preparation: gauge | A script cut 249 items to 50 worth checking, and kept all 3 known to be finished |
| Inspection: cost | In one long session, turns that ran tests were at most 32% of the token cost and 48% of the time spent waiting on tools. The 43 runs caught 5 real defects |
| Inspection: rework | A study of 171 software projects found no consistent sign that issues fixed later took more effort |

**Test turns are an upper bound,** since a turn that also did other work is counted whole.

## The inspection break-even, worked

A test turn cost the seven runs about 40,000 weighted tokens. At three a job, that’s 120,000. The small runs cost 425,000 to 540,000, which stands in for a repair, because no repair has been measured. That puts the break-even near one job in four, before each job’s share of the inspection run.

The first number to replace is the cost of a repair.

## Not tried yet

CONWIP, Kingman’s formula, crashing, make or buy, lot splitting, an inspection interval set by cost, and first-pass yield.

## Questions for layer 1

1. **Does learning go stale?** Layer 2 says to Observe again after a change. That may be logic, not production.
2. **What is partial Learning called?** A Prove that reached half its items says nothing about the rest. Layer 2 tags them nonconforming.
3. **Where does the Playbook rank in a Search?** Only Decisions, Specs and UX/User Flow are named as intent.
4. **Whose words are a paraphrase?** “The author said X,” written by an agent, could be ranked human or agent.

## Sources

Mostly encyclopedias, glossaries and trade articles. Check the original texts before ratifying.

- **Resources:** [renewable and nonrenewable resources](https://link.springer.com/chapter/10.1007/978-3-662-00074-8_7), [job-shop scheduling](https://www.wikipedia.com/wiki/Job-shop_problem), [lead time](https://leanconstruction.org/blog/key-definitions-cycle-time-lead-time-takt-time/), [make or buy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/make-or-buy-decisions)
- **Layout:** [production flow analysis](https://www.brainkart.com/article/Production-Flow-Analysis_6419/), [monument](https://www.lean.org/lexicon-terms/monument/), [final assembly and feeder lines](https://www.wikipedia.org/wiki/Feeder_line_(manufacturing)), [5S](https://asq.org/quality-resources/lean/five-s-tutorial)
- **Lot size:** [economic production quantity](https://en.wikipedia.org/wiki/Economic_production_quantity), [lot size and quality (Porteus, 1986)](https://pubsonline.informs.org/doi/fpi/10.1287/opre.34.1.137), [SMED](https://leanproduction.com/smed)
- **Preparation:** [kitting](https://www.ease.io/blog/kitting-in-manufacturing/), [go/no-go gauge](https://en.wikipedia.org/wiki/Go/no-go_gauge)
- **Flow:** [theory of constraints](https://leanproduction.com/theory-of-constraints), [CONWIP](https://en.wikipedia.org/wiki/CONWIP), [Kingman’s formula](https://en.wikipedia.org/wiki/Kingman%27s_formula), [crashing](https://www.pmi.org/learning/library/critical-path-management-crashing-strategy-1957)
- **Inspection:** [unpaced lines and buffers](https://www.allaboutlean.com/mixed-model-sequencing-5/), [off-line inspection](https://roboflow.com/blog/inline-vs-offline-inspection), [self-checks and successive checks](https://www.championx.com/resource-library/improving-quality-successive-checks/), [poka-yoke](https://mag.toyota.co.uk/poka-yoke/), [economic inspection interval](https://cris.iucc.ac.il/en/publications/economic-design-of-offline-inspections-for-a-batch-production-pro/), [nonconforming material](https://tulip.co/blog/material-review-board/), [reinspection after rework](https://www.law.cornell.edu/cfr/text/21/820.90), [the 171 projects](https://arxiv.org/abs/1609.04886), [Deming’s third point](https://curiouscat.com/management/deming/ceasedependanceonmassinspection)
- **Sheets and method:** [routing](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2345383.html), [control plan and reaction plan](https://aiag.org/quality/quality-core-tools/control-plan), [methods engineering](https://www.wikipedia.com/wiki/Methods_engineering), [activity-based costing](https://www.shopify.com/blog/activity-based-costing), [first-pass yield](https://en.wikipedia.org/wiki/First-pass_yield)

Used from general knowledge, with no source yet: hold point, lot splitting, subcontracted capacity, the six method study steps in that order.
