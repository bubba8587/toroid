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

## Better than taking work as it comes

Operations has methods with math behind them, not just vocabulary. Under the right conditions they beat working in whatever order things turn up, and you can say by how much. They’re about queues, batches and variation, so they apply to agents too.

- **Cap work in progress.** Once Review is full, starting more agents finishes nothing sooner. It only makes every item take longer. Set a limit, and start something new when something else finishes. *Little’s law, behind JIT and kanban. Finish 5 items a day with 10 open and each takes 2 days. With 40 open, each takes 8.*
- **Leave slack where people decide.** Work arrives unevenly, so waits climb steeply as someone gets close to fully booked. Idle agents are cheap. A queue in front of the one person who can approve is not. *Queueing theory. At 50% busy, the average wait is as long as one review. At 80% it’s 4 reviews, at 90% it’s 9.*
- **Rank by urgency per hour.** When one person or machine is the limit, divide what a day’s delay costs by how long the work takes, and do the highest first. For a fixed list, no other order costs less in total. *Smith’s rule, from scheduling. An 8-hour feature and a 1-hour fix, equally urgent: 17 hours of waiting with the feature first, 10 with the fix first.*
- **Cut setup, then batch size.** The best batch size depends on what it costs to start one. Trim what an agent loads at startup and smaller runs become worth it. They come back sooner and are easier to Review. *SMED and economic order quantity, behind lean’s small batches. Cut setup cost to a quarter and the best batch is half the size.*
- **Don’t chase noise.** Runs vary even when nothing has changed. Rewriting the prompt after every bad one adds variation. Learn the normal range first, then act on results outside it or on a steady drift. *Control charts, the base of Six Sigma. Correct a stable process after every result and its variance doubles.*
- **Share one line.** If any runner can take any job, feed them all from one queue, so none sits idle while another backs up. File cells are the exception, since two runs can’t edit the same file. *Queueing theory. Four runners at 80% busy: a shared line cuts the average wait from 4 jobs to 0.75.*

The waiting times assume random arrivals and uneven job sizes, and real work is messier. Use the numbers to pick a direction, then check it against your own run logs.

## Implementing Toroid for your business

Following [ISA-88](https://en.wikipedia.org/wiki/ISA-88), logical chains stay separate from your org chart, hardware and budgets. The same chain runs in a solo shop or a regulated company by changing its Playbook configuration.

- **Map your inputs into the Playbook.** Start from what you have and what you must meet: people and authority, owned and cloud computers, spend agreements, obligations, work cadence and business priorities. Those inputs set your file cells, computer and model schedules, hold points and Segregation of Duties.
- **Cover all four operations from ISA-95 Part 3.** Balance chains across Production (features, fixes, Specs), Quality (off-line Tests, independent Review and Audit), Maintenance (Dependencies, Builds and releases, Tools/scripts and mistake-proofing), and Inventory (Queue Triage, context preparation and Docs).
- **Make the work observable.** Ad-hoc AI coding is hard to improve because there are no set steps to compare. Toroid doesn’t measure anything itself, but it gives each step a name. If you log timings, rework and spend against those names, your Audit can compare runs and add what it finds to the Queue.

Use the [Setup guide](setup.md) to list your inputs, group your repository into file cells and draft your Playbook.

## What to aim for

- **Parallel work with fewer conflicts.** Grouping files into cells lets agents work in parallel without colliding on the same files.
- **Better use of fixed capacity.** Using owned computers and flat-rate plans before metered APIs, matching model size to step difficulty and keeping startup context small can cut avoidable spend.
- **Faster feedback without skipping safeguards.** Off-line checks keep daily work moving past slow test suites, while inline hold points still guard releases, live data and compliance.
- **Improvements that stick.** Turning root-cause fixes into Tests, hooks and Playbook rules makes the same failure less likely in future runs.
