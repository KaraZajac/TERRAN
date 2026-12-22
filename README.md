# TERRAN

**The Terran Charter, and the thinking, research and sources behind it.**

The Charter sets out the founding principles of Terran Humanism:

- Terrans are one people, without nations.
- Every terran is owed enough to live with dignity, and no one may push the planet past its limits.
- Between that floor and that ceiling lies a safe and just space, where every terran is free to build their own utopia.

The Terran Commonwealth it describes grows by choice and in stages, never by force.

## Read it

The Charter is a small book, by Kara Zajac. This is its seventh working draft, of 21 December 2026.

| Layer | What it holds | How hard to change |
| --- | --- | --- |
| [The Foundations](CHARTER.md) | The Preamble and Parts I–V: who terrans are, the Seven Principles, the floor and the ceiling, a utopia of utopias, and how the Charter changes | Two-thirds in two votes of all terrans a year apart, with a majority in most regions |
| [The Articles of Terra](articles/README.md) | Nine short Articles on how the Commonwealth works, from the culture of enough to becoming the Commonwealth | Two votes of all terrans a year apart, each with a majority overall and in most regions; the Council of Communities may stop a change that falls short of two-thirds |
| [The Schedules](schedules/README.md) | The numbers and lists the other two layers use, with a reason and a range for each number | Safeguards as the Articles; settings by planetary act, within a range; the floor's level is raised by planetary act and lowered only by amendment |
| [The Commentary](commentary/README.md) | Why each part says what it says, and the evidence | Not binding |

What changed from draft to draft is in [CHANGELOG.md](CHANGELOG.md).

## What's here

| Path | What it holds |
| --- | --- |
| [CHARTER.md](CHARTER.md), [articles/](articles/README.md), [schedules/](schedules/README.md) | The Charter itself: the living text. |
| [commentary/](commentary/README.md) | The Charter's non-binding commentary. |
| [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) | Questions for the next draft, and what the research says about each. |
| [proposals/](proposals/README.md) | Worked designs for the next draft: a modern, efficient Terran government, isonomy with a qualified lot, and how the Commonwealth runs day to day. |
| [thoughts/](thoughts/README.md) | The reasoning: how the research became clauses, how the draft is built, where it's under strain, how things get done step by step, and what breaks under stress. |
| [research/](research/README.md) | The drafting session's research, checks on its sources, a research note for every Part, a second round on how to govern a planet, a third on isonomy and the qualified lot, and a fourth on how the Commonwealth runs. |
| [simulator/](simulator/README.md) | Plays the Charter's rules day by day, so you can test how they work and how they break. [What it found](simulator/RESULTS.md). |
| [SOURCES.md](SOURCES.md) | Every source cited, with what it supports and how it was checked. Generated. |
| [sources/](sources/README.md) | The source records behind SOURCES.md, one YAML file per research note. |
| [CHANGELOG.md](CHANGELOG.md) | The Charter's draft history. |
| [RIGHTS.md](RIGHTS.md) | What the public domain dedication covers, and what it doesn't. |

The research, thoughts, proposals and source records were written against the second draft's twelve Parts. The [changelog](CHANGELOG.md#third-working-draft--12-october-2026) has a table mapping each to its place in the third.

## Working on it

- **Change the Charter** by editing the Foundations, an Article or a Schedule, then add a line to CHANGELOG.md saying what changed and why. Article 2.5 asks for amendments to be recorded on an open, tamper-evident log; until the Commonwealth has one, this repository's history serves.
- **Change a number** in [schedules/numbers.yaml](schedules/numbers.yaml), change the linked number in the Article to match, and run `make schedules` and `make simulator`. `make check` fails if an Article shows a number its Schedule doesn't set.
- **Test a change** with `make simulate`, which plays the Charter's procedures and reports which of its purposes hold ([simulator](simulator/README.md)).
- **Add a source** to the matching file in `sources/` and cite it in a note by its id in square brackets. Then run `make sources` to validate the records and regenerate SOURCES.md. The record format is in [sources/README.md](sources/README.md).
- **Mind who checked what.** Every source record says who checked it and when. The first pass, on 10 October 2026, was machine-performed by Claude; none of it is Kara's own verification.

## License

Everything in this repository, from the Charter to the research and the tools, is dedicated to the public domain under [CC0 1.0](LICENSE). Anyone may copy, translate, adapt, adopt or enact it, without permission or credit. [RIGHTS.md](RIGHTS.md) says what CC0 does and doesn't cover.
