# Layer 2: production

*Draft 4, 2026-12-28. Agent-made and unratified. `framework.json` and the site are unchanged. The measurements and sources are in [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 says which processes a chain runs, over which areas, and in what order. A factory calls that a **routing**. It says nothing about what the work costs, what gets in its way or how long it waits.

Layer 2 does. It takes a routing and makes it producible: **a route sheet, a control plan and a cost.**

| | True when | Example |
|---|---|---|
| **Layer 1** | Nothing is scarce | Learn processes change nothing |
| **Layer 2** | Something is scarce | A file takes one change at a time |
| **Your Playbook** | It’s your people, tools and budget | 25 items to a lot |

Every bold term below is an established one from manufacturing or operations.

## Resources

Six things run short, in three ways.

| Resource | On a shop floor | How it’s limited |
|---|---|---|
| **Files** | A machine | **Renewable, capacity of one.** One change at a time, then it’s free again |
| **Machines** | A machine | **Renewable.** The actual computers: builds, test runs, servers |
| **Attention** | Skilled labor | **Renewable, and fixed.** Only so much a day, and it can’t be copied |
| **Context** | **Work in process** | Limited in each run, and it has a **carrying cost** |
| **Money** | The budget | **Nonrenewable.** It buys tokens, paid dependencies, reviewers and designers |
| **Time** | **Lead time** | What’s left when the others are settled: work plus waiting |

- **Agents aren’t scarce.** They’re labor you can add in seconds, limited only by the money for tokens.
- **Money can’t buy a second turn on a file.** It buys machines, tokens and **subcontracted** attention.

## What a run costs

> **Reading + carrying + writing**
>
> what it holds at the end × the price of reading
> \+ turns × what it holds on average × the price of re-reading
> \+ what it writes × the price of writing

This predicted seven measured runs to within 3%. It leaves five ways to make a run cheaper:

1. **Set up lighter.** Whatever is loaded before work starts is carried through every turn.
2. **Bring less material.** Read the part, not the whole file.
3. **Take fewer turns.** Do several things in one.
4. **Write less.** Writing costs the most per token.
5. **Split the run.** Two short runs carry less than one long one.

## What each process takes and leaves

| Process | Takes | Leaves behind |
|---|---|---|
| **Observe, Search** | Context. Observe may need a machine | Nothing changed, so any number can share a file |
| **Ponder** | Writing | Nothing changed |
| **Prove** | Context for both sides at once | Nothing changed |
| **Decide** | Attention, if it’s human | A wait, if it’s human |
| **Add** | A new file, which nobody else is waiting for | More to read |
| **Prune** | The file | Less to read |
| **Deduplicate** | Every file it merges | Less to read, but **one file where there were several** |
| **Split** | The file | **Several files where there was one** |
| **Replace, Revise** | The file | A file others may have Learned from, now out of date |

So Balance processes also rearrange the plant. Split adds capacity. Prune makes every later run cheaper. Deduplicate does both kinds of good and one kind of harm: less to carry, but a longer line for what’s left.

## Rules

### Layout

**Group files by the work that touches them, not by topic.**

- **Production flow analysis:** use the record of past work to see which files change together. Each group is a **cell**, with its own queue.
- Two chains interfere only where one changes an area the other changes or Learns from.
- A file nearly every job has to change is a **monument**. Split it, or take it out of the routing.
- What’s generated from everyone’s work belongs to **final assembly**. Make it once, at merge.

*Suggested:* **5S** the areas agents read most. Everything there is paid for on every run.

### Lot size

**A lot is as many items as one run finishes well.**

- **Economic production quantity:** a small lot wastes its setup, and a large one pays to carry its material.
- Large lots also lose quality. Once a run starts skimping, it skimps on everything after.
- Cheaper setup makes smaller lots affordable (**SMED**).

*Suggested:* **split the lot** across parallel runs when time matters more than tokens.

### Preparation

**Do everything that can be done before the run, before the run.**

- **External setup:** give each chain only the tools and instructions it uses.
- **Kitting:** hand over the files and rulings the job needs, so the run doesn’t spend context finding them.
- **Go/no-go gauge:** if a script can tell whether there’s work, run it first. A “no” should cost nothing.

### Flow

**Protect the constraint. Everything else can wait for it.**

- **Theory of constraints:** find what limits the whole, get the most from it, and expect it to move. For one person with many agents, it’s usually attention.
- **CONWIP:** cap what’s waiting on the constraint. Past the cap, stop feeding it.
- Waiting has three causes, by **Kingman’s formula**: how uneven the work is, how busy the station is, and how long each job takes. For a human, that means questions in one format, fewer of them, and each one quick to answer.
- Speeding up work that nothing waits on (**crashing** off the **critical path**) saves no time.

### Inspection

**Separate fast work from slow inspection, and let cost say how far apart.**

- Agents work at the speed of thought. Tests run at the speed of a computer, and review at the speed of a person. On an **unpaced line** each keeps its own speed, with a **buffer** of uninspected work between them.
- **Off-line inspection** has its own chain. The frontline does only a **self-check**: it compiles, and it looks right.
- The inspector didn’t do the work (**successive check**), and can’t be bypassed (**poka-yoke**).
- How often to inspect has one cheapest answer, the **economic inspection interval**. Often enough, off-line is nearly in-process.
- Whatever is changed is **reinspected**: Observe it again before Proving anything about it.
- What couldn’t be Proven is **nonconforming** until someone Decides. Tag it. Never pass it.

**Rework is cheap here.** Bad code is patched, not scrapped, so finding a defect later usually costs about the same. There are three exceptions, and each is a **hold point**, where work stops until it’s inspected:

1. Other work is about to be stacked on it.
2. A human would have to look twice.
3. It’s leaving the factory: a release, a payment, a deletion.

**Inspect off-line when**

> test turns per job × cost of a test turn
> **is more than**
> share of jobs needing repair × cost of a repair + the job’s share of the inspection run

### Staffing

**Human in the loop is staffing, not a different routing.** The steps stay the same. What changes is which stations a person works.

- Every station a human staffs is a queue. Put people where their judgment changes the result.
- **Make or buy** applies to attention too: a paid reviewer or designer is subcontracted capacity.

## The two sheets

Layer 1 gives a chain its trigger, steps, areas and config. Layer 2 adds these.

**Route sheet**

| Field | Question it answers |
|---|---|
| Cell | Which files does it hold? |
| Lot size | How many items in one run? |
| Gauge | What script says there’s work? |
| Kit | What is it handed before it starts? |
| Staffing | Which steps does a person do? |
| Standard cost | What should one item cost, in tokens and minutes? |

**Control plan**

| Field | Question it answers |
|---|---|
| Self-check | What does the run check itself? |
| Inspection | What is checked, by which chain, and how often? |
| Hold points | What must be inspected before going on? |
| Reaction plan | What happens when it fails, and who does it? |

*A real one:* a chain that removes finished items from a backlog.

| Field | First version | After measuring |
|---|---|---|
| Lot size | A section, 4 to 18 items | Up to 25 items a script picked |
| Gauge | None | A script that lists items whose code has changed |
| Kit | The whole backlog | Those items, and the changes since |
| Setup | 63,000 tokens | 16,000, with only its own tools |
| Standard cost | 26,000 to 106,000 an item | Not measured yet |
| Hold point | A second agent checks each removal | The same |

## Engineering a chain

This is **method study**, and it’s a chain of Toroid processes itself.

| Step | Process | Do |
|---|---|---|
| **Select** | Decide | Pick the chain that costs most, or that the constraint waits on |
| **Record** | Observe | Run it as it is. Charge tokens and waiting to each process and area (**activity-based costing**) |
| **Examine** | Prove | Compare it with its standard cost. Which of reading, carrying and writing is it? |
| **Develop** | Ponder, Decide | Change one field of its sheets |
| **Install** | Revise | Update the chain and the Playbook |
| **Maintain** | Observe | Measure again. Count what had to be undone (**first-pass yield**) |

`node tools/run-cost.mjs <transcript>` does the recording.

**Measurement is the arbiter.** A rule here is a place to start. When a measured run disagrees with it, the run wins.

## Where the analogy breaks

- **Material copies for free.** Any number of runs can Learn from one original.
- **There’s almost no scrap.** That’s why “cease dependence on inspection” carries over badly.
- **There’s no learning curve.** Runs forget. Only the sheets and the Playbook improve.
- **Carrying costs the worker, not the warehouse.** The same material gets dearer the longer one run holds it.
