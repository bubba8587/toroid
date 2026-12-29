# Playbook (starter template)

> **Provenance:** `agent-made, unratified` — copy into your repo as `PLAYBOOK.md`, fill in the bracketed fields, and **Ratify** it before enabling automated chains.

## 1. Provenance and ratification

- **Granularity:** Whole-file (default). Each file carries a provenance header or manifest entry (`human`, `agent`, or `outside source`) plus a `ratified: true|false` flag.
- **Per-process provenance handling:**
  - `Learn` (`Observe`, `Search`, `Ponder`, `Prove`): changes nothing, including provenance.
  - `Choose` (`Decide`): records who decided; a human `Decide` (`Ratify`) may flip `ratified: true` on any artifact.
  - `Balance` & `Refine` (`Add`, `Prune`, `Deduplicate`, `Split`, `Replace`, `Revise`): new artifacts carry the maker's provenance; edited artifacts keep existing provenance and mark new content unratified unless a human `Ratify` follows.
- **Who may Ratify:** `[Named human owners, e.g. @founder, @cto]`.
- **How ratification is recorded:** `[Signed commit / PR approval with Ratified-By trailer / frontmatter update]`.
- **What ratification locks:** Ratified files in `Decisions`, `Specs`, `UX/User Flow`, and `Playbook` are locked to agents. Agents file proposed changes in `Queue` instead of editing them.
- **Search tie-breaking (within a provenance rank):** `Decisions` → `Playbook` → `[Specs → UX/User Flow → Tests → Functional code]` → `Docs` and `Queue` last.

## 2. Area owners and decision scope

| Area | Location | Owner | Agent Decide scope |
|---|---|---|---|
| Decisions | `docs/decisions/` | `[@owner]` | None (escalate to `Queue`) — or DTE Ring C+ only |
| Specs | `docs/specs/` | `[@owner]` | Unratified agent drafts only |
| UX/User Flow | `docs/flows/` | `[@owner]` | None (escalate to `Queue`) |
| Functional code | `src/` | `[@owner]` | Fixes and features within ratified `Specs` |
| Tests | `test/` | `[@owner]` | Add checks; update tests `Proven` wrong against `Specs` |
| Playbook | `PLAYBOOK.md` | `[@owner]` | Proposals in `Queue` only |
| Audit | `docs/audit/` | `[@owner]` | Reports and `Queue` findings only |
| Dependencies | `package.json` | `[@owner]` | Patch/minor updates after 7 days public; no breaking upgrades |
| Pure Visuals | `src/styles/` | `[@owner]` | `[Within design tokens / human only]` |
| Builds and releases | `.github/`, `scripts/release` | `[@owner]` | Candidate builds only; human hold point to publish |
| Tools/scripts | `tools/` | `[@owner]` | Dev/helper scripts with `Review` |
| Docs | `docs/` | `[@owner]` | Sync outdated statements to code; append run logs |
| Queue | `[issues / QUEUE.md]` | `[@owner]` | `Triage`, `Split`, `Move`, `Append` questions |

## 3. File cells, monuments and least privilege

- **Monuments (split or generate at merge):** `[e.g. package-lock.json, generated OpenAPI bundle]`
- **Cells (one editing run per cell at a time):**
  1. `cell-a`: `[paths]`
  2. `cell-b`: `[paths]`
  3. `cell-c`: `[paths]`
- **Multi-cell lock order:** Acquire cell locks in numbered order (`cell-a` → `cell-b` → `cell-c`) to prevent deadlocks.
- **Least privilege:** Each chain gets only the paths, secrets, computers, and network access its steps need. No agent holds production deploy credentials without an inline human hold point.

## 4. Computers, models and budgets

- **Business priorities (SCOR):** `[1. Reliability, 2. Responsiveness, 3. Cost, 4. Agility, 5. Asset efficiency]`
- **Shared hardware schedule:** `[e.g. 2 CI runners, 1 staging DB — serialized via CI queue]`
- **Capacity order:** Fill owned hardware and flat-rate plans first (`[plan name]`); use metered APIs (`[provider]`) only up to `$[cap]/month`.
- **Model tiers:** Fast/flat-rate model for `Observe`, `Search`, `Triage`, and preparation; frontier model for `Prove`, `Review`, `Decide`, and complex `Fix`/`Feature` runs.
- **Overnight window:** `[e.g. 00:00–06:00 local]` for `Dependencies`, `Docs`, and `Audit` chains.

## 5. Quality gates and fault response

- **Inline hold points:** Releases (a human `Decide` by `[@owner]`), live-data migrations, auth/billing changes, and compliance gates (`[e.g. SOC 2]`).
- **Off-line checks:** Full test suite every `[30 min / merge batch]` and fresh-context `Review` on low-risk cells.
- **Segregation of Duties:** An agent never `Review`s its own edits and may not weaken, skip, or delete existing `Tests` or CI checks. (Solo operator compensating control: fresh-context agent `Review` plus weekly human spot-checks.)
- **Switching rules (ISO 2859-1):** After `[2 failures in 5 runs]` in a cell, require inline `Review` on every edit; on continued failures, pause auto-merge for that cell.
- **Fault halt & notification (Andon):** On hold-point rejection, ratification breach, or budget cap hit, halt the affected chain immediately and notify `[@owner via Slack/email]`.

## 6. Active chains

Validate custom chains from a copy of the [Toroid repo](https://github.com/bubba8587/toroid) with `node tools/check-chain.mjs path/to/your-chains.json`. With no file named, it only checks Toroid’s own examples.

- **Production:** `Feature agent`, `Fix agent`, `Intent agent`
- **Quality:** `Tests agent`, `Audit agent`
- **Maintenance:** `Dependencies agent`, `Release agent`
- **Inventory:** `Triage agent`, `Docs agent`

## 7. Run logs and improvement loop

- **Run log location:** `docs/run-logs/` (kept in `Docs`, not `Queue` or `Audit`).
- **Record on every run:** timestamps per step (queued, started, waiting, completed); files touched and merge/lock waits; computer, model tier, and spend; escaped bugs, rework runs, and hold-point rejections.
- **Cadence:** Review logs `[weekly]` via the `Audit agent`: pick the single biggest bottleneck, change one Playbook setting, log a testable prediction in `Queue`, and verify after `[N]` runs (reverting if it did not help, or made something else worse).
