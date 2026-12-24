# Article 3 — How Terrans Decide

*One of the nine [Articles of Terra](README.md) in [The Terran Charter](../CHARTER.md) · [Commentary](../commentary/articles.md#article-3--how-terrans-decide)*

Terrans make planetary decisions through panels drawn by lot, after open deliberation. Enough terrans together can force a vote of all terrans, and no single body holds enough power to rule alone.

<!-- numbers: long-view-wait="one year" veto-days="100 days" vote-petition="1%" rejected-wait="two years" panel-majority="53%" -->
```mermaid
flowchart TD
    sources["Proposals (3.1): terrans,<br/>Guardians, Stewards, member communities"]
    agenda["Agenda Council, drawn by lot (3.3)<br/>must accept any proposal that meets the threshold"]
    ground["Common ground mapped (3.2)"]
    assembly["Assembly drawn by lot (3.3)<br/>studies it with experts and Guardians, and drafts"]
    own["Petition goes on<br/>as it was signed (3.10)"]
    checks["Before the vote: red-team review (7.11),<br/>Court check against the Charter (3.4, 7.12),<br/>Guardians' long-term impact statement (8.4)"]
    panel["Deciding panel, a fresh draw (3.4)<br/>hears both sides, votes in secret, result audited<br/>53% passes an act"]
    longview{"Guardians found likely<br/>serious, irreversible harm? (8.4)"}
    wait["Wait one year, then<br/>decided again"]
    veto{"Within 100 days, a vote of all terrans<br/>called? Not for ceiling acts or budgets (3.5)"}
    everyone["Vote of all terrans<br/>on the yearly voting day (3.5)"]
    again["Wait one year, then<br/>a new vote of all terrans"]
    stewards["Stewards carry it out (5.1)"]
    review["Review date: public evaluation,<br/>then keep, amend or repeal (3.7)"]
    void["Act void"]

    sources --> agenda --> assembly
    ground --> assembly
    assembly --> checks --> panel
    assembly -->|"rejects a petition, runs out of time, or<br/>writes a draft its sponsors do not accept"| own --> checks
    checks -->|"such a petition,<br/>if 1% back it"| everyone
    panel -->|"rejected: back once,<br/>then barred for two years"| assembly
    panel -->|"passes"| longview
    longview -->|"no"| veto
    longview -->|"yes"| wait
    wait -->|"passes again"| veto
    wait -->|"rejected"| void
    veto -->|"no"| stewards
    veto -->|"yes"| everyone
    everyone -->|"upheld or passed"| stewards
    everyone -->|"rejected"| void
    everyone -->|"a passed proposal the<br/>Guardians flagged (8.4)"| again
    again -->|"passes again"| stewards
    again -->|"rejected"| void
    stewards --> review --> agenda
```

A panel that rejects an act sends it back to its assembly once. A petition goes to the panel as it was signed unless its sponsors accept the assembly's draft. If the Guardians find likely serious, irreversible harm, the act waits [a year][long-view-wait] and is decided again. Enough terrans can call any act except a ceiling act or a budget to a vote of all terrans; the Stewards act once no vote is called, or once the vote upholds it.

1. **Anyone may propose.** Any terran may put forward a proposal, and so may the Stewards, the Guardians, and member communities. What a proposal is owed depends on how many terrans back it:
    - **An answer.** A proposal backed by [100,000][answer-signatures] terrans of voting age receives a reasoned public answer from the Agenda Council within [90 days][answer-days].
    - **An assembly.** One backed by [one million][assembly-signatures] terrans of voting age, or by [1%][vote-petition] of all terrans of voting age if that is fewer, across [a quarter of the regions][petition-spread] is a petition, and goes to an assembly. A petition's text and sponsors are fixed before anyone signs, and the sponsors speak for it.
    - **Counting.** Signatures count if they are gathered within [twelve months][signature-window]. The Identity and Voting Office counts them within [30 days][petition-days], or they stand. Where they must span regions, here or in 3.5, a region counts only if it supplies at least [5%][petition-region-share] of the number needed.
2. **Common ground first.** Open online discussion maps where terrans agree and disagree, so debate starts from what they share. Every assembly takes the maps as input.
3. **Assemblies chosen by lot.** Terrans drawn by lot fill three kinds of body:
    - **Standing assemblies.** For each planetary power listed in 2.4, an assembly of [450][assembly-size] studies proposals with experts and Guardians and drafts planetary law.
    - **The Budget Assembly.** An assembly of [450][assembly-size] drafts the planetary budget and reconciles acts that conflict.
    - **The Agenda Council.** A council of [300][agenda-size] assigns each proposal to an assembly within [90 days][assign-days] of receiving it. It must accept any that meets the threshold for an assembly in 3.1, and publishes its reasons.

    Assemblies work like this:
    - **Time to draft.** An assembly finishes a draft within [twelve months][draft-deadline] of receiving a proposal, or of getting an act back, with [six months][draft-extension] more if the Agenda Council agrees once. After that a petition goes on without it (3.10), and any other proposal counts as rejected.
    - **Experts.** An assembly's own members choose the experts it hears, at least [two][experts-heard] on each contested point, and its hearings are public.
    - **Members.** Members of the assemblies and the Agenda Council serve [three years][assembly-term], with equal shares replaced every [six months][assembly-rotation]. Different people recruit, brief, and facilitate members, and all are rotated and audited.

    An assembly this Charter calls for elsewhere also has [450][assembly-size] members, unless it says otherwise.
4. **Terrans decide.** Each act an assembly drafts goes, exactly as the assembly wrote it, to a fresh panel of at least [1,000][panel-size] terrans drawn by lot.
    - **The checks.** Before the vote, the Planetary Court checks the act against this Charter, the red team reviews it (7.11), and the Guardians prepare their statement (8.4). They work side by side, within [90 days][check-days].
    - **If the checks run late,** any vote on the act goes ahead, but the act waits until the Court and the Guardians have finished, or until three times as long has passed. Only then does the time in 3.5 begin.
    - **The vote.** The panel hears advocates for and against, chosen by the assembly's majority and minority, then votes in secret. An act passes with at least [53%][panel-majority] of the votes, except where this Charter requires more.
    - **If a panel rejects it,** an act returns to its assembly once. If rejected again, it may not return for [two years][rejected-wait].
    - **If the Court rules against it,** before its vote or after, an act returns to whoever wrote it to be mended. Two such rulings can lead to a review (7.12).
5. **A vote of all terrans.** An act a panel passes takes effect unless a vote of all terrans is called within [100 days][veto-days].
    - **Who can call one.** [0.5%][veto-petition] of terrans of voting age across [a quarter of the regions][petition-spread], or [a quarter][veto-council] of the Council of Communities. A delegate may join at most [three][council-calls] such calls a year.
    - **What can't be called.** Ceiling acts and budgets cannot be called to such a vote, and take effect once checked and approved.
    - **When it is held.** Votes of all terrans are held together on one voting day, the same date each year. An act called to such a vote waits for the next voting day at least [60 days][ballot-cutoff] away.
    - **The question.** The assembly concerned words it and writes a fair summary, with the case for and against in each side's own words.
    - **The vote.** Terrans aged [16][voting-age] or over may sign and vote. A majority of the votes cast decides, except on changes to this Charter (Part V).
6. **The ceiling.** Ceiling acts set limits within the Earth Science Panel's range (Part III), and Schedule 4 records both.
    - **Passing one.** Each needs [two-thirds][ceiling-majority] of a panel of at least [3,000][ceiling-panel]. Then, within [90 days][ceiling-council-days], it needs a majority of the Council of Communities, including a majority of delegates from lower-footprint regions and a majority from higher-footprint regions.
    - **Footprints.** The Statistics Office ranks the regions each year by what their people consume, per person, against the planetary boundaries. The higher half count as higher-footprint.
    - **Keeping to the science.** If the Planetary Court finds a ceiling act outside the science's range, the act is void. If the range moves past a limit, the limit moves to the nearest point inside it. Until a ceiling act sets one, a boundary's limit is the middle of its range.
    - **Paying for it.** A planetary fund pays poorer communities' costs of complying.
7. **Decisions are versions.** Every planetary act carries a version number, a public history, and a review date. At review it is evaluated in public, and stays in force unless an amendment or repeal passes. For [three years][popular-lock] after a vote of all terrans, an act that would change what it decided goes to another such vote, after the checks in 3.4, instead of to a panel. Urgent acts lapse unless ratified (6.4), acts that say so lapse unless renewed, and emergency measures lapse with their emergency (6.2). Ceiling limits, and acts that carry out the ban on weapons of mass destruction (Part IV.6), never lapse unless made urgent (6.4), and ceiling limits loosen only as the science allows.
8. **Rules anyone can run.** Rules that set numbers, such as tax bands, the wealth limit, pay ratios, and the level of the floor, are also published as code anyone can run. Where code and text differ, the text prevails. Any adverse decision gets a human review on request.
9. **The budget.** The Budget Assembly drafts a budget each year, and a deciding panel decides it. A budget decides spending and nothing else, funds every act in force, and cannot be called to a vote of all terrans. Until a new one takes effect, the last one continues, a twelfth each month.
10. **No one can bury a petition.** A petition goes on as it was signed if it isn't assigned in time, or if its assembly rejects it, runs out of time (3.3), or writes a draft that the sponsors do not accept within [30 days][petition-days]. The Identity and Voting Office or the sponsors send it on.
    - **Who decides.** After the checks in 3.4, the petition goes to a deciding panel. If [1%][vote-petition] of terrans of voting age back it and it is not on the ceiling, it goes instead, after the same checks, to a vote of all terrans on the yearly voting day. If only the votes in Part V can make its change, a panel decides just whether it goes to them.
    - **Two versions.** A draft the sponsors did not accept goes with the petition. If both pass, the same voters choose between them.
    - **Both sides.** The sponsors choose the advocates for the petition. The assembly's members who oppose it choose those against, or the red team (7.11) does if there are none. If it goes to all terrans, the Identity and Voting Office words the question and the summary.
    - **If the Planetary Court rules against it,** before its vote or after, it returns to the sponsors, who may change it only to meet the ruling. Then it repeats the checks and the vote.
    - **If a panel rejects it,** it may not return for [two years][rejected-wait].

*Assemblies chosen by lot draw on Ireland's citizens' assemblies and Ostbelgien's standing citizens' council, and mapping common ground on Taiwan's vTaiwan. Deciding panels draw on Mongolia's deliberative polls, and the vote of all terrans on Switzerland's optional referendum. Versioned decisions draw on open-source projects.*

[← Article 2: Working Together](2-working-together.md) · [All Articles](README.md) · [Article 4: Votes, Draws and Offices →](4-votes-draws-and-offices.md)

[agenda-size]: ../schedules/2-settings.md#agenda-size
[answer-days]: ../schedules/2-settings.md#answer-days
[answer-signatures]: ../schedules/2-settings.md#answer-signatures
[assembly-rotation]: ../schedules/2-settings.md#assembly-rotation
[assembly-signatures]: ../schedules/1-safeguards.md#assembly-signatures
[assembly-size]: ../schedules/2-settings.md#assembly-size
[assembly-term]: ../schedules/2-settings.md#assembly-term
[ceiling-majority]: ../schedules/1-safeguards.md#ceiling-majority
[ceiling-panel]: ../schedules/1-safeguards.md#ceiling-panel
[assign-days]: ../schedules/1-safeguards.md#assign-days
[ballot-cutoff]: ../schedules/1-safeguards.md#ballot-cutoff
[ceiling-council-days]: ../schedules/1-safeguards.md#ceiling-council-days
[check-days]: ../schedules/1-safeguards.md#check-days
[council-calls]: ../schedules/1-safeguards.md#council-calls
[draft-deadline]: ../schedules/2-settings.md#draft-deadline
[draft-extension]: ../schedules/2-settings.md#draft-extension
[experts-heard]: ../schedules/1-safeguards.md#experts-heard
[long-view-wait]: ../schedules/1-safeguards.md#long-view-wait
[panel-majority]: ../schedules/1-safeguards.md#panel-majority
[panel-size]: ../schedules/1-safeguards.md#panel-size
[petition-days]: ../schedules/1-safeguards.md#petition-days
[petition-region-share]: ../schedules/1-safeguards.md#petition-region-share
[petition-spread]: ../schedules/1-safeguards.md#petition-spread
[popular-lock]: ../schedules/1-safeguards.md#popular-lock
[rejected-wait]: ../schedules/2-settings.md#rejected-wait
[signature-window]: ../schedules/1-safeguards.md#signature-window
[veto-council]: ../schedules/1-safeguards.md#veto-council
[veto-days]: ../schedules/1-safeguards.md#veto-days
[veto-petition]: ../schedules/1-safeguards.md#veto-petition
[vote-petition]: ../schedules/1-safeguards.md#vote-petition
[voting-age]: ../schedules/2-settings.md#voting-age
