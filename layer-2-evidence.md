# Layer 2: evidence and sources

*Goes with [layer 2](layer-2.md). Agent-made and unratified.*

## Standards

The standards themselves are sold, so most of these come from drafts and guides. **Check each against the published text before ratifying layer 2.**

| Standard | Used for | Read | Not checked |
|---|---|---|---|
| ISA-95 (IEC 62264) | Personnel, equipment and material, their classes, committed, available and unattainable capability, process segments | A [public draft of part 1](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf), from 1999 | Later editions, which add physical assets |
| ISA-95, part 3 | Production, quality, maintenance and inventory operations | [ISA’s summary](https://www.isa.org/standard/isa-95-00-03) and [an encyclopedia](https://en.wikipedia.org/wiki/ANSI/ISA-95) | The text |
| ISA-88 (IEC 61512) | The four recipe levels | [An engineering firm’s guide](https://www.hallam-ics.com/hubfs/Gated_Content/Guide-Introduction_to_Batch_Processing_With_S88-Hallam-ICS.pdf) | The text |
| ISO 2859-1 | Switching rules | [ISO’s page](https://www.iso.org/standard/2859-1) | The thresholds. They assume a steady series of similar lots, and easing off needs approval |
| SCOR | The five kinds of goal, reworded: reliability, responsiveness, agility, cost, assets | [A summary](https://www.cio.com/article/222381/what-is-scor-a-model-for-improving-supply-chain-management.html) | The current edition, which may have more |

Each pattern links to its source on the site. Most are encyclopedias, glossaries and trade articles.

## Trials

On 2026-12-28, two agents each ran the Process planning agent on paper, using only the framework and layer 2. **Neither plan has been put to work.**

| Trial | What it showed |
|---|---|
| [Solenoid](https://github.com/bubba8587/solenoid)’s bug fixing | It arrived at tests in their own chain, a person releasing changed answers and one file made at merge, which the project already does. It would add a Review and a lighter agent |
| An invented billing company of 40 people, with audits | The capacity check found one shared file and one lead’s hours would run out first. More agents would help neither |

They also found what layer 2 lacked: a list of shared settings, a step to gather people and equipment, and a rule for having no records. All three were added after the trials, so **this version hasn’t been tried.**

## Measurements from one project

One person, one day: [Solenoid](https://github.com/bubba8587/solenoid), 2026-12-28. They show the patterns can be measured. **The numbers are that project’s, not anyone else’s.**

**Weighted tokens** count a token stored for re-reading as 1.25, a re-read one as 0.1 and a written one as 5, all beside a fresh token at 1. Prices differ. Use your own.

### The cost of a run

Calculated = 1.25 × context at the end + 0.1 × turns × (context at the start + context at the end) ÷ 2 + 5 × written.

| Run | Items | Turns | Context, start to end | Measured | Calculated | Setup | Material | Writing |
|---|---|---|---|---|---|---|---|---|
| Docs, large range | – | 14 | 61k to 306k | 724k | 735k | 22% | 65% | 13% |
| Docs, small range | – | 14 | 61k to 178k | 442k | 455k | 35% | 50% | 15% |
| Triage, first | 249 | 23 | 68k to 339k | 1,161k | 1,132k | 20% | 59% | 21% |
| Triage, second | 250 | 26 | 16k to 317k | 1,232k | 1,203k | 5% | 65% | 30% |
| Clear, charts | 18 | 13 | 63k to 195k | 475k | 482k | 32% | 53% | 15% |
| Clear, worldbuilding | 11 | 16 | 63k to 199k | 539k | 533k | 32% | 54% | 14% |
| Clear, performance | 4 | 14 | 63k to 160k | 425k | 422k | 38% | 46% | 16% |

The calculation uses each run’s own turns, final context and writing, so it explains a run after the fact. It shows that context grows steadily through a run. It can’t yet say what a new run will cost.

By the same formula, starting at 16k in place of 61k to 68k would have saved the three Clear runs and the smaller Docs run 24% to 28%. That’s calculated, not measured. In the one real comparison, the second Triage had the lighter setup and still cost more, because it took more turns and wrote more.

### What else was measured

| Rule | Result |
|---|---|
| Layout: group by past work | Of nearby pairs of commits over a month, 31% shared a file. Between cells drawn from that same month, 13% did. A fair test would use the next month |
| Layout: monuments | One compiled file was in 22% of commits, and git can’t merge it |
| Lot size: quality | A run that sorted 249 items and also checked whether they were finished left whole sections unchecked |
| Preparation: setup | An agent with only its chain’s tools started at 16,000 tokens. General ones started at 61,000 to 68,000 |
| Preparation: kanban | A script cut 249 items to 50 worth checking, and kept all 3 known to be finished |
| Inspection: cost | In one long session, turns that ran tests were at most 32% of the token cost and 48% of the time spent waiting on tools. The 43 runs caught 5 real defects |
| Inspection: rework | [A study of 171 software projects](https://arxiv.org/abs/1609.04886) found no consistent sign that issues fixed later took more effort |

**Test turns are an upper bound,** since a turn that also did other work is counted whole.

### The inspection break-even, worked

One more turn costs its re-read of the context, plus the test’s output. For the 18 test turns in the seven runs, that was about 20,000 weighted tokens. At three a job, testing in-line costs about 60,000.

What a late repair costs *extra* hasn’t been measured. A new run has to be set up and has to Learn what the first one knew.

| If the extra cost is | Off-line costs fewer tokens when |
|---|---|
| Under 60,000 | Always |
| 150,000 | Fewer than 2 jobs in 5 need repair |
| 425,000, a whole small run | Fewer than 1 job in 7 needs repair |

That’s before each job’s share of the inspection run. Minutes favor off-line more, since nobody waits. The number to measure first is the extra cost of a late repair.

## Questions for layer 1

1. **Does learning go stale?** If a chain changes what it Observed, must it Observe again before it Proves? That holds with nothing scarce, so it’s logic.
2. **What is partial Learning called?** A Prove that reached half its items says nothing about the rest. Layer 2 puts the rest on hold.
3. **Where does the Playbook rank in a Search?** Only Decisions, Specs and UX/User Flow are named as intent.
4. **Whose words are a paraphrase?** “The author said X,” written by an agent, could be ranked human or agent.

