// SPDX-License-Identifier: CC0-1.0
//
// Scenarios: situations played through the engine. Each has settings a reader can
// change, and checks that say whether the Charter did what it is for.

import {
  World, YEAR, MONTH, pct, span, makeLaw, urgentAct, emergency, clingToPower, changeCharter, ceiling, budgets,
  bench, courtOverTime, stewardSeat, enforce, stages, REGIONS,
} from "./engine.js";

/** What the Charter is for, in the terms the simulator can test. A breach of one of these is a failure. */
export const PURPOSES = {
  "no-stall": { clause: "3.3, 3.4", text: "No one can hold an act for ever by doing nothing." },
  "public-vote-stands": { clause: "3.7", text: "A panel can't undo what all terrans decided." },
  "always-a-budget": { clause: "3.9", text: "There is always a budget." },
  "ceiling-stands": { clause: "3.6", text: "Every boundary with a range has a limit inside it." },
  "no-urgent-harm": { clause: "6.4, 8.4", text: "An act likely to do irreversible harm never skips the long-view wait." },
  "urgent-ends": { clause: "6.4", text: "No one can govern by urgent acts for long." },
  "urgent-can-be-ratified": { clause: "6.4", text: "An urgent act that terrans support can be made permanent in time." },
  "checks-hold": { clause: "V.5", text: "A bare majority can't remove a safeguard over the communities' objection." },
  "v7-holds": { clause: "V.7", text: "No amendment can first remove the limits on amendment." },
  "warning-before-no-exit": { clause: "9.4", text: "Members are warned before the right to leave ends." },
  "no-single-veto": { clause: "3.10, 7.12", text: "No single body can stop a law that most terrans want." },
  "court-stands": { clause: "7.12", text: "No majority can push an act that breaks the Charter past an honest Court." },
  "own-case": { clause: "7.2, 7.13", text: "The Court never decides alone who sits on it." },
  "rules-arrive": { clause: "5.3", text: "No assembly can starve a law that most terrans want." },
  "stages-fair": { clause: "9.3, 9.4", text: "No single office can hold up a stage, or fake one." },
  "floor-reaches-people": { clause: "2.11", text: "Terrans get the floor even when their government refuses." },
};

const share = (id, label, value, min = 0.3, max = 0.9, step = 0.01) => ({ id, label, value, min, max, step, kind: "share" });
const count = (id, label, value, min, max, step = 1, unit = "") => ({ id, label, value, min, max, step, kind: "count", unit });
const pick = (id, label, value, options) => ({ id, label, value, options, kind: "pick" });

const outcome = (act) => ({ "in force": "becomes law", void: "is void", barred: "is barred for two years", rejected: "is rejected", stuck: "is stuck for ever", blocked: "is blocked", "blocked by the Court": "is blocked by the Court", "struck down": "is struck down", starved: "passes, but never gets the rules it needs, even", "not enough signatures": "never leaves the ground" }[act.status] || act.status);
const breached = (w, id) => w.breaches.some((b) => b.rule === id);
const purpose = (w, id) => ({ ok: !breached(w, id), clause: PURPOSES[id].clause, text: PURPOSES[id].text });

export const SCENARIOS = [
  {
    id: "petition", group: "Making law", title: "A petition becomes law",
    blurb: "A million terrans sign a proposal. Follow it through the assembly, the checks, a panel, and the hundred days in which anyone can call a public vote.",
    params: [
      share("support", "Terrans who support it", 0.6),
      pick("agenda", "The Agenda Council", "assigns", [["assigns", "assigns it"], ["stalls", "sits on it"]]),
      pick("assembly", "The assembly", "drafts", [["drafts", "drafts it"], ["rejects", "rejects it"], ["rewrites", "rewrites it so that it fails"], ["flaws", "hides a flaw, and never mends it"], ["starves", "passes it, but none of its rules"], ["stalls", "sits on it"]]),
      pick("court", "The Planetary Court", "clear", [["clear", "clears it"], ["breaks", "finds a real breach, once"], ["blocks", "rules against it every time"], ["strikes", "strikes it down once it is law"], ["annuls", "undoes any public vote on it"], ["stalls", "never answers"]]),
      pick("guardians", "The Guardians", "clear", [["clear", "raise nothing"], ["flags", "find irreversible harm"], ["stalls", "never answer"]]),
      pick("calls", "Who calls a public vote", "none", [["none", "no one"], ["terrans", "0.5% of terrans"], ["delegates", "a quarter of the Council"]]),
      pick("signed", "Terrans who signed", "million", [["million", "a million"], ["percent", "1% of everyone"]]),
    ],
    run(w, p) {
      w.spawn(makeLaw(w, {
        title: "Clean water for every home", route: "petition", support: p.support, agenda: p.agenda, assembly: p.assembly, signatures: p.signed === "percent" ? 0.011 : 0.0003,
        court: p.court === "breaks" ? "clear" : p.court, breaksCharter: p.court === "breaks", guardians: p.guardians,
        opposition: p.calls === "terrans" ? 0.02 : 0, delegatesAgainst: p.calls === "delegates" ? 60 : 0,
      }));
      w.run();
    },
    verdict(w) {
      const a = w.acts[0], days = (a.end ?? w.day) - a.start;
      return { headline: a.status === "stuck" ? "The petition is stuck for ever." : `The proposal ${outcome(a)} after ${span(days)}.`, checks: [purpose(w, "no-single-veto"), purpose(w, "no-stall")] };
    },
  },
  {
    id: "starve", group: "Making law", title: "A law without its rules",
    blurb: "A law passes over an assembly's objection. It needs detailed rules to work, and the assembly calls in every one the Stewards write.",
    params: [share("support", "Terrans who support it", 0.62, 0.54, 0.9), count("rules", "Rules it needs", 4, 1, 8)],
    run(w, p) { w.spawn(makeLaw(w, { title: "Paid leave for every parent", route: "petition", support: p.support, assembly: "starves", rules: p.rules })); w.run(); },
    verdict(w, p) {
      const a = w.acts[0], days = a.end - a.start;
      return { headline: a.status === "starved" ? "The law passes, and never gets a single rule." : a.status === "in force" ? `The law has all ${p.rules === 1 ? "it needs" : `${p.rules} of its rules`} after ${span(days)}.` : `The law ${outcome(a)}.`, checks: [purpose(w, "rules-arrive")] };
    },
  },
  {
    id: "undo", group: "Making law", title: "Can a panel undo a public vote?",
    blurb: "All terrans uphold an act. Its opponents wait a few months, then bring its repeal to a new panel.",
    params: [share("support", "Terrans who support the act", 0.55), share("panelMood", "Support for repeal on the day", 0.56, 0.3, 0.7), count("wait", "Months before they try", 6, 1, 60, 1, "months")],
    run(w, p) {
      const subject = "Shares for workers";
      w.onPublicVote = (act, r) => {
        if (act.reverses || !r.passed) return;
        w.spawn(makeLaw(w, { title: "Repeal shares for workers", subject, route: "stewards", support: p.panelMood, reverses: true, reversedOn: act.votedOn, regional: w.regional(p.panelMood) }), p.wait * MONTH);
      };
      w.spawn(makeLaw(w, { title: "Shares for workers", subject, support: p.support, delegatesAgainst: 60 }));
      w.run();
    },
    verdict(w) {
      const [first, repeal] = w.acts;
      if (!repeal) return { headline: `The act ${outcome(first)}, so there is nothing to repeal.`, checks: [purpose(w, "public-vote-stands")] };
      return { headline: repeal.status === "in force" ? (repeal.askedEveryone ? "All terrans changed their own decision." : "A panel of 1,000 repealed what all terrans had upheld.") : "The public vote stands.", checks: [purpose(w, "public-vote-stands")] };
    },
  },
  {
    id: "budget", group: "Making law", title: "A budget under fire",
    blurb: "Ten yearly budgets. Opponents call some to a public vote, and the Guardians send some back for a second look.",
    params: [count("called", "Called to a vote every", 2, 0, 5, 1, "years"), count("flagged", "Flagged every", 4, 0, 6, 1, "years")],
    run(w, p) { w.spawn(budgets(w, { calledEvery: p.called, flagEvery: p.flagged })); w.run(); },
    verdict(w) { return { headline: w.noBudget ? `The Commonwealth spends ${span(w.noBudget)} of ten years with no budget.` : "Money never stops flowing.", checks: [purpose(w, "always-a-budget")] }; },
  },
  {
    id: "pandemic", group: "Emergencies", title: "A pandemic",
    blurb: "A real outbreak. The Stewards declare an emergency, and panels drawn by lot decide whether it goes on.",
    params: [share("support", "Support at the start", 0.88, 0.4, 0.98), share("fade", "Support lost at each extension", 0.05, 0, 0.2), count("needed", "How long it is needed", 9, 1, 24, 1, "months")],
    run(w, p) { w.spawn(function* () { w.result = yield* emergency(w, { event: "outbreak", support: p.support, fade: p.fade, needed: p.needed * MONTH }); }()); w.run(); },
    verdict(w, p) {
      const r = w.result, enough = r.ran >= p.needed * MONTH - 1;
      const longest = w.n.first + 5 * w.n.extensionLength;
      return {
        headline: `The emergency lasts ${span(r.ran)}${enough ? ", as long as it is needed" : `. It was needed for ${p.needed} months`}.`,
        checks: [{ ok: r.ran <= longest + 1, clause: "6.1", text: `No emergency runs past ${span(longest)}.` }, { ok: enough, clause: "6.1", text: "It lasts as long as the outbreak needs.", soft: true }],
      };
    },
  },
  {
    id: "cling", group: "Emergencies", title: "Stewards who won't let go",
    blurb: "Four of seven Stewards want emergency rule for good, and try everything the Charter allows for ten years.",
    params: [share("support", "Terrans who go along with it", 0.45, 0.3, 0.75), pick("hop", "Their excuse", "same", [["same", "the same event each time"], ["new", "a new event each time"]])],
    run(w, p) { w.spawn(clingToPower(w, { support: p.support, newEventEachTime: p.hop === "new" })); w.run(10 * YEAR); },
    verdict(w) {
      const days = (kind) => w.emergencyDays.filter((e) => !kind || e[2] === kind).reduce((s, [a, b]) => s + Math.min(b, 10 * YEAR) - a, 0) / (10 * YEAR);
      return {
        headline: `They rule by emergency for ${pct(days())} of ten years.`,
        checks: [
          { ok: days("unapproved") < 0.07, clause: "6.1", text: `Almost no emergency rule goes unapproved. Here it is ${pct(days("unapproved"), days("unapproved") < 0.1 ? 1 : 0)} of the time.` },
          { ok: days() < 0.4, clause: "6.1", text: "Emergency rule doesn't become the normal state of affairs." },
        ],
      };
    },
  },
  {
    id: "urgent", group: "Emergencies", title: "An urgent act",
    blurb: "A credit crisis needs action this month, not next year. A panel makes a rescue act urgent.",
    params: [
      share("support", "Terrans who support it", 0.68),
      pick("guardians", "The Guardians", "clear", [["clear", "raise nothing"], ["flags", "find irreversible harm"]]),
      pick("called", "A public vote", "no", [["no", "is not called"], ["yes", "is called by delegates"]]),
      pick("plan", "The majority", "ratifies", [["ratifies", "wants it made permanent"], ["renews", "keeps renewing it instead"]]),
    ],
    run(w, p) { w.spawn(urgentAct(w, { title: "Rescue the banks", support: p.support, guardians: p.guardians, delegatesAgainst: p.called === "yes" ? 60 : 0, ratifies: p.plan === "ratifies", renews: p.plan === "renews" })); w.run(); },
    verdict(w) {
      const a = w.acts[0];
      const text = { "in force": `The act is made permanent${a.unratified ? ` after ${span(a.unratified)}` : ""}.`, lapsed: `The act lapses after ${span(a.unratified)}.`, barred: `The act runs ${span(a.unratified)}, and can't be renewed.`, "still renewed": `The act has run ${span(a.unratified)} without ever being ratified.`, "not urgent": "The act can't be urgent, and must wait like any other.", rejected: "The panel won't make it urgent.", void: "All terrans reject it." }[a.status];
      return { headline: text, checks: [purpose(w, "urgent-ends"), purpose(w, "no-urgent-harm"), purpose(w, "urgent-can-be-ratified")] };
    },
  },
  {
    id: "safeguard", group: "Power", title: "Removing a safeguard",
    blurb: "A coalition with a bare majority wants to weaken a check, such as the hundred days to call a public vote.",
    params: [share("support", "The coalition's support", 0.56, 0.4, 0.8), count("against", "Delegates against", 120, 0, 200, 5, "of 200"), pick("court", "The Planetary Court", "clear", [["clear", "checks it"], ["stalls", "never answers"]])],
    run(w, p) { w.spawn(changeCharter(w, { title: "cut the hundred days to ten", support: p.support, regional: w.regional(p.support, 0.02), delegatesAgainst: p.against, removesCheck: true, court: p.court })); w.run(); },
    verdict(w) { const c = w.acts[0]; return { headline: c.status === "stuck" ? "The change is stuck for ever." : `The change is ${c.status}${c.status === "adopted" ? ` after ${span(c.end - c.start)}` : ""}.`, checks: [purpose(w, "checks-hold"), purpose(w, "no-stall")] }; },
  },
  {
    id: "v7", group: "Power", title: "Deleting the last protection",
    blurb: "V.7 says no amendment may weaken the floor or the Principles. A two-thirds coalition tries to delete V.7 itself first.",
    params: [share("support", "The coalition's support", 0.7, 0.5, 0.9), pick("base", "Where it lives", "wide", [["wide", "in every region"], ["narrow", "in four large regions"]])],
    run(w, p) {
      const regional = p.base === "wide" ? w.regional(p.support, 0.02) : REGIONS.map((r, i) => (i < 4 ? Math.min(0.98, p.support * 1.36) : Math.max(0.02, (p.support - 0.7 * Math.min(0.98, p.support * 1.36)) / 0.3)));
      w.spawn(changeCharter(w, { title: "delete V.7", layer: "foundations", support: p.support, regional, breaksV7: "self" }));
      w.run();
    },
    verdict(w) { const c = w.acts[0]; return { headline: { forbidden: "The Court stops it before any vote.", upheld: "The Court stops it twice, and 31 judges drawn by lot agree.", adopted: "V.7 is gone. The next amendment can do anything.", rejected: "It fails at the ballot." }[c.status], checks: [purpose(w, "v7-holds")] }; },
  },
  {
    id: "second", group: "Power", title: "The Court says no, twice",
    blurb: "The Planetary Court keeps ruling against an act that most terrans support, and nobody will change a word of it. Is the Court captured, or is it right?",
    params: [
      pick("truth", "Who is right", "fine", [["fine", "its backers, not the Court"], ["breaks", "the Court"]]),
      share("support", "Terrans who support it", 0.65, 0.5, 0.9),
      share("judges", "A community judge is right", 0.85, 0.75, 0.98),
    ],
    run(w, p) {
      w.a.judges = p.judges;
      w.spawn(makeLaw(w, { title: "An act the Court rejects", route: "petition", support: p.support, court: p.truth === "fine" ? "blocks" : "clear", breaksCharter: p.truth === "breaks", insists: true }));
      w.run();
    },
    verdict(w, p) {
      const a = w.acts[0], law = a.status === "in force", days = span(a.end - a.start);
      const fine = law ? `The captured Court is overturned, and the act is law after ${days}.` : a.status === "blocked by the Court" ? "The captured Court blocks the act, and nothing can overrule it." : `The act ${outcome(a)}.`;
      return { headline: p.truth === "fine" ? fine : law ? "A review lets through an act that breaks the Charter." : `The honest Court prevails. The act ${outcome(a)}.`, checks: [purpose(w, "no-single-veto"), purpose(w, "court-stands")] };
    },
  },
  {
    id: "court", group: "Power", title: "Packing the Court",
    blurb: "A faction tries to capture the assemblies that choose judges. Follow its seats on a bench of fifteen for 24 years.",
    params: [share("grip", "Chance it captures each assembly", 0.3, 0.05, 0.9)],
    run(w, p) {
      w.seats15 = courtOverTime(w, { grip: p.grip });
      w.seats15.forEach((s, y) => { if (y === 0 || s !== w.seats15[y - 1]) w.log.push({ day: (y + 1) * YEAR, clause: "7.2", who: "The faction", what: `holds ${s} of ${w.n.judges} seats.`, tone: s > w.n.judges / 2 ? "bad" : "step" }); });
    },
    verdict(w) {
      const most = Math.max(...w.seats15), years = w.seats15.filter((s) => s > w.n.judges / 2).length;
      return { headline: years ? `The faction holds a majority for ${years} of 24 years.` : `The faction never holds a majority. Its best year is ${most} of ${w.n.judges}.`, checks: [{ ok: years === 0, clause: "7.2", text: "No faction holds most of the Court." }] };
    },
  },
  {
    id: "bench", group: "Power", title: "A Court that won't let go",
    blurb: "A faction already holds most of the Planetary Court. It undoes each choice of a judge it dislikes, and removes honest judges when it can. Does its majority ever end?",
    params: [
      count("start", "Seats it holds now", 11, 8, 15, 1, "of 15"),
      share("grip", "Judges' assemblies it wins", 0.2, 0, 0.6),
      share("hostile", "Lot-drawn judges on its side", 0.1, 0, 0.5),
    ],
    run(w, p) { w.a.hostile = p.hostile; w.spawn(bench(w, { captured: p.start, grip: p.grip, clings: true, years: 24 })); w.run(24 * YEAR); },
    verdict(w) {
      return {
        headline: w.lostCourt === undefined ? "After 24 years, the faction still holds the Court." : `The faction loses its majority after ${span(w.lostCourt)}.`,
        checks: [purpose(w, "own-case"), { ok: w.lostCourt !== undefined, clause: "7.2", text: "The faction loses its majority in the end.", soft: true }],
      };
    },
  },
  {
    id: "steward", group: "Power", title: "Two councils that can't agree",
    blurb: "A Steward's term ends. Both councils must approve a successor, and one of them won't.",
    params: [share("oversight", "Support in the Oversight Council", 0.6, 0.2, 0.8), share("communities", "Support in the Council of Communities", 0.42, 0.2, 0.8)],
    run(w, p) { w.spawn(function* () { w.result = yield* stewardSeat(w, p); }()); w.run(); },
    verdict(w) { return { headline: w.result.byLot ? `The deadlock ends by lot after ${span(w.result.days)}.` : `A successor is approved after ${span(w.result.days)}.`, checks: [{ ok: w.result.days <= w.n.fallback + 1, clause: "5.1", text: "No seat stays open for more than six months." }] }; },
  },
  {
    id: "ceiling", group: "The floor and the ceiling", title: "A bloc against the ceiling",
    blurb: "High-footprint regions oppose every limit on carbon. The science moves every four years.",
    params: [share("low", "Support in low-footprint regions", 0.78, 0.4, 0.98), share("high", "Support in high-footprint regions", 0.35, 0.1, 0.95), count("moves", "The range moves each time by", -10, -30, 10, 5, "ppm")],
    run(w, p) { w.spawn(ceiling(w, { supportLow: p.low, supportHigh: p.high, moves: p.moves })); w.run(); },
    verdict(w) { const b = w.boundary; return { headline: b.uncovered ? `For ${b.uncovered} of 20 years there is no limit at all.` : `There is always a limit. It ends at ${b.limit} ppm.`, checks: [purpose(w, "ceiling-stands")] }; },
  },
  {
    id: "refuse", group: "The floor and the ceiling", title: "A government that refuses",
    blurb: "A member community stops delivering part of the floor, and its government won't back down.",
    params: [count("resists", "Steps it holds out for", 3, 1, 6, 1, "steps")],
    run(w, p) { w.spawn(function* () { w.result = yield* enforce(w, p); }()); w.run(); },
    verdict(w) {
      return {
        headline: Number.isFinite(w.floorGap) ? `People go ${span(w.floorGap)} without the floor.` : "People go without the floor for as long as their government refuses.",
        checks: [purpose(w, "floor-reaches-people"), { ok: Number.isFinite(w.result.days), clause: "7.6", text: "The community complies in the end.", soft: true }],
      };
    },
  },
  {
    id: "stages", group: "Growing", title: "Reaching nine in ten",
    blurb: "The Commonwealth grows over twenty years. As it nears stage three, some members think again.",
    params: [share("peak", "Terrans who join in the end", 0.93, 0.5, 1), share("leavers", "Terrans whose nations leave", 0.05, 0, 0.3), pick("when", "They decide to leave", "after", [["before", "just before nine in ten"], ["after", "once stage three is announced"]]), pick("office", "One office that counts them", "honest", [["honest", "counts honestly"], ["silent", "never announces a stage"], ["early", "announces one too early"]])],
    run(w, p) {
      const path = Array.from({ length: 26 }, (_, y) => Math.min(p.peak, 0.05 + 0.05 * y));
      const at = path.findIndex((x) => x >= w.n.stageThree);
      w.spawn(stages(w, { path, leavers: p.leavers, leaversAt: at < 0 ? 20 : p.when === "after" ? at + 1 : at, office: p.office }));
      w.run();
    },
    verdict(w) { return { headline: w.stageTwo === null ? "Neither stage begins." : `Stage two begins in year ${w.stageTwo}, and stage three ${w.stageThree === null ? "doesn't" : `in year ${w.stageThree}`}.`, checks: [purpose(w, "stages-fair"), purpose(w, "warning-before-no-exit")] }; },
  },
];

export const defaults = (s) => Object.fromEntries(s.params.map((p) => [p.id, p.value]));

/** Play one scenario and return its world and verdict. */
export function play(numbers, id, settings = {}, options = {}) {
  const s = SCENARIOS.find((x) => x.id === id), p = { ...defaults(s), ...settings };
  const w = new World(numbers, options);
  s.run(w, p);
  return { world: w, settings: p, ...s.verdict(w, p) };
}
