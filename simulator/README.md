# The Charter simulator

*Plays [The Terran Charter](../CHARTER.md) day by day · by Claude, 21 December 2026 · not binding, and not a forecast*

The simulator runs the Charter's procedures as rules a computer can follow. A petition, a pandemic or a power grab goes in, and out comes what each body does, on which day, and under which clause. It can play the third to seventh drafts, so you can see what each fix changed.

**What it found is in [RESULTS.md](RESULTS.md).**

## Use it

- **Explore.** Open [charter-simulator.html](charter-simulator.html) in any browser. It is one file and needs no server.
- **Test everything.** `make simulate` runs the tests and every experiment, then rewrites RESULTS.md and the page. It needs Node 20 or later, and no packages.
- **After changing a number** in the Schedules, run `make simulator`. `make check` fails if the simulator's numbers are out of date.

## What's in it

| File | What it holds |
| --- | --- |
| [engine.js](engine.js) | The calendar, the votes, and the Charter's procedures: making law, the review of the Court, urgent acts, emergencies, changes to the Charter, the ceiling, budgets, judges, Stewards, enforcement and the stages |
| [scenarios.js](scenarios.js) | Sixteen situations with settings to change, and the purposes each one tests |
| [experiments.js](experiments.js) | Many runs at once: panel odds, captured bodies, reviews of the Court, packed courts, clinging Stewards, and thirty-year histories |
| [options.js](options.js) | Options compared before a rule was chosen, such as who decides cases about the Court's own seats |
| [test/](test/rules.test.mjs) | Tests of the rules at their edges, and random attacks on every scenario |
| [run.mjs](run.mjs) | Runs it all and writes RESULTS.md |
| [page.html](page.html), [page.js](page.js) | The page, before it is joined into one file |
| numbers.js, results.js, charter-simulator.html, RESULTS.md | Generated: don't edit by hand |

## How it works

**The numbers are the Charter's own.** [tools/build_simulator.py](../tools/build_simulator.py) copies them from [schedules/numbers.yaml](../schedules/numbers.yaml).

**Each draft is a set of rules** in `DRAFTS`, near the top of the engine. To test an idea before proposing it, add a switch to `IDEAS`, use it where the rule would apply, and compare the results with it on and off. Clauses 3.10, 7.12 and 7.13 began that way.

**A purpose is something the Charter is for,** such as "there is always a budget". When a run defeats one, the engine records a breach. The tests fail if any run of the seventh draft does.

**Chance is repeatable.** The same seed plays the same history.

## What it can't tell you

- **It's a model.** It plays procedures step by step, but people only roughly. How many terrans support an act, how often others serve, and who acts in bad faith are inputs, and most are guesses.
- **A zero isn't proof.** It means no move the simulator knows defeats a purpose. Someone may find one it doesn't know.
- **It leaves out** persuasion, money, violence, slow changes of opinion, and nations that simply ignore the rules.
- **It encodes a reading of the text.** Where the Charter is silent it assumes, and RESULTS.md lists each assumption. A court could read a clause differently.
- **It doesn't cover every clause.** Taxes, the wealth limit, business, community courts, and most of the independent offices are outside it.
