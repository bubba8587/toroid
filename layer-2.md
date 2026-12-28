# Layer 2: the factory

*Draft: agent-made, unratified. What’s been checked: [layer-2-evidence.md](layer-2-evidence.md).*

Everything above is logic, and it’s the same for everyone. A factory is where it meets your people, machines, money and goals. An agent reads what you have and what you want, picks from established operations patterns, and drafts your Playbook and process chains.

- Layer 2 can add a process, set when it happens, say who does it, or give it to another chain by name. It can’t drop one that a bound or a hard rule needs.
- Every setting names the input behind it, and the pattern if there is one, so it can be questioned, and redone when the input changes.
- With no record to go on, take the cautious setting and mark it a guess until it’s measured.
- When inputs or patterns conflict, they rank:
    1. Obligations, authority and agreements
    2. What can’t be undone
    3. Goals, in your order

## What you bring

[ISA-95](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf), the international standard for connecting a business to its factory floor, describes a factory by its personnel, equipment and material. Each has capability that’s committed, available or unattainable. A software factory adds the agreements that supply them, and what the business wants.

| Input | What it covers | For example |
|---|---|---|
| Goals | What comes first: getting it right, speed, flexibility, cost or use of what you own | Fast fixes over low spend |
| Demand | What arrives, how often, how alike it is and what’s been promised | Daily bugs, a quarterly release |
| Obligations | What you must do, and be able to show you did | Audits, customer contracts, privacy law |
| Authority | Who is accountable for each area, and what each person may approve and spend | Org chart, approval limits, who ratifies |
| Personnel | Who does the work, in classes by what they can do. Agents count, by model | Two developers, a contract designer, a large and a small model |
| Equipment | What the work runs on, owned or rented | A laptop, a test phone, CI runners, a GPU server |
| Material | What the work is done to, and where it may go | Repositories, files, customer data, the record of past work |
| Agreements | What supplies the rest, how it’s paid for and where it stops | A flat AI subscription, metered tokens, a yearly cloud commitment |

## Patterns

Each comes from manufacturing, operations or internal control, under the name it has there.

**Layout** keeps runs out of each other’s way.

| Pattern | In a factory | In a software factory | Fits when |
|---|---|---|---|
| [Monument](https://www.lean.org/lexicon-terms/monument/) | A machine so large that everything has to queue for it. | A file that nearly every job changes. Split it, or generate it once at merge, before drawing any cells. | One file turns up in work of every kind |
| [Cellular manufacturing](https://en.wikipedia.org/wiki/Cellular_manufacturing) | Groups parts by the route they take, and gives each group its own machines and people. | Group files by which ones past work changed together. Each group is a cell, with its own queue and one run changing it at a time. | Several runs work at once |
| [Kitting](https://www.ease.io/blog/kitting-in-manufacturing/) | Gathers every part for a job before it starts. | Hand a run its item, the intent that governs it and the files it needs. It still does its own Search, only a shorter one. | Runs spend their effort finding things |

**Flow** sets when work starts, and how much at once.

| Pattern | In a factory | In a software factory | Fits when |
|---|---|---|---|
| [Drum-buffer-rope](https://en.wikipedia.org/wiki/Theory_of_constraints) | The constraint sets the pace, a buffer keeps it fed, and new work is released to match. | Start work only as fast as the slowest step takes it, with a short queue in front of that step. | Work piles up waiting for one person or machine |
| [Kanban](https://en.wikipedia.org/wiki/Kanban) | Using some is the signal to make more. | Keep a few items prepared. Taking one is the trigger to prepare the next. | One chain waits on what another prepares |
| [Single-minute exchange of die (SMED)](https://en.wikipedia.org/wiki/Single-minute_exchange_of_die) | Does setup while the last job is still running. | Get instructions, tools and environment ready before the run starts. | Runs spend a lot on starting |
| [Economic production quantity](https://en.wikipedia.org/wiki/Economic_production_quantity) | The lot size at which setup and holding cost least together. | Give a run enough items to be worth its setup, and few enough to finish well. | Items are small and alike |
| [Dispatching rules](https://en.wikipedia.org/wiki/Scheduling_(production_processes)) | Choose the next job, such as the earliest due or the shortest. | Set the order of the Queue, and what may jump it. | More is waiting than can start |

**Capacity** fits the work to what you have and how you pay for it.

| Pattern | In a factory | In a software factory | Fits when |
|---|---|---|---|
| [Rough-cut capacity planning](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/understanding-capacity-planning.html) | Checks a plan against the few resources most likely to run out. | Estimate what a week of runs needs from people, machines and token limits. | Before any plan is settled |
| [Level strategy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/aggregate-planning) | Keeps output steady, and lets stock absorb the swings. | Run at an even rate, with low-priority work ready to fill the gaps. | You pay a flat rate with a limit |
| [Chase strategy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/aggregate-planning) | Raises and lowers capacity with demand. | Start more runs and machines as work arrives, up to a spending limit. | You pay by use |
| [Base load and peak load](https://world-kinect.com/news-insights/energy/planning-peak-load-how-organizations-manage-energy-procurement) | Committed capacity carries the steady part. Flexible capacity takes the peaks. | Fill what you’ve committed to pay for before anything metered, with work that doesn’t add to the constraint’s queue. | You’ve committed to a minimum |
| [Finite-capacity scheduling](https://www.ifm.eng.cam.ac.uk/research/dstools/finite-capacity-scheduling/) | Never books a machine for more than it can do. | Keep one schedule for each shared machine, across every chain that uses it. | Several chains need the same machine |
| [Lights-out production](https://en.wikipedia.org/wiki/Lights_out_(manufacturing)) | Runs with nobody there. | Send long work that needs no person to idle hours. | A machine or a flat rate goes unused at night |
| [Make or buy](https://encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/make-or-buy-decisions) | Compares making a part with buying it. | Build it, depend on it, or pay someone to do it. | It’s outside your skills, or someone already sells it |

**Authority** sets who may do what.

| Pattern | In a factory | In a software factory | Fits when |
|---|---|---|---|
| [Delegation of authority](https://umbrex.com/resources/frameworks/organization-frameworks/delegation-of-authority-doa-framework/) | Sets who may commit the company to what, and up to what amount. | Set which Decides an agent makes, and which go to whom. | Agents Decide anything, or more than one person can |
| [Segregation of duties](https://wikipedia.com/wiki/Separation_of_duties) | Nobody both does a thing and approves it. | Whoever makes a change doesn’t Prove it, and can’t loosen the checks it has to pass. | A mistake would be costly, or an obligation asks for it |
| [Compensating controls](https://cfo.ufl.edu/procedures-training-resources/internal-controls/compensating-controls/) | Stand in where duties can’t be separated. | A fresh run does the checking, and you spot-check that. | There’s only one of you |
| [Least privilege](https://csrc.nist.gov/glossary/term/least_privilege) | Gives each person only the access the job needs. | A run gets only the files, secrets and machines its work needs. | Anything it could reach is private, or can’t be undone |

**Quality** sets how work is checked, and what happens when it fails.

| Pattern | In a factory | In a software factory | Fits when |
|---|---|---|---|
| [Failure mode and effects analysis (FMEA)](https://asq.org/quality-resources/fmea) | Ranks what could go wrong by how bad, how likely and how hard to notice. | Check by what a failure would do, not by how big the change is. | You can’t check everything equally |
| [Poka-yoke](https://en.wikipedia.org/wiki/Poka-yoke) | Makes a mistake impossible, or obvious at once. | Use a permission, a type or a hook in place of an instruction. | The same mistake keeps happening |
| [Off-line inspection](https://roboflow.com/blog/inline-vs-offline-inspection) | Inspects away from the line, so the line keeps moving. | Give tests and Reviews their own chain, run often enough to stay close behind. | Checking is slower than the work, and a defect can still be patched |
| [Hold point](https://help.aconex.com/implementation/hold-point--witness-point/) | Work can’t pass until it’s released. | Stop for a person or another chain. | It can’t be undone, or an obligation asks for it |
| [Receiving inspection](https://safetyculture.com/topics/incoming-inspection) | Checks what suppliers send before it reaches the line. | Hold a new package or version apart until it passes. | The work takes in outside code or data |
| [Switching rules](https://www.iso.org/standard/2859-1) | Tighten inspection when quality slips, and reduce it after a steady record. | Check a chain more closely after failures. A new model or a changed chain starts over. | A chain does similar work many times |
| [Andon](https://mag.toyota.co.uk/jidoka-toyota-production-system/) | Anyone can stop the line and call for help. | A failed check stops its cell, and says who’s told and what happens next. | A chain runs unattended |
| [Lot traceability](https://www.siemens.com/en-us/technology/lot-traceability/) | Follows every part back to the lot it came from. | Record which run, model and intent each change came from. | You’d have to find everything one bad run touched |

## What comes out

Your Playbook gets what every chain shares. Each chain gets a route sheet, for how its work moves, and a control plan, for how its work is checked.

**Playbook**

- **Cells:** Which files belong together, and which are split or generated first
- **Authority:** Who Decides what, who may spend how much, and who ratifies
- **Access:** What each class of agent and machine may touch, and where data may go
- **Machines:** Which are shared, and how they’re booked
- **Queue order:** What goes first, and what may jump it

**Route sheet**

- **Start:** What triggers a run, and how many items it takes
- **Cell:** Which files it holds while it works
- **Segments:** For each process, the class of personnel, equipment and material it needs. The term is ISA-95’s
- **Kit:** What’s ready before it starts
- **Schedule:** What hours it runs, and how fast work is let in

**Control plan**

- **Checks:** What’s checked, by whom and how closely
- **Hold points:** What stops until it’s released, and who releases it
- **Reaction plan:** What stops when a check fails, who’s told and what happens next
- **Provenance:** How each process labels what it makes or changes
- **Records:** What’s kept, and for how long

## From a chain to a run

[ISA-88](https://www.hallam-ics.com/hubfs/Gated_Content/Guide-Introduction_to_Batch_Processing_With_S88-Hallam-ICS.pdf), the standard for batch production, keeps a recipe apart from the equipment that runs it, so one recipe can run in many plants. A process chain goes through the same four levels.

1. **General recipe:** A chain as it’s written above: processes, areas and order. It names no one’s people or machines
2. **Site recipe:** The chain under your Playbook: your cells, authority and obligations
3. **Master recipe:** The chain with its route sheet and control plan: the classes of people, models and machines it needs
4. **Control recipe:** One run: this item, this commit, this machine

## Four kinds of operations

ISA-95 sorts a plant’s work into four kinds. A factory that only covers the first lets the rest pile up.

| Kind | What it does | For example |
|---|---|---|
| Production | Changes the product | Features, fixes, intent |
| Quality | Checks what is against what should be | Tests, Reviews, audits |
| Maintenance | Keeps what the work depends on in good order | Dependencies, builds, tools, cleanup |
| Inventory | Tracks what’s waiting and what’s stored | Triage, closing finished items, Docs |

## The chains that build the factory

Fitting patterns to a business takes judgment, so agents do it, in chains like any other. One plans the factory. The other keeps improving it.

### Process planning agent

In a factory, process planning turns a design into a route through the shop.

**Trigger:** a new chain, a change to anything you bring, or a guess that’s been measured

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Playbook | The chain being planned, and everything you bring. Lists what isn’t recorded |
| Decide | Decisions, Playbook | Human: fills in what isn’t recorded |
| Observe | Queue, Audit, Functional code | What has arrived, which files change together, what past runs took, and what’s available |
| Ponder, Predict | Playbook | Which patterns fit. Walks a real item through, and a week’s work against capacity |
| Decide | Playbook | Human: anything that spends past an agreement, moves authority, loosens a check or can’t be undone. Agent: the rest |
| Add, Revise | Playbook | The shared settings and the chain’s two sheets |
| Add | Queue | Work the plan needs first, such as splitting a monument, and the predictions to check |
| Observe | Playbook | The sheets as written |
| Review | Playbook, Decisions | Every field filled, no bound broken, and all four kinds of operations covered |

### Constraint agent

Follows the five focusing steps of the theory of constraints: identify, exploit, subordinate, elevate, repeat.

**Trigger:** schedule, or a goal being missed

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Playbook | The goal, and the settings meant to reach it |
| Observe | Queue, Audit | The value stream: how long each step takes, and how long work waits before it. Identifies the constraint, where it waits most |
| Prove | Queue, Playbook | Is the goal missed, and is the constraint why? |
| Ponder, Predict | Playbook | First exploit it: waste none of its time. Then subordinate the rest to its pace. Elevate it, by adding capacity, only after that |
| Decide | Playbook | One change. Human: anything that spends past an agreement |
| Revise | Playbook | Keeps what it replaced |
| Observe | Queue, Audit | The same measures, after enough runs to tell |
| Review | Queue, Playbook | Is the goal closer, with nothing else worse? |
| Revert | Playbook | Only if it isn’t. Either way the chain starts again, since the constraint may have moved |

## Where software isn’t a factory

- **Rework is cheap.** A bad part is scrapped. Bad code is patched, so until it’s released or touches real data, finding a defect a little later often costs little more.
- **Labor isn’t scarce.** Agents can be added in seconds. People, attention, machines, money and turns on a file can’t.
- **Material copies.** Any number of runs can learn from one original at once. Only changing it takes turns.
- **Runs don’t get better.** Workers improve with practice. Here only the Playbook and the chains do, so what a run learned has to be written into them.
