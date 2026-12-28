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

- **Map your inputs into the Playbook.** Start from what you actually have and owe: people and approval authority, owned and cloud computers, token and compute spend agreements, compliance obligations, and business priorities. From those inputs you set file ownership cells—splitting shared monument files that unrelated jobs collide on—along with model and computer assignments, Segregation of Duties or compensating controls for solo operators, hold points, and finite-capacity or lights-out schedules.
- **Cover all four operations from ISA-95 Part 3.** Balance chains across Production for features, fixes, and specs; Quality for off-line Tests, independent Review, and Audit weighted by failure impact via FMEA and adjusted under ISO 2859-1 switching rules; Maintenance for Dependencies, builds, tools, and poka-yoke guardrails; and Inventory for Queue Triage, kitting context, and Docs pulled via Kanban.
- **Make software observable for continuous improvement.** Ad-hoc AI coding is a black box—you can’t apply Lean, Theory of Constraints, or DMAIC to work you can’t measure. Because every step in Toroid is a named process recorded in Queue and Audit, cycle time, wait time, rework, and spend become measurable across any repo—letting your operations toolkit act on whichever constraint actually governs your project, whether that’s test runtime, merge contention, human sign-off, or token cost.

## Why it pays off

- **Higher output without merge collisions.** Partitioning work into file cells lets parallel agents ship cleanly instead of piling up merge conflicts and unreviewed backlogs.
- **Lower cost per shipped change.** Saturating owned hardware and flat-rate plans before metered APIs, sizing models to the step, and trimming startup context via SMED and kitting cut variable spend directly.
- **Faster delivery with real guardrails.** Off-line checks keep frontline work moving while inline hold points protect releases, live data, and compliance gates.
- **Improvements that compound.** Encoding recurring root causes into tests, hooks, and the Playbook through Kaizen and poka-yoke permanently lowers rework and human review load—turning token spend into an improving operational asset.
