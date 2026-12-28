# Layer 2: production

*Draft 5, 2026-12-28. Agent-made and unratified. `framework.json` and the site are unchanged. Measurements and sources: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 gives a chain its processes, their order and their areas. It doesn’t say what the work costs, what gets in its way or how long it waits.

Layer 2 does. It takes that sequence and makes it producible, by adding **a route sheet, a control plan and a price**.

| | True | Example |
|---|---|---|
| **Layer 1** | Always | Learn processes change nothing |
| **Layer 2** | Wherever something is scarce | A file takes one change at a time |
| **Your Playbook** | For your people, tools and budget | 25 items to a lot |

In the rules, a bold term is an established one from manufacturing or operations. *(untried)* means no one has tested it with agents here yet.

## Resources

| Resource | In production terms | What limits it |
|---|---|---|
| **Files** | A machine that does one job at a time | **Renewable:** free again when the change is merged |
| **Computers** | **Finite capacity** work centers | **Renewable:** a build or test run occupies one |
| **Attention** | Skilled labor | **Renewable:** a day’s worth a day. It can’t be copied, only added to |
| **Context** | **Inventory** at the worker’s station | A limit in each run, and a **carrying cost** on every turn |
| **Money** | Budget | **Nonrenewable:** spent once, on tokens, dependencies or people |
| **Time** | **Lead time** | Work plus waiting, and usually more waiting |

**Agents aren’t on the list.** They’re labor that can be added in seconds, for the price of their tokens.

## What a run costs

> **Reading + carrying + writing**
>
> context at the end × price of reading  
> \+ turns × average context × price of re-reading  
> \+ tokens written × price of writing

This accounts for seven measured runs to within 3%. So there are five ways to make a run cheaper:

1. Load less before it starts. Setup is carried through every turn.
2. Bring in less material. Read the part, not the whole file.
3. Take fewer turns, and do more in each.
4. Write less. It costs the most per token.
5. Split it, when that saves more than another setup costs.

### One price for everything

Tokens, minutes and attention can’t be compared until each has a price. Your Playbook sets three:

- **Tokens:** what you pay for them.
- **Time:** the **cost of delay**, what a day later is worth to you. *(untried)*
- **Attention:** its **shadow price**, what one more hour of it would let you finish. It’s high only while people are the constraint. *(untried)*

A change to a chain is worth making when the total goes down, even if one of the three goes up.

## What each process takes and leaves

| Process | Takes | Leaves behind |
|---|---|---|
| **Observe, Search** | Context, and sometimes a computer | Nothing changed, so any number can share a file |
| **Ponder** | Writing | The same |
| **Prove** | Context, for both sides at once | The same |
| **Decide** | Attention, if it’s human | A wait, if it’s human |
| **Add** | The file, unless it’s a new one | More to read |
| **Prune** | The file | Less to read |
| **Deduplicate** | Every file it merges | Less to read, but **one file where there were several** |
| **Split** | The file | **Several files where there was one** |
| **Replace, Revise** | The file | Whatever others Learned from it, now out of date |

So Balance processes also rearrange the plant. Split adds capacity. Prune makes every later run cheaper. Deduplicate does too, at the price of a longer line for the file that’s left.

## Rules

### Layout

**Group files by the work that touches them.**

- **Production flow analysis:** find out from past work which files change together. Each group is a **cell**, with its own queue.
- Cells cut across areas. An area still owns its rules, wherever its files sit.
- Two chains get in each other’s way only where one changes a file the other changes or Learned from.
- A file nearly every job changes is a **monument**. Split it, or take it out of the sequence.
- What’s generated from everyone’s work belongs to **final assembly**. Make it once, at merge.

*Suggested:* **5S** what agents read most, since every run pays for it. *(untried)*

### Lot size

**A lot is as many items as one run finishes well.**

- **Economic production quantity:** too small wastes setup, too large pays to carry material.
- Quality usually sets a lower limit than cost does. A run with too much to do skips some of it.
- Cheaper setup makes smaller lots worthwhile (**SMED**).

*Suggested:* **split the lot** across parallel runs when time is worth more than another setup. *(untried)*

### Preparation

**Whatever can be done before the run is done before the run.**

- **Kanban:** no work starts without a signal that it’s needed. The trigger says when to look. The signal says whether there’s work, and how much. If a script can send it, a “no” costs nothing.
- **Kitting:** hand over the files and rulings the job needs, so the run doesn’t spend context finding them.
- Give each chain only its own tools and instructions.

### Flow

**Everything else follows the constraint.**

- **Theory of constraints:** find what limits the whole, get the most from it, and expect it to move. For one person with many agents, it’s usually attention.
- **Drum-buffer-rope:** keep a short queue ready for the constraint, and hold new work back while that queue is full. *(untried)*
- **Kingman’s formula:** waiting grows with how uneven the work is, how busy the station is and how long each job takes. For a person, that means questions in one format, fewer of them, each quick to answer. *(untried)*

### Inspection

**Separate fast work from slow inspection, and let price say how far apart.**

Inspection here is a Prove, and Review is one done by someone else.

- Agents work at the speed of thought, tests at the speed of a computer, review at the speed of a person. On an **unpaced line** each keeps its own speed, with a **buffer** of uninspected work between them.
- **Off-line inspection** gets its own chain. The frontline does a **self-check** and moves on.
- Make bypassing it impossible, not forbidden (**poka-yoke**).
- What couldn’t be Proven is **on hold** until it is, or until someone Decides. Tag it, and never pass it as fine.
- How often to inspect has one cheapest answer, the **economic inspection interval**. Often enough, off-line is nearly as good as in-process. *(untried)*

**Rework is cheap in software.** Bad code is patched, not scrapped. You’d pay for the patch either way, so only the *extra* cost of doing it later counts. There are three exceptions. Each is a **hold point**, where work stops until it’s inspected:

1. Other work is about to be stacked on it.
2. A human would have to look twice.
3. It can’t be undone: a release, a payment, a deletion.

**Inspect off-line when**

> what each job pays to test in-line  
> **is more than**  
> share of jobs needing repair × the extra cost of repairing later  
> \+ the job’s share of the inspection run

Work it out in tokens and in minutes, then use your prices.

### Staffing

**Where layer 1 lets a person or an agent do a step, who does it is staffing.** The sequence stays the same. Steps that layer 1 gives to a human stay human.

- Every step a person does is a queue. Put people where their judgment changes the result.
- Attention can be bought: a paid reviewer or designer is **subcontracted** capacity. *(untried)*

## The two sheets

| Route sheet | Question it answers |
|---|---|
| Cell | Which files does it hold? |
| Lot size | How many items in one run? |
| Signal | What says there’s work, and how much? |
| Kit | What is it handed before it starts? |
| Setup | How much is loaded before it does anything? |
| Staffing | Which steps does a person do? |
| Standard cost | What should one item cost? |

| Control plan | Question it answers |
|---|---|
| Self-check | What does the run check itself? |
| Inspection | What is checked, by which chain, and how often? |
| Hold points | What must be inspected before going on? |
| Reaction plan | What happens when it fails, and who does it? |

*A real one, before and after it was measured:* a chain that removes finished items from a backlog.

| Field | First version | Changed to |
|---|---|---|
| Lot size | A section, 4 to 18 items | Up to 25 items the signal lists |
| Signal | None | A script that finds items whose code has changed |
| Kit | The whole backlog | Those items, and what changed |
| Setup | 63,000 tokens | Only its own tools, expected near 16,000 |
| Standard cost | None. Items came to 26,000 to 106,000 | Set after its next run |
| Hold point | A Review of each removal | The same |

## Engineering a chain

Improving a chain is **method study**, and that’s a chain too.

| Step | Processes | Do |
|---|---|---|
| **Select** | Observe, Search, Decide | Pick the chain that costs most, or that the constraint waits on |
| **Record** | Observe | Run it as it is. Charge its cost to each process (**activity-based costing**) |
| **Examine** | Search, Prove | Compare it with its standard cost. Is it setup, material or writing? |
| **Develop** | Ponder, Decide | Choose one field of its sheets to change |
| **Install** | Revise | Change it, in the chain and the Playbook |
| **Maintain** | Observe | Measure again, including **first-pass yield**: the share of runs that needed no repair |

`node tools/run-cost.mjs <transcript>` records a run’s cost by cause, and by process if the run marks its steps.

**Measurement is the arbiter.** A rule here is where to start. When a measured run disagrees with it, the run wins.

## Where the analogy breaks

- **Material copies for free.** Any number of runs can Learn from one original.
- **There’s almost no scrap,** so “cease dependence on inspection” carries over badly.
- **There’s no learning curve.** Runs forget. Only the sheets and the Playbook improve.
- **Inventory costs the worker, not the warehouse.** The same material gets dearer the longer one run holds it.
