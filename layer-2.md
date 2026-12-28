# Layer 2: the factory

*Draft: agent-made, unratified. Sources and notes: [layer-2-evidence.md](layer-2-evidence.md).*

Layer 1 sets what happens, and in what order. Layer 2 sets what that takes: six resources that are scarce, and five settings for how a chain uses them. The same chain can run in any factory. Its settings change, and it gains any step an obligation adds.

**Every setting must name the input it came from.**

An input is something you have, owe or want: a resource, an obligation or a goal. When it changes, so does the setting. With no input recorded, a setting is a guess until it’s measured.

**Meet your obligations first, then serve the constraint.**

The constraint is whatever your work waits for most: one person, one machine, one file, one budget. Speeding up anything else gains nothing until the constraint moves.

## Resources

Agents aren’t scarce. What they run on is. [ISA-95](https://xml.coverpages.org/ISA95Part1-Draft14-NIST.pdf) sorts a factory’s resources into personnel, equipment and material: here, attention and context, machines, and files. Money and time are what using them costs. Learn only reads files. Choose also waits for whoever has the authority. Balance and Refine also hold their files until they finish.

### Files

What processes work on.

- Any number of processes can read or copy a file at once. Changes to it land one at a time.
- Money can’t buy more turns.

*Suggested:* when they’re the constraint, Split the file everything waits for.

### Machines

What processes run on, owned or rented.

- Limited by hours. Idle ones can’t be saved for later.

*Suggested:* when they’re the constraint, fill idle hours, then move work to another machine, then rent one.

### Attention

What humans give.

- Includes authority: what only they may Decide, spend on or Ratify.

*Suggested:* when it’s the constraint, let agents Decide whatever can be undone, and Review work before a human sees it.

### Context

What one agent can hold at once.

- Everything a run reads stays in it, and makes each later step cost more.

*Suggested:* when it’s the constraint, hand a run only the files it needs, or divide the work between runs.

### Money

What buys tokens, machines, dependencies and human help.

- What’s paid for costs nothing more, up to its cap. What’s metered does.

*Suggested:* when it’s the constraint, use what’s paid for first, and the cheapest agent that can do each process.

### Time

What passes while work runs or waits.

- Can’t be saved or bought back.

*Suggested:* when it’s the constraint, run whatever doesn’t depend on each other side by side, and keep fast work from waiting on slow checks.

## Settings

Each chain has all five. A process inside it can have its own.

### Assignment

Sets who does each process, and on what.

- Gives only the access the process needs.

*Suggested:* segregate duties: no one approves their own change, or loosens what checks it.

### Layout

Sets which files a chain holds.

- Chains that hold the same file take turns.

*Suggested:* group files that change together into cells, each with its own line in the Queue and one run at a time.

### Release

Sets which run starts next, and when.

- On average, no faster than the constraint takes the work.

*Suggested:* keep a short buffer of ready work in front of the constraint, and none anywhere else.

### Lot size

Sets how much one run takes on.

- Must fit the attention or context of whoever does it.

*Suggested:* go larger when starting a run is costly, and smaller when others wait for its files.

### Inspection

Sets when work is checked, how closely, what a failure stops and what’s recorded.

- What can’t be undone, or needs approval, is a hold point: checked before it goes ahead.

*Suggested:* check the rest off-line, in a chain of its own, so the work doesn’t wait. Most defects in code are cheap to patch.

## The chain that sets it

### Factory agent

Sets every chain’s settings the first time, and one setting at a time after that.

**Trigger:** schedule, or a changed input

| Process | Areas | Config |
|---|---|---|
| Search | Decisions, Playbook, Queue | Goals, obligations, current settings and the last prediction |
| Observe | Playbook, Queue, Audit | Resources, and where work waits most. That’s the constraint |
| Prove | Playbook, Queue | Whether the goals are met, and the last change did what it predicted |
| Ponder, Predict | Playbook | What would get more from the constraint. Adding to it comes last |
| Decide | Playbook | Agent: what’s within its authority and can be undone |
| Add, Revise | Queue | Anything needing a human Decide. Ends the chain for that item |
| Add, Revise, Revert | Playbook | The settings, each with its input. A change that didn’t help is Reverted before another is tried |
| Review | Playbook, Decisions | All five settings, before they take effect |
| Add, Revise | Queue | Adds the new prediction, closes the last one |
