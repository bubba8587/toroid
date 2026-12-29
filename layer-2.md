# The factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

The areas, processes and hard rules above are the logical model. Running a factory means mapping them onto your people, computers, budgets and obligations so you can run, measure and improve the work.

## Why use Toroid?

Manufacturing has already met most of the problems that come with many machines, many hands and one product. Each of these has a counterpart in a software factory.

| | In manufacturing | What solved it | In Toroid |
|---|---|---|---|
| **Everyone works their own way** | Craftsmen fitted parts by hand, so no two products came out the same. | Interchangeable parts and standardized work gave every step one defined way to be done. | Agents don’t share your head, or each other’s. Areas hold what’s been decided, provenance says who decided it, and named processes give every run the same steps. |
| **Work gets in its own way** | Parts crossed the whole plant between departments, and piled up at each stop. | Cellular manufacturing put everything one product needs side by side. | Agents collide when they edit the same files. Group files that change together into cells, and agents can work in parallel without colliding. |
| **Changeovers take too long** | Switching a press to a new part took hours, so plants ran huge batches to make up for it. | Toyota cut changeovers from hours to minutes, which made small batches practical. | An agent’s changeover is reading: the decisions, specs and code behind a job. Structure your intent so each job loads only what governs it, and small runs become practical too. |
| **Busy isn’t the same as useful** | Keeping every machine running looked efficient, and filled warehouses with things nobody had ordered. | Kanban let each step make only what the next one asked for. | Idle agents cost nothing, so there’s no need to keep them busy. Let the Queue pull the work, and save your attention, your own computers and your flat-rate plans for what matters. |
| **Defects turn up at the end** | Final inspection found problems after they’d been built in, and the parts were scrapped. | Checks moved into each step, and any worker could call for the line to stop. | Bad code can be patched instead of scrapped, so most Tests and Reviews can run off-line without holding up work. Stop the line for what can’t be undone: releases, live data and compliance. |
| **The same mistake comes back** | Fixing one bad part did nothing about the next one. | Mistake-proofing changed the process so the error was hard to make again. | Turn the fix into a Test, a hook or a Playbook rule, and the same failure is less likely in future runs. |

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
- **Cover all four operations from ISA-95 Part 3.** Balance chains across Production (features, fixes, Specs), Quality (off-line Tests, independent Review and Audit), Maintenance (Dependencies, Builds and releases, Tools/scripts and mistake-proofing), and Inventory (Queue Triage, context preparation and Docs).
- **Make the work observable.** Ad-hoc AI coding is hard to improve because there are no set steps to compare. Toroid doesn’t measure anything itself, but it gives each step a name. If you log timings, rework and spend against those names, your Audit can compare runs and add what it finds to the Queue.

Use the [Setup guide](setup.md) to list your inputs, group your repository into file cells and draft your Playbook.
