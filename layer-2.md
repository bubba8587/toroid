# The factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

The areas, processes and hard rules above are the logical model. Running a factory means mapping them onto your people, computers, budgets and obligations so you can run, measure and improve the work.

## Scarce resources

Six scarce resources limit a software factory: material (files), equipment (computers) and personnel (attention) from [ISA-95](https://en.wikipedia.org/wiki/ANSI/ISA-95), plus context, money and time.

- **Files.** Only one process can edit a file at a time. Parallel runs on separate copies still meet at one merge.
- **Computers.** AI agents, builds, test suites and running programs are limited by the local hardware you own and the cloud runners you rent.
- **Attention.** Human attention is fixed by your team’s size and hours, especially for judgment, sign-off and anything only a person may Decide or Ratify.
- **Context.** One agent run holds only so much working memory before costs climb and accuracy drops.
- **Money.** Spend across tokens, cloud compute, dependencies and staff. Fixed capacity (owned hardware, flat-rate plans) is already paid for; metered usage runs up to a cap.
- **Time.** Wall-clock time from request to delivery, including execution, queue waits and approvals.

## Where software differs from a physical plant

- **Pre-release rework is cheap.** A bad physical part is scrapped; bad code is patched. Until code ships or touches live data, catching a bug a step later costs little more than catching it inline. Save inline hold points for irreversible or regulated steps, and run slower Tests and Reviews off-line.
- **Agent capacity scales on demand.** Physical plants staff fixed shifts, so idle operators are waste. Idle agents cost nothing. Optimize for human attention, owned computers and flat-rate quotas, and run agents in parallel wherever their files don’t overlap.

## Implementing Toroid for your business

Following [ISA-88](https://en.wikipedia.org/wiki/ISA-88), logical chains stay separate from your org chart, hardware and budgets. The same chain runs in a solo shop or a regulated company by changing its Playbook configuration.

- **Map your inputs into the Playbook.** Start from what you have and what you must meet: people and authority, owned and cloud computers, spend agreements, obligations, work cadence and business priorities. Those inputs set your file cells, computer and model schedules, hold points and Segregation of Duties.
- **Cover all four operations from ISA-95 Part 3.** Balance chains across Production (features, fixes, Specs), Quality (off-line Tests, independent Review and Audit), Maintenance (Dependencies, Builds and releases, Tools/scripts and mistake-proofing), and Inventory (Queue Triage, context preparation and Docs).
- **Make the work observable.** Ad-hoc AI coding is hard to improve because there are no set steps to compare. Toroid doesn’t measure anything itself, but it gives each step a name. If you log timings, rework and spend against those names, your Audit can compare runs and add what it finds to the Queue.

Use the [Setup guide](setup.md) to list your inputs, group your repository into file cells and draft your Playbook.

## What this enables

- **Parallel work with fewer conflicts.** Grouping files into cells lets agents work in parallel without colliding on the same files.
- **Better use of fixed capacity.** Using owned computers and flat-rate plans before metered APIs, matching model size to step difficulty and keeping startup context small cut avoidable spend.
- **Faster feedback without skipping safeguards.** Off-line checks keep daily work moving past slow test suites, while inline hold points still guard releases, live data and compliance.
- **Improvements that stick.** Turning root-cause fixes into Tests, hooks and Playbook rules keeps future runs from hitting the same failure twice.
