# Layer 2: production

*Draft 6, 2026-12-28. Agent-made and unratified. `framework.json` and the site are unchanged. Sources and measurements: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 is the logic: the areas, the processes and the rules for chaining them. Everyone gets the same one.

Layer 2 turns that logic into *your* factory. You bring what you have and what you want. Established operations patterns say what follows from it. Out come your Playbook and your chains, set up on purpose instead of ad hoc.

> **What you have and want + Layer 1’s logic + proven patterns → your Playbook and chains**

## What it stands on

Factories solved this problem long ago and wrote the answers down. Layer 2 borrows from the standards instead of inventing.

| Standard | What it’s for | What Layer 2 takes from it |
|---|---|---|
| **ISA-95** (IEC 62264) | Connecting a business to its factory floor | The four parts below |
| **ISA-88** (IEC 61512) | Batch production | Keeping the recipe apart from the equipment, in four levels |
| **SCOR** | Supply chain performance | How to state a goal |
| **COSO** | Internal control | Who may approve what |
| **ISO 9001** | Quality management | What to record, and what to do with work that fails |
| **ISO 2859-1** | Inspection by sampling | How often to inspect |
| **ISO 22400, ISO 22468** | Performance indicators, value streams | How to measure a factory and see where work waits |
| **ISO 13053** (Six Sigma) | Process improvement | The improvement cycle |

Borrowing from a standard isn’t the same as conforming to it. Nothing here certifies anyone.

## The four parts

From ISA-95’s split of operations into capability, definition, schedule and performance:

| Part | Question | What you do |
|---|---|---|
| **1. Capability** | What do we have, and what do we want? | Write it down |
| **2. Definition** | How should our work be done? | Derive it from the patterns |
| **3. Schedule** | Does it fit? | Check the load against capacity |
| **4. Performance** | How did it go? | Measure, find the constraint, improve |

**Two rules hold it together:**

- **Every setting names the input and the pattern it came from.** One that can’t is ad hoc.
- **When an input changes, derive again whatever named it.** A new hire, a new contract or a faster machine changes the factory.

In the patterns, a bold term is an established one from manufacturing, operations or internal control. *Area* always means one of Toroid’s 13, not ISA-95’s use of the word.

## 1. Capability: what you bring

| Input | Write down |
|---|---|
| **Goals** | Which of SCOR’s five comes first: **reliability** (done right), **responsiveness** (done fast), **agility** (copes with change), **cost** or **assets** (what you own is well used). How good is good enough for the rest. Deadlines |
| **Demand** | The kinds of work, how often each comes, and how alike they are |
| **People** | Who, for how many hours, and what each is good at |
| **Authority** | Who is accountable for each area, who may decide what, and up to what amount |
| **Equipment** | Local and rented computers, what each can run, and who shares it |
| **Agreements** | How you pay for tokens, computers, services and contractors: flat, metered or committed, with their limits |
| **Material** | The repositories and files, and the record of past work on them |
| **Obligations** | Laws, contracts and standards you must be able to show you met |

A solo developer can fill this in on one page. A company already has most of it, in its org chart, its contracts and its budget.

## 2. Definition: what follows from it

ISA-88 keeps a recipe apart from the equipment that runs it, so one recipe can run in many plants. A chain goes through the same four levels:

| ISA-88 | Here | What it knows |
|---|---|---|
| **General recipe** | A chain in Layer 1’s terms | The processes, areas and order. Nothing about you |
| **Site recipe** | That chain, under your Playbook | Your areas, your people and who may Decide |
| **Master recipe** | That chain, with its route sheet and control plan | Your equipment, agreements and limits |
| **Control recipe** | One run | This bug, this commit, today |

So Layer 1 is the general recipe, and Layer 2 is how you get to a master recipe. Buy a new machine and only the master recipe changes. Change who’s in charge and only the site recipe does, and what’s built on it.

To derive them, find the rows below that describe you. Each names a pattern and what it sets.

### Goals and demand

| If | Use | Which sets |
|---|---|---|
| Work is varied and rarely repeats | **Job shop** | A few general chains, each started by a person |
| The same work keeps coming | **Batch** or **line** production | A chain for each kind, with its own trigger |
| Requests must be met fast, and are predictable | **Make-to-stock** | Work Triaged and prepared before anyone asks |
| Requests are one of a kind | **Make-to-order** | Nothing prepared ahead. The request is the trigger |
| Responsiveness comes first | **Fast tracking** | Start the next job before the last is inspected, where rework is cheap |
| Cost comes first | **Economic lot sizing** | Lots big enough to be worth their setup |
| Reliability comes first | **Hold points** | Work stops until it’s inspected |
| Agility comes first | **SMED** | Light setup and small lots, so a chain can change direction cheaply |

### People and authority

| If | Use | Which sets |
|---|---|---|
| Anyone might ask “who owns this?” | **RACI** | One accountable owner for each area |
| Decisions differ in size or risk | **Delegation of authority** | Which Decides an agent makes, which a person makes, and who |
| No one should approve their own work | **Segregation of duties** | The chain that changes something isn’t the chain that Proves it |
| There’s only one of you | **Compensating controls** | A separate agent Reviews, and you spot-check |
| Work piles up waiting for a person | **Drum-buffer-rope** | A short queue for them, and new work held back while it’s full |
| A skill is needed now and then | **Subcontracting** | A paid reviewer or designer, at named steps |

### Equipment and agreements

| If | Use | Which sets |
|---|---|---|
| Several chains share one computer | **Finite-capacity scheduling** | One queue for it, and an order |
| It sits idle at night | **Lights-out production** | Long unattended chains, such as full test runs, go there |
| You pay a flat rate with a limit | **Level strategy** | Steady use, with a queue of low-priority work to fill the gaps |
| You pay by use | **Chase strategy** | Spending follows the work, up to a set authority |
| You’ve committed to a minimum | **Take-or-pay** | Steady work goes there first. Only peaks go elsewhere |
| You could build it, buy it or hire it | **Make or buy** | A recorded Decide for each dependency and service |

### Material

| If | Use | Which sets |
|---|---|---|
| Agents get in each other’s way | **Production flow analysis**, then **cells** | Files grouped by which ones past work changed together, each with its own queue |
| Nearly every job changes one file | Break up the **monument** | A Split, or that file made once at merge |
| Agents spend their effort finding things | **Kitting** and **5S** | What each chain is handed, and a chain that Prunes and Deduplicates |
| A chain often finds nothing to do | **Kanban** | A cheap signal that says whether there’s work, and how much |

### Inspection

| If | Use | Which sets |
|---|---|---|
| Testing or review is slower than the work | **Off-line inspection** | Its own chain, with a buffer of uninspected work before it |
| A chain keeps passing, or starts failing | **Switching rules** (ISO 2859-1) | Normal inspection to start. Less often after a run of passes, more often after failures |
| The frontline can check something in seconds | **Self-check** | It’s part of the working chain |
| A mistake can be made impossible | **Poka-yoke** | A permission or a hook, not an instruction |
| You must show how something came to be | **Lot traceability** | Provenance recorded per item, not per file |
| Something can’t be undone | **Hold point** | A person or a separate chain releases it |
| A check fails | **Reaction plan** | What stops, who’s told and which chain fixes it |

**In software, rework is usually cheap.** Bad code is patched, not scrapped, so inspecting later is often right. Keep a hold point where it isn’t: when other work will be stacked on it, when a person would have to look twice, and when it can’t be undone.

**When two patterns pull apart, the goals decide.** Fast tracking and hold points disagree. Whichever goal comes first settles it, and the choice is a Decide with its reason.

## 3. Schedule: does it fit?

**Rough-cut capacity planning** checks a plan against the resources most likely to run out, before anyone builds it.

1. Give each chain a **bill of resources**: what one run takes.
2. Multiply by how often it runs.
3. Compare with what you have.

Layer 1’s processes already say what a chain will take:

| Processes | Mostly take | And |
|---|---|---|
| **Learn** | Tokens | Change nothing, so any number can run at once |
| **Choose** | A person, if a human Decides | Make everything after them wait |
| **Balance, Refine** | The files they change | Take turns. Split makes more files to work on, and Deduplicate fewer |

Agents themselves are rarely what runs out. They’re labor you can add in seconds, for the price of their tokens. It’s usually people, files or a shared computer.

If it doesn’t fit, in this order: **need less** (a signal, a kit, a smaller lot), **move it** (off hours, a different machine), **add more** (rent, subcontract), or **plan for less**.

## What comes out

**Your Playbook** holds what every chain shares: area owners, who may Decide what, ratification rules, cells, spending rules and reaction plans.

**Each chain** keeps Layer 1’s trigger, processes, areas and config, and gains two sheets:

| Route sheet | Comes from |
|---|---|
| **Cell:** the files it holds | Material |
| **Lot size:** how much one run takes on | Goals, agreements |
| **Signal:** what says there’s work | Demand |
| **Kit:** what it’s handed | Material |
| **Work center:** where it runs, and when | Equipment, agreements |
| **Staffing:** which steps a person does | People, authority |

| Control plan | Comes from |
|---|---|
| **Self-check:** what it checks itself | Equipment |
| **Inspection:** what’s checked, by whom and how often | Goals, equipment |
| **Hold points:** what must be released | Authority, obligations |
| **Reaction plan:** what happens on a failure | People, authority |
| **Records:** what must be kept, for how long | Obligations |

## 4. Performance: how did it go?

Improvement is a chain too. It follows Six Sigma’s **DMAIC** cycle, and it’s made of Layer 1 processes.

| Phase | Processes | Do |
|---|---|---|
| **Define** | Search, Decide | Pick the goal that’s being missed |
| **Measure** | Observe | Draw the **value stream**: each step, how long it takes and how long work waits before it |
| **Analyze** | Observe, Search, Prove | Find the **constraint**, the step everything else waits on, and why |
| **Improve** | Ponder, Decide, Revise | Change one setting. Name the pattern it came from |
| **Control** | Observe, Prove | Did it help? Keep it or Revert it. Then start again, because the constraint moves |

Pick a few indicators, each tied to a goal:

| Goal | Watch |
|---|---|
| Reliability | **First-pass yield:** the share of work that needed no repair |
| Responsiveness | **Lead time,** split into working and waiting |
| Agility | How long it takes to switch to something urgent |
| Cost | Spend for each finished item |
| Assets | How much of what you already pay for goes unused |

**When a measured result disagrees with a pattern, the result wins,** and the setting records why.

## Two factories, one chain

Both start from Layer 1’s *Fix agent*: a bug comes in, and it’s Searched, Observed, Proven, Decided, Fixed and Reviewed. The sequence is the same. The factories aren’t.

| | A solo developer | A 40-person company |
|---|---|---|
| **Goals** | Responsiveness first | Reliability first, with proof |
| **People** | One, two hours a day | Six teams, a security lead |
| **Equipment** | A laptop | A shared pool of rented computers |
| **Agreement** | A flat subscription with a limit | A yearly commitment, then metered |
| **Obligations** | None | Yearly audits |
| | | |
| **Cell** | Whole project, two or three cells | One per team |
| **Work center** | The laptop. Full tests run overnight (**lights-out**) | The committed pool first, metered at peaks (**take-or-pay**) |
| **Staffing** | Agents Decide fixes. The developer Decides only what changes the product (**delegation of authority**) | Agents Decide small fixes. The team’s owner Decides the rest (**RACI**) |
| **Inspection** | A separate agent, after the next job has started (**compensating controls, fast tracking**) | A chain the author’s team doesn’t control, before merge (**segregation of duties**) |
| **How often** | Eases off while fixes keep passing (**switching rules**) | The same, but never below what the audit needs |
| **Hold points** | Release | Merge, and anything touching customer data |
| **Records** | The commit log | Provenance for every change (**lot traceability**) |
| **Likely constraint** | The developer’s two hours | Review, at every merge |

## Where the analogy breaks

- **Material copies for free.** Any number of runs can Learn from one original.
- **There’s almost no scrap,** so “cease dependence on inspection” carries over badly.
- **Runs don’t learn from practice.** Only the Playbook and the chains get better.
- **Holding material costs the worker.** The more a run has read, the more every later step costs it.
