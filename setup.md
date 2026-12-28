# Toroid: Setup guide

*Draft: agent-made, unratified. Back to [Toroid](README.md) · [The factory](layer-2.md).*

Turning Toroid into a working factory takes judgment about your organization, hardware, and budgets—not a static calculator. Walk through these steps yourself, or hand this guide and your repository to an agent to interview you and draft your Playbook.

## 1. Inventory your business inputs

Record what you actually have, owe, and care about before configuring any chain. These six inputs drive every Playbook decision that follows.

| Input | What to record | Example |
|---|---|---|
| People & authority | Who owns each of the 13 areas, who may approve spending, who may Ratify Decisions and Specs, and where Segregation of Duties applies—or independent agent Review plus periodic spot-checks as a compensating control for a solo operator. | Founder owns Decisions and releases; senior engineers own Functional code and Tests |
| Computers | Every local workstation, dedicated test device, staging environment, CI runner, and cloud or GPU host—including which ones are shared and when they sit idle. | Two developer laptops, one shared iOS test phone, two CI runners, one staging database |
| Money & spend agreements | Owned hardware, flat-rate subscriptions, reserved cloud commitments, metered API accounts, rate limits, and hard monthly spend caps. | Flat-rate Pro plan for daily work; metered frontier API capped at $1,500/month |
| Obligations | Regulatory standards, customer contracts, data-residency boundaries, and audit records you must retain. | SOC 2 change control, GDPR data residency, 1-year approval logs |
| Work & cadence | What enters your Queue, how often it arrives, how much it varies, and any external SLAs or release schedules. | Daily customer bug reports, biweekly product releases, 4-hour P1 SLA |
| Business priorities | Your ranking across the five SCOR performance dimensions: reliability, responsiveness, agility, cost, and asset efficiency. | Reliability first, delivery speed second, token spend third |

## 2. Map your repository

Before running multiple agents concurrently, inspect 30 to 90 days of commit history so file ownership reflects how your codebase actually changes.

- **Find and remove monuments.** Look for shared files touched across unrelated commits—lockfiles, barrel indexes, generated schemas, or compiled bundles. Split them or generate them at merge so unrelated runs stop queuing behind one file.
- **Draw file cells.** Group files that historically change together into cells (cellular manufacturing). Give each cell its own Queue lane and allow only one mutating run per cell at a time. Define a fixed lock order for work that spans two cells.
- **Separate intent from function.** Establish where Decisions, Specs, UX/User Flow, and Playbook live versus Functional code and Tests. Consider Decision Tree Engineering (DTE) for hierarchical decisions, and keep each Revise scoped to one side at a time.

## 3. Draft your Playbook

Capture your shared operating rules in one place before turning on automated chains.

- **Provenance & ratification:** Satisfy both hard rules: set provenance granularity (default: whole-file), define who may Ratify, how ratification is recorded, and what ratification locks to agents.
- **Area owners & decision scope:** Assign an owner to each of the 13 areas. State which reversible, bounded Decides an agent may make and which must escalate to a human Queue item.
- **Cells & least privilege:** Record cell file boundaries, multi-cell lock rules, and least-privilege access—each run gets only the paths, secrets, computers, and network access its processes need.
- **Computers, models & budgets:** Put shared hardware on one finite-capacity schedule, saturate owned computers and flat-rate plans (base load) before metered APIs (peak load), route unattended work to overnight lights-out windows, and assign model tiers to match process difficulty.
- **Quality gates & fault response:** Place inline hold points on irreversible releases, live data, and compliance gates. Run slower Tests and Reviews off-line. Weight verification depth by failure impact (FMEA), tighten or pause chains on consecutive failures (ISO 2859-1 switching rules), and define what halts and who gets notified on systemic faults (Andon).

## 4. Cover all four operations

Following ISA-88, logical chains stay portable across teams and hardware; your Playbook supplies the local bindings. Following ISA-95 Part 3, build chains across all four operational categories so maintenance and quality keep pace with feature work.

- **Production.** Chains that change intent or implementation (such as Fix agent and Intent agent). Scope each Revise to one side, cite the governing decision, and add out-of-scope issues to the Queue instead of widening the run.
- **Quality.** Dedicated off-line Tests, independent Review (a separate agent and fresh context from whoever made the change), and Audit chains running often enough to stay close behind Production. Prove tests and reusable components once, then reuse them.
- **Maintenance.** Chains for Dependencies upgrades, Builds and releases, Tools/scripts, and poka-yoke hardening—turning repeat prompt corrections into static types, linters, permissions, or hooks. Ideal for overnight lights-out runs.
- **Inventory.** Chains for Queue Triage, Docs cleanup, and preparation—kitting the work item, governing Decisions/Specs, and relevant files before a run starts, and trimming startup tools (SMED) so context stays lean. Pull-trigger preparation via Kanban to keep a small buffer ready.

## 5. Same chain, two factories

Here is how the exact same Fix agent chain binds to two different businesses through the Playbook alone—without altering its logical steps.

### Solo developer

*1 laptop · flat-rate subscription · no compliance audits · speed and low spend first*

- **Cells & monuments:** 3 module cells; package lockfile regenerated at merge
- **Authority & ratification:** Agent Decides fixes within Specs; human Ratifies Decisions, Specs, and releases
- **Computers & budget:** Local laptop + flat-rate plan for daytime fixes; overnight lights-out runs for Dependencies and Docs; $0 metered API spend
- **Quality & controls:** Clean-context agent Review plus weekly human spot-checks (compensating control); fast unit tests inline, full suite off-line every 30 minutes; hold point on release

### 12-person audited B2B company

*4 engineers, 1 CTO · SOC 2 Type II · 2 CI runners, 1 staging DB · flat-rate fast model + $1,500/mo metered frontier cap · reliability first*

- **Cells & monuments:** 5 service cells; shared OpenAPI schema split per service; fixed lock order for cross-service bugs
- **Authority & ratification:** Engineers own areas; CTO Ratifies security and schema changes; Segregation of Duties enforced by repo permissions (no actor approves its own change or edits test gates)
- **Computers & budget:** Shared CI runners and staging DB on one finite-capacity schedule; flat-rate fast model runs Observe, Search, and kitting; metered frontier model runs Prove and Fix up to the monthly cap
- **Quality & controls:** Mandatory inline hold points on auth, billing, and migrations (FMEA); off-line full suite and independent Review on low-risk cells; ISO 2859-1 switching tightens review after 2 failures in 5 runs and pauses auto-merge on continued failures; run ID, model version, and intent logged for SOC 2 traceability

## 6. Instrument for continuous improvement

Log four lightweight facts in Queue and Audit on every run so Lean, Theory of Constraints, and DMAIC work on real measurements from your repository:

- Timestamps per run and per process step (queued, started, waiting, completed)
- Files touched and any merge conflicts or cell-lock waits
- Computer used, model tier, and token or compute spend
- Defect escapes, rework runs, and hold-point rejections

### Run this with an agent

Hand this starter prompt to an agent inside your repository to bootstrap your first Playbook:

```text
Read Toroid’s framework.json, layer-2.json, and setup.json.
1. Inspect the last 60 days of git log in this repository to spot monuments (files touched across unrelated commits) and co-change clusters (candidate cells).
2. Interview me for the six Step 1 business inputs: people & authority, computers, spend agreements, obligations, work cadence, and business priorities. Do not guess missing inputs.
3. Draft PLAYBOOK.md covering provenance and ratification rules, area owners, file cells, computer/model schedules, hold points, and off-line inspection—plus initial chain configurations across Production, Quality, Maintenance, and Inventory.
```
