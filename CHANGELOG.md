# Changelog

The Charter's draft history, newest first. Each entry says what changed and why. The git history holds the exact wording of every version.

## Seventh working draft — 21 December 2026

Kara adopted [proposals/seventh-draft.md](proposals/seventh-draft.md), which closes three gaps the sixth draft left open. The proposal gives the options, how each was tested, and the reasons. An independent reader attacked the wording before she saw it, and again before it was adopted. The fixes from that last reading haven't been attacked in turn.

**Kara's decisions**

- **7.13 (new), The Court never judges its own case.** Judges drawn by lot, not the Court, decide cases about who may sit on it, how its judges are chosen, and reviews of its rulings.
- **5.3.** If an assembly hasn't approved a rule it called in within 90 days, a fresh panel of 200 decides.
- **9.3 and 9.4.** Stages two and three begin when any two of three offices find that enough terrans have joined. Judges drawn by lot can void a count for stage three.
- **7.12, V.4 and V.5.** 31 judges drawn by lot may review the Court's rulings against a change to the Charter. The proposal had advised waiting, because the Court's check guards the rights in V.7. The [simulator](simulator/RESULTS.md#can-a-captured-court-keep-itself-in-power) shows the gain: a change that a captured Court hates now typically takes three years, not eight.

**What goes with them**

- **7.2.** Removing a judge also takes two-thirds of fifteen judges drawn by lot, because a faction with enough seats could otherwise remove honest ones. A seat still empty after six months is filled by lot.
- **7.12, a hole in the sixth draft.** An act that would weaken a right V.7 protects faced only fifteen judges on review, so it was an easier way to take a right than changing the Charter. It now faces 31 too. If 40% of the lot-drawn judges sided with a lasting majority, a right would fall within six years [about 5% of the time](simulator/RESULTS.md#can-a-majority-take-away-a-protected-right), against 22% before.
- **V.7** now protects the review as well as the check, so no one can loosen it by changing an Article or a Schedule.
- **7.12.** An overturned Court may ask other judges about the same act only once in two years.
- **4.4.** A candidate for judge who is refused appeals to judges drawn by lot, not to the Court.
- **7.1** points to 7.13.

**The Schedules**

- **Four new safeguards:** the size of the larger review, the time before an empty seat on the Court is filled by lot, the time to challenge the choice of a judge or a count for stage three, and the time an assembly has to approve a rule it called in.

**Plainer wording**

- Nineteen long clauses in Articles 3 to 7 and 9 now open with their main rule and list the rest as labelled steps. They are meant to require exactly what they did before. An independent reader compared the versions rule by rule, and the ten places where an early rewrite had shifted the meaning were corrected.

**Corrections, 23 December 2026**

Translating the Charter turned up clauses that could be read two ways, and checking the fixes turned up gaps. Kara approved these changes:

- **9.4, the second count.** The clause didn't say when it comes, or what follows if judges void a count. It now comes a year to the day after the announcement. Stage three waits until every challenge to it is decided, for which the judges have 90 days. They can void a count only if mistakes or fraud could have changed the result, and their decision is final. If they do, it all starts again with a new announcement.
- **9.5, notice to leave.** While stage three waits for challenges, a large nation could have given notice and left as the others disarmed. Notice now outlasts the start of stage three only if it was given before the second count, and it can't be withdrawn.
- **9.8, the way out.** Fifteen judges drawn by lot, not the Court, now check every certificate, within 30 days. A captured Court could have struck out a true one, and no one could check one about the Court itself. A postponed vote counts only if it was one of all terrans, a community leaves by a free vote of its people, and one failure can't open the way out twice unless it is still going on.
- **7.13.** Others drawn the same way, not the Court, hear any claim that such judges were wrongly drawn. The Court could otherwise cancel their decisions.
- **5.1, suspending a Steward.** Each council may do it once in that Steward's term, and have only one suspended at a time. With a single suspension or a common limit, a friendly council could use it up to protect a Steward.
- **7.11, the red team.** It reviews every planetary act, as 3.4 already said, and every change to the Charter that goes to a vote, not only "major" proposals. A late or missing review never delays a vote or undoes its result.
- **3.4, late checks.** When the checks run late, any vote goes ahead and the act waits. The clause had said so only of panels, so a Court that never finished could have kept a petition off every ballot.
- **4.2, a vote held again.** The Court has 90 days to decide, or the result stands. Nothing stopped it from undoing a result years later.

The rest make the text say what it meant:

- **Articles.** The 1% in 3.1 is of all terrans of voting age, not of the million. 3.5 no longer calls an act "challenged" when it is called to a vote, since elsewhere a challenge is a claim before judges. A Steward whose term ends stays until a successor is approved or drawn by lot (5.1). Members of the Oversight Council wait five years after leaving it (5.2). When the Court can't sit, the Ombudsman council decides whether one of the three councils can't act (6.3), which the plainer wording had blurred. 9.8 applies from stage three on, not after it, since that stage never ends.
- **Commentary and Schedules.** Passages that earlier drafts had left out of date, and labels that didn't fit every clause that uses them. One safeguard is new: the time the Court has to decide whether a vote must be held again. The commentary on Article 3 now says that until 100 million terrans of voting age have joined, a petition that goes on without its assembly nearly always goes to all terrans, not to a panel.
- **Research notes, proposals and sources.** Small errors, such as two totals for the same wealth, and two proposals marked "not yet adopted" though the fifth draft took parts of them.
- **The [simulator](simulator/README.md)** plays the new rules in 3.4 and 4.2.

**Still open**

- **Three counts from one source.** The offices that count who has joined may all draw on the same identity register (4.3, 9.3).
- **A majority that lasts.** One that wins every assembly that picks judges fills most of the Court in five to eight years, whatever the rules say.
- The rest are in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

**Tools**

- The [simulator](simulator/README.md) plays the seventh draft, with two new situations: a Court that won't let go, and a law without its rules.

## Sixth working draft — 21 December 2026

The [simulator](simulator/README.md) showed that one captured body could still stop a law most terrans want. Kara approved two rules against that, and a larger founding. An independent reader then attacked the wording twice, and much of it changed.

**Kara's decisions**

- **3.10 (new), No one can bury a petition.** A petition that its assembly rejects goes to a deciding panel as it was signed.
- **7.12 (new), Reviewing the Court.** After the Court has ruled twice against the same act, judges drawn by lot from the community courts decide.
- **Ten of fifteen judges to overturn the Court (7.12),** not a simple majority, because a majority could also turn the review on an honest Court. The [simulator](simulator/RESULTS.md#can-the-second-opinion-be-abused) shows what each bar would risk.
- **Principle VII.** The Court's power to set a law aside is subject to the review in 7.12. A captured Court could otherwise claim that an Article can't touch such a ruling.
- **9.11.** The founding waits for 200,000 terrans, not 100,000. Most of them could live in one country, so none may fill more than a fifth of the founding assembly's seats.

**What the wording adds to what Kara approved**

- **Sponsors (3.1, 3.10).** An assembly could have rewritten a petition so badly that a panel would vote it down, which bars it for two years. So a petition names its sponsors before anyone signs, and goes on as signed unless they accept the assembly's draft within 30 days. If they don't, the voters decide on both texts.
- **Every way of holding a petition back (3.1, 3.3, 3.10).** The rule also covers an Agenda Council that never assigns one, and an assembly that never returns an act sent back to it. The fifth draft's deadlines covered only a first draft. The Identity and Voting Office counts signatures, which no one was named to do, and they stand if it takes over 30 days.
- **What follows a no (3.4, 3.10).** An act the Court rules against returns to whoever wrote it. A petition as signed gets one panel, not two. One that would change the Foundations or the Articles still needs the votes in Part V. Its sponsors make its case, and the Identity and Voting Office, not the assembly, words the question.
- **What counts as a ruling (7.12).** Suspending an act, striking down a rule it depends on, or undoing its vote counts as much as striking it down. Shielding a terran for reasons particular to them doesn't count, so the Court can always do that.
- **After a review (7.12).** An overturned Court can't stop the act for a new reason unless most of another fifteen judges agree. A failed review can't be repeated for two years, so no one can redraw until they win.
- **4.2.** An audit that takes over 30 days gives way to a hand count. A new vote ordered by the Court comes no later than the next voting day.
- **3.7.** An act ends when any amendment or repeal passes, not only one its assembly drafted. A petition could otherwise never repeal anything.
- **V.4 and 7.1** now point to the new clauses.

**The Schedules**

- **Six new safeguards:** the time for a petition's own steps, the time to audit a vote, the size, majority and deadline of the review in 7.12, and the most seats one country may fill in the founding assembly.

**Still open**

- **A captured Court can still block a change to the Articles or the Foundations.** The review covers acts only.
- **Rules made under a petition's law** can be called in by the assembly that opposed it, and never approved (5.3).
- **Stages two and three** start when one office announces them, with no deadline (9.3, 9.4).

**Tools**

- The [simulator](simulator/README.md) plays the sixth draft too, and tries six more ways to stop a popular law. Five of them would have beaten the fifth draft, so its [results](simulator/RESULTS.md) for that draft are worse than first reported.

## Fifth working draft — 21 December 2026

Kara adopted [proposals/fifth-draft.md](proposals/fifth-draft.md), which closes the serious failures the [stress tests](thoughts/stress-tests.md) found, with parts of the two proposals before it. The proposal gives the reasons for each change. This entry lists what changed, and what the merged text needed beyond the proposal. An independent reader checked the wording twice, and a simulation of the rules found one more hole.

**Kara's decisions**

- **The Principles** guide every terran and bind institutions in how they use their power (Part II).
- **Panel service** is a duty of a few days a year, which anyone may refuse on conscience (4.3, I.5).
- **Shares of the ceiling** are equal per person until terrans choose another rule (Part III).
- **The voting age** is 16 (3.5).

**The Foundations**

- **I.5.** A few days' panel service doesn't breach Principle III.
- **Principle IV.** A court may limit the freedom of someone who takes another's, after a hearing and only as far as protecting others requires. They no longer lose "the Charter's protection".
- **Part III.** An amendment may lower a floor level that was set too high, but never below what meets the need. The fourth draft had said that a level could never fall. Shares of the ceiling have a default, never too small to meet the floor, and are reached in 25 years.
- **V.4 and V.5.** Changes to the Charter are proposed as other proposals are, and go to two yearly voting days in a row. If the Court doesn't check one in time, the Ombudsman council does. The Council of Communities may stop a change to the Articles, unless both votes reach two-thirds.
- **V.7** protects itself, and standing, rights and the right to leave a community. "What the floor promises" replaces "the floor".
- **V.9.** Only terrans who have joined ever count in a vote. A founding assembly's regions and numbers stand until they are replaced.

**The Articles**

- **1.6** counts all gains after inflation, sold or not, averaged over five years. **1.9** gives the Commons Fund an independent board. **1.11** lets an organization spend only what terrans give it to influence votes and public decisions, with a yearly cap of $1,000 each. Going to court or asking for a permit doesn't count. **1.12** averages pay over five years.
- **2.3** names the system an isonomy, and everyone who leaves a planetary office gives a public account. **2.4** adds delivering the floor where a community fails. **2.9** lets a community make newcomers wait up to a year to vote. **2.10** lists the Council's power under V.5. **2.11 (new)** says who carries out planetary acts.
- **3.1.** A petition also reaches an assembly with 1% of terrans, if that is fewer than a million.
- **3.3 and 3.4.** The Agenda Council, the assemblies, the Court and the Guardians all have deadlines, and each deadline has a default. Assemblies choose their own experts, in public.
- **3.5.** The voting day falls on the same date each year, with 60 days' notice of each question. A delegate may join three calls a year. Ceiling acts and budgets can't be called, and take effect once approved.
- **3.6.** A boundary always has a limit. Regions are ranked by what their people consume, and the Council has 90 days to vote.
- **3.7.** Urgent acts lapse unless ratified. **3.9 (new), The budget:** the last one continues until a new one takes effect, and a budget must fund every act in force.
- **4.2.** Every vote of all terrans leaves a paper copy. Votes that were lost, forged, coerced or blocked can lead to a new vote. An attack can extend a vote by a week.
- **4.3.** Draws take terrans of voting age, pay is at least the local median, and shares of regions round up. **4.4** opens every roster to anyone who passes an open assessment, and lets a planetary act change the criteria only for Stewards. **4.5** adds the Fund's board.
- **5.1 to 5.3.** The clauses on removing Stewards agree. A council may suspend one, lots decide between approved candidates, and a rule called in needs its assembly's approval.
- **6.1 to 6.4.** Emergencies and urgent acts can't restart from the beginning, an act the Guardians flag can't be urgent, and a court must find that a council can't act.
- **7.1, 7.2 and 7.6.** The Court chooses its cases, but no one is left without a court. Judges' seats open one or two a year. Enforcement starts with help, and fines never touch the floor.
- **8.3 and 8.4.** Twenty Guardians, half drawn from certified scientists. A finding takes a majority of them, and one second decision settles it.
- **Article 9.** Ten years at most to dismantle weapons (9.2). Stage two stays once announced (9.3). Members on their way out don't count toward stage three (9.4). Leaving takes a popular vote and a year's notice, and some duties survive it (9.5). Budgets and pandemic defenses bind from the start (9.7). The Court may strike out a false certificate (9.8). Only terrans who have joined count (9.9). **9.11 (new), Founding.**

**What changed after Kara approved the wording**

The merged text had 14 problems of its own, and these corrections go beyond the proposal:

- **Missing deadlines and next steps.** The Agenda Council has 90 days to assign a proposal (3.3), the Council 90 days to vote on a ceiling act (3.6), and a question 60 days' notice (3.5). The text now says what follows a rule called in (5.3), a continuity panel's 90 days (6.3), and the Guardians' second look (8.4), and who drafts a change to the Charter (V.4).
- **7.1.** Cases against planetary bodies also start in community courts. Sending them straight to fifteen judges could have jammed the Court.
- **3.9.** A budget must fund every act in force, or a budget panel could undo a public vote by giving it nothing.
- **3.3.** A petition backed by 1% that an assembly lets lapse goes to all terrans, not to a panel. Otherwise silence would have served an assembly better than a refusal.
- **6.4.** An urgent act ends on its end date even if a public vote has been called, or its supporters could call one to keep it alive.
- **4.2.** A claim, not the Court's finding, must come within 30 days. Online voters send in a paper copy.
- **9.11 and 4.3.** Lots set first terms for every body renewed in parts, and an assembly with no stated size has 450 members.
- **6.1.** Within a year of a confirmed emergency, one for a *new* event needs two-thirds to confirm it. The simulation found that Stewards backed by 58% of terrans could otherwise rule by emergency 97% of the time, by naming a new event each time. With the rule, it is 30%.

**The Schedules**

- **30 new entries,** most of them time limits, and four numbers set that had been open: the voting age, the number of Guardians, the years over which pay is averaged, and the cap on spending. Many have no precedent in the research and say so.
- **Six numbers are not yet set:** the protected budget shares, the sizes of a certifying panel, an independent office and a continuity panel (Schedule 1), and the size of a larger organization and the thresholds for transparency (Schedule 2).
- **Schedules 3 and 6** follow 4.3, V.9 and Part III.

**Defaults to confirm**

- The new numbers above all, since the research seldom gives a precedent for a deadline.
- **100,000 members** for the founding (9.11). At that size the first bodies can't be filled at full strength. The simulation puts the need near 200,000.

**Still open**

- **A captured majority of the Court** can't be removed (7.2). Seats that open yearly make capture less likely, not impossible.
- **Sustained support for emergencies.** If two-thirds of terrans keep approving, emergencies can follow one another. Only the Court can then say that a hazard isn't real.
- **A faction holding most of the Guardians' seats** could keep any act from being urgent.
- **What the two earlier proposals still offer:** departments, a drafting office, working groups, appeal boards, and a qualified third in every assembly.
- The rest are in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

**Tools**

- [simulator/](simulator/README.md) plays the Charter's procedures, on the Schedules' own numbers, in the third, fourth and fifth drafts. `make simulate` runs its tests and experiments, and [RESULTS.md](simulator/RESULTS.md) says what they found.

## Fourth working draft — 21 December 2026

Kara asked for a review of the third draft. Claude read it against itself, its sources and its notes, and a second AI reader went through the binding text alone. They found sixteen serious problems that the notes had missed or only touched on: clauses that contradicted each other, promises with nothing behind them, and rules that could be turned against their own purpose. This draft fixes them. It adopts neither pending proposal.

**Kara's decisions**

- **8.1** is about generations to come. It gives no one standing before birth.
- **9.1.** Nations, cities and communities join only by a vote of their people.
- **Principle VII.** Only the Planetary Court may let compassion, wisdom and justice override the wording, and only to protect a terran.

**The Foundations**

- **I.5 (new), Rights.** Every terran holds at least the rights in the Universal Declaration of Human Rights, read to fit this Charter. The third draft had one sentence on fair process and one on privacy, in a text meant to replace national constitutions.
- **I.6 (new), Children.** No draft had mentioned them. They hold every right except those that wait for the voting age. Those who raise them act for them until then, or until a court finds them ready to choose.
- **Principle VII**, as above. The same limit covers setting a law aside under Principle II, which says that "justice prevails" over laws and institutions. V.2 now reads the Charter by its spirit "within the limits of Principle VII".
- **Part III.** A planetary act sets the level that meets each need, recorded in the new Schedule 6. It may rise, but never fall. Before, V.7 protected a floor whose height no one had set. Until a level is set, the list's own words apply.
- **IV.6 (new), Weapons and armies.** The ban on weapons of mass destruction is stated for the first time; the Articles had only mentioned it. The design behind the second draft let the ban loosen "only as the science allows", but the second draft kept that rule for ceiling limits alone, and its entry below doesn't say so. IV.6 replaces both. From stage three, no community or private body may raise or keep an army.
- **V.3.** The Schedules hold what both other layers use, since Part III now points to Schedule 6. The front of CHARTER.md says the same.
- **V.4.** An amendment to the Foundations also needs a majority in most regions, as a change to the Articles already did. Without that, a bloc in a few populous regions could have changed the Foundations more easily than the Articles.
- **V.6.** A planetary act that isn't urgent may set the floor's level or raise it. Choosing the first regions needs neither regional majorities nor draws by region.
- **V.9 (new), The transition.** Until stage three, nations may be members, and a vote of all terrans counts only those who have joined. From stage two the Commonwealth owes the floor to those who have joined, and from stage three to everyone. The Articles already said most of this, but the Foundations said otherwise, and they prevail.

**The Articles**

- **Article 1.** The opening says "honor comes from", not "status". 1.1 defines greed as "far more than one needs", so it no longer condemns the comfort 1.3 allows. 1.8 still counts as a terran's own any wealth they put into a foundation, or another body with no owner, while they or their relatives control it. 1.13 covers businesses, since nonprofits have no ownership to share.
- **2.4.** The planetary list adds the level of the floor.
- **2.8.** Inspectors investigate, as a power of their own.
- **2.10.** Communities choose delegates in proportion to their people, and no terran is counted twice.
- **3.1.** Where signatures must span regions, a region counts only if it supplies at least 5% of the number needed. Before, one signature would have done.
- **3.4.** An act needs at least 53% of a panel, not a bare majority.
- **3.5.** A majority of the votes cast decides a vote of all terrans, except on changes to the Charter. The first draft said "a majority decides" when every terran voted; the second made that the panels' rule and left public votes without one.
- **3.7.** For three years, an act that would change what all terrans decided goes back to them, not to a panel. Emergency measures lapse with their emergency, as 6.2 says; 3.7 had said they could be renewed. Since IV.6 now holds the weapons ban, 3.7 says that acts carrying it out never lapse, unless they were made urgent.
- **3.8.** "The level of the floor" replaces "eligibility for the floor", which every terran is owed.
- **The diagram** in Article 3 drops the doughnut account as a source of proposals, since 3.1 never named it. It adds the 53%, and the year's wait after all terrans pass a proposal the Guardians flagged (8.4).
- **4.3.** Anyone can reproduce a draw, from a list that identifies no one, but a panel's list stays sealed until it has voted. If a panel proves to be wrongly drawn, a new one votes instead. The third draft let anyone rerun a draw at once, which would have revealed the panel before its vote. Emergency panels are kept secret too.
- **4.5 and 7.3.** Inspectors form an independent office and bring cases to court themselves. They had answered to the Court that judges those cases. Only a court may order a search. Members of every independent office can be removed only for misconduct proven before the Planetary Court; the third draft didn't say who decides.
- **6.1.** Once an emergency ends unconfirmed, the same hazard may be declared again within a year only if a panel confirms it first. Confirming an emergency, and extending it the first time, take the same 53% as an act, so an emergency never faces a smaller check.
- **6.2 and 6.3.** No emergency may postpone a draw, or stop any body the Charter sets up. An urgent act may skip its named waits without counting as an emergency measure; read literally, 6.2 had outlawed 6.4. Article 6's opening says that no emergency may silence "a council", where it had named only the Ombudsman council.
- **6.4.** If an urgent act that tightened a ceiling limit lapses, the earlier limit returns, unless the science has since ruled it out.
- **7.1.** The Court's rulings bind, it may strike down any act, rule, emergency measure or member's law that breaks the Charter, and its budget is protected.
- **7.4.** Fair process covers detention and the loss of assets, not only punishment. It adds the presumption of innocence, a lawyer, silence, appeal, and no punishment for what broke no law at the time, counting the Charter and international law.
- **8.3 and 8.5.** Guardians speak for children too. Courts needn't follow or explain when they judge, since Guardians bring cases before them.
- **9.2.** Nations dismantle their own weapons under verification, on a published timetable set by planetary act. The third draft had them hand the weapons to the Commonwealth. The nuclear, biological and chemical weapons treaties all bar that, and the Commonwealth has no army to guard them. The Article now credits the Treaty on the Prohibition of Nuclear Weapons for dismantling on a timetable.
- **9.4.** Stage three begins a year after nine in ten have joined, if the share has held. It dismantles the armies of member nations, not of every nation.
- **9.8.** A community that leaves stays bound by the weapons ban.
- **Spelling** in the binding text is American: "defenses", "enroll", and "center" in Schedule 1.

**Where the fixes changed on the way**

Five fixes would have done harm as first proposed to Kara:

- **The Universal Declaration** grants a nationality, protects property and requires elections. Adopted whole, it could have outlawed a Commonwealth without nations, the wealth limit, and deciding by lot. I.5 says how the Charter meets each.
- **Wealth in foundations** was to count as held by whoever controls it. That would have charged the trustees of hospitals and churches with their endowments. 1.8 counts only what the giver still controls.
- **Regional majorities in V.4** would have made the first regions impossible to choose, since there are none yet to count. V.6 exempts that one choice.
- **Re-declaring a refused emergency** was to be barred outright. A small outbreak can grow, so a panel may confirm it first instead.
- **The transition** was to let Article 9 override the Foundations. Article 9 changes by a lower bar, so a majority could then have suspended any right until stage three. V.9 names the only exceptions instead.

The second reader then checked the new wording, and its corrections are in the text above.

**The Schedules**

- **Schedule 1** gains five safeguards: 53% to pass an act (3.4), 5% of the signatures from each region (3.1), three years before a panel may change what all terrans decided (3.7), a year in which an unconfirmed emergency needs a panel first (6.1), and a year before stage three (9.4). The protected budgets now include the Court's.
- **Schedules 1 and 2** say that money adjusts each year for prices. Only Article 1's note had said so, while the Schedules fixed each amount.
- **Schedule 3** lists both kinds of change that need regional majorities, and how the first regions are chosen.
- **Schedule 6, The Floor (new)** has a row for each need. No level is set yet.

**Defaults to confirm**

- **The five new numbers.** 53% stops some acts that a slim majority supports: one with 52% support passes its first panel about a quarter of the time (estimate).
- **The rules added along the way:** only a court may order a search (7.3); draws use lists that identify no one (4.3); an emergency takes 53% to confirm (6.1); misconduct is proven before the Planetary Court (4.5); a planetary act sets the timetable for dismantling weapons (9.2); and the Statistics Office announces when nine in ten have joined (9.4).

**Where the pending proposals now meet the text**

- [running-the-commonwealth.md](proposals/running-the-commonwealth.md): its rewrite of 7.1 would need to keep the new sentences on rulings and budget. Its addition to 7.3 is now done. Its additions to 6.2 fit beside the new wording and overlap I.5. Its 9.11 lets a founding assembly choose regions provisionally, which V.6 doesn't allow for.
- [isonomy.md](proposals/isonomy.md): its Schedule 6, Fields, would become Schedule 7, and its 8.3 would need to keep children.

**Still open**

- **Principle IV** still says that those who take others' freedom "cannot claim the Charter's protection", which can undercut I.5's rights.
- **V.7** still protects neither itself nor the rest of the Foundations, such as standing from birth (I.1), rights (I.5) and the right to leave (IV.3).
- **Regions** count under V.4 and V.5 however few terrans there have joined, so a few hundred recruits could block a change to the Charter. A minimum would stop that, but while most regions are thin it would let one large nation decide alone.
- **An emergency a panel confirmed** can still be declared again once it ends, which restarts its thresholds, and nothing says that planetary acts prevail over community law. The running-the-commonwealth proposal answers both.
- **The stress tests' serious failures** mostly stand, from panels that volunteers can fill to checks with no deadline. The two proposals answer some of them.
- **New questions**, in [CHARTER.md](CHARTER.md#open-questions-for-the-next-draft) and [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md): the floor's level, how long dismantling may take, whether leaving should take a popular vote, whether a community that leaves may raise an army, and whether terrans who never joined count after stage three.

**Tools and housekeeping**

- Seven source records are new, for the Universal Declaration, the Covenant on Civil and Political Rights, the Convention on the Rights of the Child, the three weapons treaties and Nevada's constitution. Two of them add to records already held.
- The Commentary, the open questions, the READMEs and the header of [pressure-points.md](thoughts/pressure-points.md) follow the new text. The walkthroughs and stress tests still describe the third draft.

## Third working draft — 12 October 2026

The Charter becomes a small book. One long document had mixed three kinds of text that should change at different speeds: principles meant to last, the machinery of government, and numbers that need tuning. Kara chose three binding layers, each easier to change than the one above it, and a commentary:

- **The Foundations**, in [CHARTER.md](CHARTER.md): the Preamble and Parts I–V.
- **[The Articles of Terra](articles/README.md)**: nine short Articles on how the Commonwealth works.
- **[The Schedules](schedules/README.md)**: every number and list the Articles use, each with its reason and a range.
- **[The Commentary](commentary/README.md)**: why each part says what it says. It binds no one.

"This Charter" still means the whole binding text, so almost every clause carries over word for word. A script compared every sentence of the second draft with the third: each one either appears word for word or carries a change listed below.

**Where everything went**

| Second draft | Third draft |
| --- | --- |
| Preamble, Parts I–III | The Foundations: Preamble, Parts I–III |
| Part VI | Part IV |
| XI.1, XI.2 | V.1, V.2 |
| XI.3, XI.4, XI.5 | V.4, V.7, V.8 |
| Part IV (1–9), Part V (1–5) | Article 1: 1.1–1.9, then "Business", 1.10–1.14 |
| Part VII (1–7) | Article 2: 2.1–2.7 |
| VIII.8, VIII.10, VIII.13 | 2.8, 2.9, 2.10 |
| VIII's opening and diagram | Article 3's opening and diagram |
| VIII.1–4, VIII.11, VIII.12, VIII.22, VIII.24 | 3.1–3.4, 3.5, 3.6, 3.7, 3.8 |
| VIII.5, VIII.6, VIII.16, VIII.17, VIII.18 | Article 4: 4.1–4.5 |
| VIII.7, VIII.14, VIII.15 | Article 5: 5.1–5.3 |
| VIII.19, VIII.20, VIII.21, VIII.23 | Article 6: 6.1–6.4 |
| Part IX (1–10), VIII.9 | Article 7: 7.1–7.10, 7.11 |
| Part X (1–7) | Article 8: 8.1–8.7 |
| Part XII (1–10) | Article 9: 9.1–9.10 |
| Schedule — World regions | Schedule 3 |

The research notes, thoughts, proposals, open questions and source records all cite the second draft's numbering; this table translates.

**Kara's decisions**

- **Part II** gains a credit line: "The Seven Principles adapt The Satanic Temple's Seven Fundamental Tenets."
- **Part IV** (was VI) gains one: "A utopia of utopias draws on Robert Nozick's framework for utopia, joined here to a floor and a ceiling."
- **The numbers** stay at the second draft's defaults for now, moved into the Schedules.

**The layers (Part V)**

- **V.3 (new), The layers.** The Foundations prevail over the Articles, the Articles over the Schedules, and all three over every planetary act. The Commentary binds no one.
- **V.4 (was XI.3)**, retitled "How the Foundations change". The rule of two-thirds in two votes of all terrans now applies to "an amendment to these Foundations", and the Court checks it against V.7.
- **V.5 (new), How the Articles change.** Two votes of all terrans, at least a year apart, each needing a majority of the votes overall and in a majority of the regions where terrans have joined. That pairs Nevada's two votes with the double majority Switzerland asks of people and cantons. An assembly drafts each change, the Court checks it against the Foundations, and it carries the Guardians' statement.
- **V.6 (new), How the Schedules change.**
    - A planetary act that is not urgent may change a setting within its range, and add or remove hazards. Without that exception, an urgent act could add a hazard and an emergency could follow the same day.
    - The Earth Science Panel's ranges are recorded as it publishes them, and ceiling acts set limits within them. No urgent act may loosen a ceiling limit.
    - The world regions change only as the Foundations do, as in the second draft, since they decide whose majorities count. Everything else in the Schedules changes only as the Articles do.
    - Where an Article shows a number a Schedule sets, it means the Schedule's current value, so tuning a setting never counts as changing an Article.
    - No change to the Articles or Schedules may do what V.7 forbids.
- **V.7 and V.8** are the old XI.4 and XI.5, unchanged.

**What the layers cost.** Every clause now in the Articles, and every number now in Schedule 1, used to need two-thirds in two votes of all terrans a year apart. It now needs a majority in two votes a year apart, overall and in most regions. That covers the emergency limits, the vote of all terrans, the Court, the Ombudsman council, the stages and the right to leave. The year between votes still guards against a change made in one crisis. Whether any of these checks belongs in the Foundations instead is Kara's call.

**Numbers moved to the Schedules**

Every number in the Articles now links to its entry in Schedule 1 (Safeguards) or Schedule 2 (Settings). Safeguards are the numbers a passing majority could use to switch off a check on itself, so they change only as the Articles do. Settings may be tuned by planetary act inside a range. The text shows the current value, and `make check` fails if a linked number ever disagrees with its Schedule. The Foundations keep their own few numbers in their text.

**Other wording changes**

- **2.3 (was VII.3).** "and this Charter changes only by such votes, as Part VIII sets out" becomes "as Article 3 sets out. Only such votes change the Foundations and the Articles (Part V)." Settings and ceiling limits change by panel decisions, so the old sentence would no longer be true of the whole Charter.
- **3.3 (was VIII.3).** "A sixth replaced every six months" becomes "with equal shares replaced every six months", so the sentence stays true if the term is tuned.
- **3.5 (was VIII.11).** The voting age points to Schedule 2.
- **3.6 (was VIII.12).** Adds "and Schedule 4 records both".
- **6.1 (was VIII.19).** The hazard list is Schedule 5.
- **9.9 (was XII.9).** "Part VIII counts only terrans who have joined" becomes "votes, signatures, and draws, the shares of terrans they are measured against, and the Council of Communities' seats by population count only terrans who have joined". It covers what old Part VIII counted, now spread over several Articles.
- **Openings.** Articles 4, 5 and 6 have new one-sentence openings. The others keep their Part's opening.
- **Credits.** Part VIII's credit line is split among Articles 3 to 7, each taking the sentences about its own clauses. "Versioned decisions on open-source projects" becomes its own sentence in Article 3.
- **The diagram** in Article 3 uses the new clause numbers.
- **Cross-references** are renumbered throughout.
- **The front of CHARTER.md** gains a short list of the four layers, and the closing links add the Commentary.

**Numbers filled in**

The second draft left these unset. Each now has a value from the research or the government design, and a reason in its Schedule:

- **4.5.** Members of the independent offices serve fixed terms of eight years, as the European Central Bank's board does.
- **5.3.** A draft rule's objection window is 60 days.
- **6.1.** The panel that confirms an emergency, and each fresh panel that extends one, has 1,000 terrans. They are drawn from a yearly pool of 20,000. The government design suggested 10,000, but ten fresh panels in a year would exhaust that.
- **7.11.** Ombudsmen serve fixed terms of seven years.

Seven numbers stay unset and are marked "not yet set": the protected budget shares and the number of Guardians in Schedule 1; the voting age, the size of a larger organization, the years over which pay is averaged, the cap on spending on a vote, and the thresholds for transparency in Schedule 2. Where the research supports one, each already has a range.

**The Schedules**

- **Schedule 1, Safeguards:** 52 numbers that hold power in check, two not yet set. They change only as the Articles do.
- **Schedule 2, Settings:** 22 numbers a planetary act may tune within a range, five not yet set. A change to the voting age waits for the next voting day, and a change to a body's size or term starts with its next draw.
- **Schedule 3, World Regions:** the second draft's schedule, adding that each terran counts in the region where they live, and a list of where regions count.
- **Schedule 4, The Boundaries (new):** where the Earth Science Panel's ranges and the ceiling's limits will be recorded. None is set yet.
- **Schedule 5, Hazards (new):** three hazards for which an emergency may be declared, all within the planetary powers: pandemics, weapons of mass destruction, and a crisis in the Commonwealth's own money. Peaceful protest, dissent, votes, draws and slow breaches of the ceiling are never hazards, and that part changes only as the Articles do.

**Open questions**

- "The numbers" now points to the Schedules, and a new question asks for the numbers not yet set.
- New questions ask whether two votes with double majorities are the right bar for the Articles, and whether the hazard list is right.
- "Regions" also asks how shares of regions round, since a quarter of ten is two and a half.
- In [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md), the credits for Parts II and VI are ticked, and several "in part" notes are added. New questions there cover:
    - the clash between urgent acts and the long-view test's year-long wait
    - one review panel per draft rule, or a sample of rules
    - single terms for ombudsmen and the independent offices
    - how often the Earth Science Panel reports
    - whether 25 years between reviews is too long

**Defaults to confirm**

- **The bar for the Articles:** two votes of all terrans a year apart, each with a majority overall and in a majority of the regions.
- **Which numbers are safeguards** and which are settings, and each setting's range.
- **The numbers filled in above**, and Schedule 2's rules on when a setting takes effect.
- **The hazard list** in Schedule 5, and what is never a hazard.

**Tools and housekeeping**

- `tools/build_schedules.py` generates Schedules 1 and 2 from `schedules/numbers.yaml`. It checks that every linked number in the Articles names an entry and shows its value, and that every setting sits inside its range.
- `tools/check_links.py` checks that every link between the repository's files resolves.
- `make schedules` runs the first; `make check` now runs the source check, the Schedules check and the link check.
- `tools/build_sources.py` also scans the Commentary and the Schedules for citations, and SOURCES.md notes that its Parts are the second draft's.
- The READMEs of research/, thoughts/, proposals/ and sources/, and the headers of two thoughts files, point to the mapping table above.

## Second working draft — 12 October 2026

The second draft replaces the rule that every terran votes on every planetary question, which the research showed can't work at planetary scale. Its government follows [proposals/modern-terran-government.md](proposals/modern-terran-government.md), with that proposal's defaults and the further choices listed below. It also makes the plain fixes the research found, and the fixes a final review of the draft asked for. Parts II and VI, and every clause not listed here, are unchanged.

**Preamble and Part I**

- **Preamble.** "Toward collapse" becomes "past their safe limits, risking changes that cannot be undone".
- **I.2.** Nations grew with print and literacy, and today's networks can reach every terran.

**Part III**

- **Names.** The nine boundaries use their official names, with plain glosses.
- **The science.** "Moves only as that science does" becomes "never leaves the range it sets". An Earth Science Panel publishes a range every four years, and the ceiling is set within it (VIII.12).
- **Fair shares (new).** A sharing principle, adopted as a Charter amendment, divides the ceiling into fair shares with timelines. Where a limit is already crossed, everyone moves toward their share on that timeline.
- **Credit.** Setting the ceiling draws on the Montreal Protocol.

**Parts IV and V**

- **IV.5.** Rates are set "by planetary act (Part VIII)", not "by vote".
- **Credit.** The wealth limit "adapts" Robeyns' limitarianism.
- **V.3.** "Full-time-equivalent" pay; the lowest pay counts contractors and agency, franchise, and outsourced workers.
- **V.4.** Start-up money is "one of the barriers" that keep cooperatives rare.

**Part VII**

- **VII.2.** Every service and vote has a non-digital route.
- **VII.3**, retitled "Decided by samples, checked by all". Panels drawn by lot decide. Any act except a ceiling act can be sent to a vote of all terrans, and the Charter changes only by such votes.
- **VII.4.** A list of planetary powers, including the Commons Fund. Everything else belongs to communities. The Court rules within 90 days when a quarter of the Council of Communities object.
- **VII.5**, retitled "Open logs". The logs are run by several independent bodies, with blockchain only where no single operator can be trusted.
- **VII.7.** A yearly doughnut account; worsening indicators trigger a Guardian review.
- **Credits.** The Swiss and Nigerian constitutions; Certificate Transparency.

**Part VIII, rebuilt**

The opening, the diagram rebuilt at the first import, and its caption are all replaced. Clauses 1–10 keep their numbers; 11–24 are new.

- **VIII.1.** Three thresholds:
    - 100,000 signatures earn a reasoned answer from the Agenda Council.
    - One million across a quarter of the regions send a proposal to an assembly.
    - 1% sends a proposal the assembly rejected to a vote of all terrans. This route is closed to the ceiling.

    Signatures must be gathered within twelve months. The Stewards, Guardians and member communities may also propose.
- **VIII.2.** Assemblies take the maps as input.
- **VIII.3.** Standing assemblies of 450 for each listed power, a Budget Assembly, and an Agenda Council of 300, all drawn by lot, on three-year terms. Different people recruit, brief and facilitate. The old assembly "for each proposal", which wrote the ballot question, is replaced; VIII.11 now gives the question and summary to the assembly concerned.
- **VIII.4.** Deciding panels of at least 1,000 vote in secret on each act exactly as drafted, after a Court check and after hearing advocates chosen by the assembly's majority and minority. "Except where this Charter requires more" is kept. A rejected act returns once, then waits two years.
- **VIII.5.** An in-person vote is final, whatever the order, and online voting closes first.
- **VIII.6.** Where an audit fails, the paper record is counted by hand, and a new vote follows only if the missing votes could change the result. Five independent bodies hold the voting keys, and any three can act.
- **VIII.7.** Seven Stewards, at most two per region, each on one six-year term:
    - chosen from a certified pool, with the approval of two councils
    - removable by two-thirds of either council
    - a six-month fallback to lot if a seat goes unfilled
    - leading a civil service hired on merit
- **VIII.8.** The separation of powers adds the Council of Communities' second key and rules made only under an act. The Ombudsman council oversees them all.
- **VIII.9.** An Ombudsman council of five, with a red team. Fixed terms, removal only for misconduct, automatic successors, and a protected budget.
- **New VIII.11–24:**
    - a vote of all terrans
    - the ceiling
    - the Council of Communities
    - the Oversight Council
    - rules under an act
    - drawn fairly
    - certified candidates
    - independent offices
    - emergencies expire
    - limits on emergencies
    - continuity
    - decisions are versions
    - urgent acts
    - rules anyone can run
- **Credits.** Ostbelgien, Mongolia, Switzerland (its optional referendum, Federal Council and urgent laws), the IETF, South Africa, open-source projects, and Sweden's Ombudsman. The Earth Constitution is now credited for the Ombudsman council of five rather than for the Stewards.

**Part IX**

- **IX.1.** Appeals to the Planetary Court go "on questions under this Charter", and the Court settles disputes between communities.
- **IX.2.** Fifteen judges, chosen by an assembly drawn by lot for that purpose, from certified candidates. Each serves one twelve-year term, staggered, and is seated automatically. Removal takes two-thirds of the other judges, after an independent review.
- **IX.3.** The inspectors' budget is a fixed share of planetary revenue.
- **IX.10.** "Ombudsman council"; "open logs".
- **Credits.** The Earth Constitution, "though here only a court may order an arrest"; Norway's rehabilitative prisons.

**Part X**

- **Introduction.** "Tens of thousands of generations".
- **X.4.** "Every planetary act", not "every major decision". A Guardian finding of likely serious, irreversible harm means a year's wait and a fresh decision: by a panel, or by a new vote of all terrans if all terrans passed the act.
- **X.7.** "Ombudsman council".
- **Credits.** Guardians from Wales and New Zealand; speaking for nature from Ecuador's rights of nature; the burden of proof from Ecuador's Article 397 and the Wingspread Statement.

**Parts XI and XII**

- **XI.3.** "Two votes of all terrans" where it said "two planetary votes", since panels vote too. An assembly drafts each amendment, the Court checks it against XI.4, and it carries the Guardians' statement.
- **XI.4.** "The ceiling moves only as the science does" becomes "No amendment may set the ceiling outside the range the science supports".
- **New XII.7–10:** proven before binding; a way out if safeguards fail; who counts until stage three; funding until stage two.
- **New schedule** of world regions, not yet chosen.

**Open questions**

- "Paper votes" now asks whether every vote of all terrans should also be on paper.
- "Leaving after stage three" asks about leaving by choice, beyond XII.8.
- Three questions are new: sharing the ceiling, regions, and voting age and service.
- The research link now points to the research index and the government design.

**Defaults to confirm**

The draft makes choices the proposal left open or didn't cover:

- **Sizes and terms:**
    - assemblies of 450, an Agenda Council of 300, an Oversight Council of 150
    - a Council of Communities of 200, by population, at least two per region
    - panels of 1,000, or 3,000 for the ceiling
    - an Ombudsman council of five
    - fifteen judges on twelve-year terms, and seven Stewards on six-year terms
- **Thresholds:** 100,000; one million; 1%; 0.5%; twelve months to gather; a quarter of the regions; 100 days; 90 days.
- **Service by lot** is voluntary, paid and protected.
- **Regions** change only by amendment.
- **Footprint classes** are set per person, yearly, by the Statistics Office.
- **Independent offices and inspectors** have protected budgets.

Credits for Parts II and VI remain open; see [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

## Public domain dedication — 11 October 2026

The Charter is dedicated to the public domain under CC0 1.0, so anyone may copy, translate, adapt, adopt or enact it without permission or credit. That matches the Preamble: the Charter "belongs to no government". A dedication notice now closes CHARTER.md; the Charter's wording is unchanged. CC0 waives copyright, not trademark, so the names "Terran Charter", "Terran Humanism" and "Terran Commonwealth" fall outside the dedication. The rest of the repository followed the same day: the research, the reasoning, the source records and the tools are CC0 too. See [RIGHTS.md](RIGHTS.md).

## Working draft — 10 October 2026

The working draft, by Kara Zajac, written from the drafting session's research of 9 October 2026 ([research/drafting-session-2026-10-09.md](research/drafting-session-2026-10-09.md)). It has twelve Parts, the Seven Principles, and five open questions for the next draft. [thoughts/research-to-charter.md](thoughts/research-to-charter.md) traces which of the research's recommendations it adopted.

It was imported into this repository the same day. The import made three fixes for what the export dropped, and no wording changes:

- Part VIII's decision-flow drawing, rebuilt as a Mermaid flowchart from its caption and from Parts VIII and X
- the closing "Research" link, pointed at the research doc
- the byline's @-mention markup, made plain text
