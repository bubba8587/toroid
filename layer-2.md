# The factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

The areas, processes, and two hard rules above define the logical building blocks. Turning them into a real operation means mapping those blocks to your people, computers, budgets, and compliance requirements—using established operations standards so your team can run the system and improve it continuously.

## Scarce resources

Six scarce resources constrain a software factory, mapping onto [ISA-95](https://en.wikipedia.org/wiki/ANSI/ISA-95)’s model of material (files), equipment (computers), and personnel (attention), alongside context, budget, and calendar time.

- **Files.** Only one process can edit a file at a time. Even when multiple runs edit copies concurrently, they still converge on a single merge.
- **Computers.** AI agents, test suites, builds, and running programs are constrained by the hardware you own locally or rent via cloud runners.
- **Attention.** Human attention is bounded by your workforce and hours in a day, especially for judgment, sign-off, and anything only a named person may Decide or Ratify.
- **Context.** A single agent run holds only so much working memory before token costs climb across turns and accuracy drops.
- **Money.** Operating budget across token agreements, cloud compute, dependencies, and staff—split between fixed capacity already paid for, like owned hardware and flat-rate plans, and metered usage up to a spend cap.
- **Time.** Calendar delivery time across active execution, queue waits, and approvals.

## Where software differs from a physical plant

- **Pre-release rework is cheap.** A defective physical part is scrapped; defective code is patched. Until code ships or touches live data, catching a defect slightly later costs little more than catching it inline—so reserve inline hold points for irreversible or regulated steps, and run slower Tests and Reviews off-line.
- **Agent capacity scales on demand with tokens.** Physical plants staff fixed shifts, so idle operators are waste. In a software factory, idle agents cost nothing—optimize for human attention, owned computers, and flat-rate quotas, and run parallel agents wherever file ownership doesn’t overlap.

## Implementing Toroid for your business

Following [ISA-88](https://en.wikipedia.org/wiki/ISA-88), logical process chains stay separate from your org chart, hardware, and budgets—the same chain runs in a solo shop or a regulated enterprise by changing how it’s configured in the Playbook.

- **Map your inputs into the Playbook.** Start from what you actually have and owe: people and approval authority, owned and cloud computers, token and compute spend agreements, compliance obligations, and business priorities. Those inputs determine your file cells, model and computer schedules, hold points, and Segregation of Duties.
- **Cover all four operations from ISA-95 Part 3.** Balance chains across Production (features, fixes, specs), Quality (off-line Tests, independent Review, and Audit), Maintenance (Dependencies, builds, tools, and poka-yoke guardrails), and Inventory (Queue Triage, context kitting, and Docs).
- **Make software observable for continuous improvement.** Ad-hoc AI coding is a black box—you can’t apply Lean, Theory of Constraints, or DMAIC to work you can’t measure. Because every step in Toroid is a named process, logging run timings, rework, and spend gives Audit real data to inspect and feeds concrete improvement items and testable predictions into the Queue.

Walk through the [Setup guide](setup.md) to inventory your inputs, map your repository into file cells, and draft your Playbook.

## What this enables

- **Parallel output with fewer merge conflicts.** Partitioning work into file cells lets concurrent agents work on separate areas without constantly colliding on the same files.
- **Better use of fixed capacity.** Saturating owned computers and flat-rate plans before metered APIs, sizing models to step difficulty, and keeping startup context small via SMED and kitting reduce unnecessary metered spend.
- **Faster feedback without skipping safeguards.** Off-line checks keep frontline work from waiting on slow test suites while inline hold points guard releases, live data, and compliance checks.
- **Reusable operational improvements.** Encoding root-cause fixes into tests, hooks, and the Playbook (Kaizen and poka-yoke) lets future runs benefit from past lessons instead of repeating the same mistakes.
