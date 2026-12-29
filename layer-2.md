# The factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

The areas, processes and hard rules above are the logical model. Running a factory means mapping them onto your people, computers, budgets and obligations so you can run, measure and improve the work.

## Why use Toroid?

You can run agents without any of this, and on a small project you’ll probably get away with it. As the work grows, you run into the same problems factories did, and end up inventing the same answers one failure at a time. Toroid gives you those answers up front.

| | In manufacturing | What solved it | Why Toroid |
|---|---|---|---|
| **Everyone works their own way** | Before the 1800s armories, craftsmen filed parts to fit by hand, so a broken part meant custom repair. | Gauges, interchangeable parts and standardized work gave every step one defined spec to meet. | Every agent run fills the gaps with its own guesses, and the next run takes those guesses as fact. A longer prompt can’t tell them apart. Provenance can: your decisions outrank an agent’s guess, however many guesses pile up. |
| **Work gets in its own way** | Parts crossed the whole plant between departments, and piled up at each stop. | Cellular manufacturing put everything one product needs side by side. | Put more agents on a project with no boundaries, and they edit the same files and undo each other’s work. Toroid has you draw the boundaries first, so adding agents gets more done. |
| **Changeovers take too long** | Switching a 1,000-ton stamping press at Toyota took four hours, so plants ran huge batches to make up for it. | Shigeo Shingo’s Single-Minute Exchange of Die cut that changeover to three minutes by moving setup work outside the run, making small batches practical. | An agent has to read its way into every job, and most projects leave it to guess what to read. It loads too much and loses focus, or misses the one decision that mattered. Toroid gives everything one home, so a job can go straight to what governs it. |
| **Busy isn’t the same as useful** | Keeping every machine running looked efficient, and filled warehouses with things nobody had ordered. | Kanban let each step make only what the next one asked for. | Agents make it easy to produce more than anyone asked for, and more than anyone can check. Toroid has you set what starts each agent and what it may decide alone, so your attention goes to the calls only you can make. |
| **Defects turn up at the end** | Early looms kept weaving after a thread broke, ruining whole bolts of cloth unless one worker watched every machine. | Sakichi Toyoda’s 1924 automatic loom stopped itself on a break (Jidoka), letting one operator supervise dozens of machines. | An agent that misread the job writes a test that agrees with it, so “all tests pass” proves little. Toroid keeps what is apart from what should be, and has someone else compare the two. Caught before release, the mistake costs a patch. |
| **The same mistake comes back** | Fixing one bad part did nothing about the next one. | Mistake-proofing changed the process so the error was hard to make again. | Correct an agent in chat, and the lesson is gone when the chat ends. Toroid gives it somewhere to live: a Test, a hook or a Playbook rule that later runs have to follow. |
| **Speeding up the wrong step** | Speeding up machines upstream of a plant’s bottleneck, like a shared heat-treat furnace, shipped zero extra product and buried the bottleneck in half-finished work. | The theory of constraints: find the one step that caps output, protect it, and pace everything else to it. | Agents make writing code cheap, which moves the bottleneck straight to human Review, Decide or shared CI runners. Generating ten times as many changes doesn’t ship faster; it swamps the reviewer. Toroid separates what an agent may Decide alone from what needs a human, so you pace chains to your real constraint. |
| **Nobody knows how a bad unit got made** | When a plane part or drug batch failed in the field without lot records, plants had to recall everything because nobody knew which spec revision or sign-off produced it. | Lot traceability and signed batch records tied every finished unit to its spec, material and approval. | When agents edit a codebase overnight, git blame only shows who merged the commit, not which spec governed it or whether a human ratified it. Provenance labels and ratified Decisions trace every artifact back to who authorized it. |
| **Every line is hard-wired to one plant** | Early automated plants wired product recipes directly to specific tanks and valves, so moving a product to another line meant rewriting the control program. | ISA-88 separated the logical recipe from the equipment bindings that run it. | Most agent setups tangle prompts, models, permissions and approvals into one fragile config. Toroid keeps chains logical and portable; your Playbook supplies the local bindings, so the same chain runs for a solo developer or an audited company. |

## A different kind of factory

Most skeptics hear “factory” and picture a line stamping out identical parts. Software is closer to an aerospace job shop or a batch plant, with four advantages no physical plant ever had.

- **Every job is custom.** Nobody builds the same feature twice. Neither do precision machine shops or batch plants, which is why ISA-88 and ISA-95 govern repeatable processes for unique jobs, not identical parts.
- **You don’t scrap steel.** A bad physical part goes in the bin. Bad code before release costs a patch. Push slow Tests and Review off-line, and save inline stops for what can’t be undone: releases, live data and compliance.
- **No shifts to fill.** Physical plants staff fixed shifts, so an empty station wastes payroll. Agents only run when the Queue has work, so you don’t need to keep them busy; save your limits for human attention and file locks.
- **One fix upgrades the whole floor.** Mistake-proofing a physical jig fixes one station. Turning a lesson into a Test, a hook or a Playbook rule upgrades every future run across the entire codebase at once.

## Scarce resources

Six scarce resources limit a software factory: material (files), equipment (computers) and personnel (attention) from [ISA-95](https://en.wikipedia.org/wiki/ANSI/ISA-95), plus context, money and time.

- **Files.** Only one process can edit a file at a time. Parallel runs on separate copies still meet at one merge.
- **Computers.** AI agents, builds, test suites and running programs are limited by the local hardware you own and the cloud runners you rent.
- **Attention.** Human attention is fixed by your team’s size and hours, especially for judgment, sign-off and anything only a person may Decide or Ratify.
- **Context.** One agent run holds only so much working memory before costs climb and accuracy drops.
- **Money.** Spend across tokens, cloud compute, dependencies and staff. Fixed capacity (owned hardware, flat-rate plans) is already paid for; metered usage runs up to a cap.
- **Time.** Wall-clock time from request to delivery, including execution, queue waits and approvals.

## Implementing Toroid for your business

Following [ISA-88](https://en.wikipedia.org/wiki/ISA-88), logical chains stay separate from your org chart, hardware and budgets. The same chain runs in a solo shop or a regulated company by changing its Playbook configuration.

- **Map your inputs into the Playbook.** Start from what you have and what you must meet: people and authority, owned and cloud computers, spend agreements, obligations, work cadence and business priorities. Those inputs set your file cells, computer and model schedules, hold points and Segregation of Duties.
- **Cover all four operations from ISA-95 Part 3.** Building chains across all 13 Toroid areas covers all four ISA-95 Part 3 operations (production, quality, maintenance and inventory), giving you a balanced factory instead of one that only ships features.
- **Make the work observable.** Ad-hoc AI coding is hard to improve because there are no set steps to compare. Toroid doesn’t measure anything itself, but it gives each step a name. If you log timings, rework and spend against those names, your Audit can compare runs and add what it finds to the Queue.

Use the [Setup guide](setup.md) to list your inputs, group your repository into file cells and draft your Playbook.
