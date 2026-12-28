# Layer 2: the floor

*Draft, 2026-12-28. Agent-made and unratified. Nothing in `framework.json` or on the site has changed.*

Toroid’s first layer is logic: what each area owns, what each process does and needs, and who made what. It would hold with unlimited workers and nothing in short supply.

A real factory has a floor. Things take up room, cost something and get in each other’s way. The second layer covers what the logic runs into.

**Where a rule belongs:**

| Layer | Test | Example |
|---|---|---|
| 1. Logic | True even if nothing were scarce | Learn processes change nothing |
| 2. Floor | True wherever something is scarce | Work that changes the same file has to take turns |
| Your Playbook | Changes with your people, tools or budget | 25 items to a batch |

## Four scarce things

| | How it runs short | What that means |
|---|---|---|
| **Files** | They’re *held*: two runs can’t both change one | Reading is free. Changing takes a turn |
| **Context** | It’s *carried*: an agent pays again, every turn, for everything it has read | The longer a run gets, the more each step costs |
| **Attention** | It *queues*: people can’t be copied | Anything waiting on a human waits in one line |
| **Machines** | They’re *occupied*: builds and tests take real time | Slow steps hold up whoever runs them |

## What each domain takes

This follows from the first layer.

| Domain | Files | Context | Attention |
|---|---|---|---|
| **Learn** | Holds none, so any number can run at once | The most, since it’s all reading | None |
| **Choose** | Holds none | Little | All of it, when the Decide is human |
| **Balance, Refine** | Hold what they change until it’s merged | Some | Whatever Review a human does |

## Floor rules

### Laying out the floor

1. **Learn side by side, change in turn.** Two chains get in each other’s way only where one changes an area the other Learns from or changes.
2. **One holder per file.** Whoever changes a file holds it until the work is merged.
3. **Draw lines around files, not topics.** A line is a set of files one worker can have to itself. Give each line its own queue.
4. **Build shared parts once, at assembly.** Anything generated from everyone’s work is made when the work is merged, never by each run.

### Sizing the work

5. **One chain, one job.** A chain with two jobs skimps on one of them.
6. **Size the batch between two costs.** Too small, and setup is most of the bill. Too big, and the run pays to carry everything it has read.
7. **Cut setup first.** Give each chain only the tools and instructions it needs. Cheaper setup makes smaller batches worthwhile.
8. **A script before an agent.** If a program can do the Observe, it should, and it should be able to end the chain.

### Protecting the narrowest point

9. **Find what everything waits on, and work around it.** When it moves, start over. For a solo project it’s usually the human.
10. **Spend agents to save attention.** A question reaches a human with what was tried, the options and a lean, and only when recorded intent doesn’t already answer it.
11. **Pull questions, don’t push them.** Ask when some work needs the answer. A long list of open questions is stock nobody ordered.

### Keeping quality in

12. **Nobody grades their own work.** Keep the areas that judge apart from the areas being judged, so whoever changes the code can’t change its tests.
13. **Make the wrong move impossible, not forbidden.** A limit that’s only written down is a suggestion.
14. **Stop the line for a break.** Fix it before anything new starts on that line.
15. **Measure every run:** items, time, cost, and how much of it had to be undone later.

**Human in the loop is a setting, not a different chain.** The steps stay the same. What changes is who holds each Decide and Review, and every one a human holds is a place work can queue.

## The factory analogy

| Factory idea | Floor rule |
|---|---|
| [Theory of Constraints](https://leanproduction.com/theory-of-constraints): the slowest point sets the pace | 9 |
| [SMED](https://leanproduction.com/smed): faster changeovers make small batches practical | 6, 7 |
| [Batch size](https://www.informit.com/articles/article.aspx?p=2928185&seqNum=6): balance the cost of a batch against the cost of waiting | 6 |
| [Just-in-time and kanban](https://www.wikipedia.org/wiki/Kanban): pull work when it’s needed, and cap what’s in progress | 11 |
| [Poka-yoke](https://mag.toyota.co.uk/poka-yoke/): design the mistake out | 13 |
| [Jidoka](https://mag.toyota.co.uk/jidoka-toyota-production-system/): stop when something’s wrong | 14 |
| [Rolled throughput yield](https://en.wikipedia.org/wiki/Rolled_throughput_yield): the odds of each step multiply | 5, 15 |

**Where it breaks:**

- **Material is free to copy.** Ten runs can work from the same original, which is why Learn scales and a physical inspection station doesn’t.
- **Workers forget.** Nobody gets better at the job by doing it. Only a better chain or Playbook carries over.
- **Holding costs the worker, not the warehouse.** Context gets more expensive the longer a run keeps it.
- **Most mistakes can be reverted.** The expensive ones are those nobody notices.

## Questions this raises for layer 1

Using the framework turned these up. They’re logic, so they belong in the first layer.

1. **Does learning go stale?** If a chain Observes an area and then changes it, can it still Prove against that Observe? This draft assumes not.
2. **What is partial Learning called?** A Prove that reached half its items has nothing to say about the rest. An “unproven” result would keep that from passing as “fine.”
3. **Where does the Playbook rank in a Search?** Agent intent ranks above other agent work, but only Decisions, Specs and UX/User Flow are named as intent.
4. **Whose words are a paraphrase?** “The author said X,” written by an agent, could be ranked as human or as agent.

## What this rests on

One project, one person, one day: [Solenoid](https://github.com/bubba8587/solenoid), 2026-12-28. Treat the rules as well-founded guesses until they hold somewhere else.

| Rule | What happened |
|---|---|
| 1, 3 | Of nearby commits over a month, 31% shared a file. Between the lines drawn from that, 13% did |
| 4 | One compiled file was in 22% of commits, and git can’t merge it |
| 5 | A chain that both sorted 250 items and checked if they were finished left whole sections unchecked |
| 6 | Checking 4 items cost about four times as much per item as checking 18, though the items differed too |
| 7 | An agent with only its chain’s tools started at 16,000 tokens. A general one started at 62,000 |
| 8 | A script cut 249 items to 50 worth checking, and kept all 3 that were known to be finished |
| 9 | Fixing one narrow point exposed the next: the queue, then the compiled file |

The other rules are in use there, or planned, with no result to show yet.
