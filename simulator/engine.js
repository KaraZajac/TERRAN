// SPDX-License-Identifier: CC0-1.0
//
// The engine of the Terran Charter simulator: a small discrete-event model of the
// Charter's procedures. Every step it logs cites the clause it follows, and every
// number comes from schedules/numbers.yaml by way of numbers.js.
//
// It models procedures, not people. Support, delay and bad faith are inputs. Where
// the Charter doesn't say what happens, ASSUME holds the simulator's stand-in.

export const YEAR = 365;
export const MONTH = 365 / 12;

// What the Charter leaves open, and what the simulator does instead.
export const ASSUME = {
  votingDay: 258, // day of the year of the yearly voting day (3.5 sets no date)
  assign: [20, 85], // days the Agenda Council takes to assign a proposal when it doesn't stall
  draft: [90, 330], // days an assembly takes to draft
  redraft: [60, 180], // days to redraft after a rejection or a failed check
  check: [20, 85], // days the Court and the Guardians take when they don't stall
  panelPrep: 30, // days to seat and brief a deciding panel
  panelDays: 3,
  councilDays: [15, 80], // days the Council of Communities takes to vote on a ceiling act
  regionSpread: 0.05, // how far support varies between regions (standard deviation)
  voteNoise: 0.01, // how far a public vote can land from true support
  volunteers: 0.03, // share of those drawn who serve when service is voluntary
  duty: 0.35, // share who serve when service is a duty with an easy way out
  case: [120, 540], // days the Court takes to decide a case
  judges: 0.85, // how often a community judge sees an act rightly (7.12)
  hostile: 0, // share of community judges in a movement that wants the wrong answer
  hollow: 0.35, // support for an act that an assembly has rewritten so that it fails
};

export const ASSUMPTIONS = [
  ["3.5", "Voting day falls in mid-September. The Charter fixes the same date each year, but doesn't say which."],
  ["3.3", "An assembly usually drafts in 3 to 11 months, and redrafts in 2 to 6."],
  ["5.1", "The councils approve Stewards by simple majority. The Charter names no majority."],
  ["7.6", "The Planetary Court takes 4 to 18 months to decide a case. The Charter sets no limit."],
  ["4.3", "About 3% of those drawn serve if service is voluntary, and 35% if it is a duty they can refuse on conscience."],
  ["7.12", "A community judge who reviews the Court sees an act rightly 85% of the time."],
  ["3.10", "An act that an assembly rewrites to fail keeps 35% support."],
  ["Schedule 3", "Ten made-up regions stand in for the real ones, which aren't chosen yet."],
];

// Ten illustrative regions: share of terrans, and footprint per person (1 = the world's average).
export const REGIONS = [
  { name: "A", pop: 0.25, foot: 0.5 }, { name: "B", pop: 0.2, foot: 1.4 }, { name: "C", pop: 0.16, foot: 0.3 },
  { name: "D", pop: 0.09, foot: 0.7 }, { name: "E", pop: 0.08, foot: 0.9 }, { name: "F", pop: 0.07, foot: 1.2 },
  { name: "G", pop: 0.05, foot: 2.6 }, { name: "H", pop: 0.05, foot: 1.8 }, { name: "I", pop: 0.04, foot: 3.2 },
  { name: "J", pop: 0.01, foot: 2.2 },
];

// How the drafts differ. The seventh is the Charter now; the others show what each fix changed.
export const DRAFTS = {
  3: { name: "Third draft", panel: 0.5, regionShare: 0, lock: false, refusedNeedsPanel: false, ladder: false, confirm: 0.5, urgent: 0.5, urgentRenews: true, urgentWaitsInside: false, flaggedCanBeUrgent: true, deadlines: false, budgetContinues: false, budgetCallable: true, ceilingDefault: false, councilStop: false, v7Self: false, foundationsRegions: false, judges: "thirds", callCap: false, duty: false, stageWarning: false, leaveByVote: false, dutiesSurvive: false, floorDirect: false, founding: false, agendaLimit: false, onePercentVote: false, newEvent: 0, rejectedGoesOn: false, sponsorsAccept: false, review: false, returnDeadline: false, agendaDefault: false, revoteSoon: false, ownChoices: false, ownSeats: false, reviewChanges: false, askOnce: false, calledIn: false, twoOfThree: false },
  4: { name: "Fourth draft", panel: 0.53, regionShare: 1, lock: true, refusedNeedsPanel: true, ladder: false, confirm: 0.53, urgent: 0.5, urgentRenews: true, urgentWaitsInside: false, flaggedCanBeUrgent: true, deadlines: false, budgetContinues: false, budgetCallable: true, ceilingDefault: false, councilStop: false, v7Self: false, foundationsRegions: true, judges: "thirds", callCap: false, duty: false, stageWarning: true, leaveByVote: false, dutiesSurvive: false, floorDirect: false, founding: false, agendaLimit: false, onePercentVote: false, newEvent: 0, rejectedGoesOn: false, sponsorsAccept: false, review: false, returnDeadline: false, agendaDefault: false, revoteSoon: false, ownChoices: false, ownSeats: false, reviewChanges: false, askOnce: false, calledIn: false, twoOfThree: false },
  5: { name: "Fifth draft", panel: 0.53, regionShare: 1, lock: true, refusedNeedsPanel: true, ladder: true, confirm: 0.53, urgent: 0.6, urgentRenews: false, urgentWaitsInside: true, flaggedCanBeUrgent: false, deadlines: true, budgetContinues: true, budgetCallable: false, ceilingDefault: true, councilStop: true, v7Self: true, foundationsRegions: true, judges: "yearly", callCap: true, duty: true, stageWarning: true, leaveByVote: true, dutiesSurvive: true, floorDirect: true, founding: true, agendaLimit: true, onePercentVote: true, newEvent: 1, rejectedGoesOn: false, sponsorsAccept: false, review: false, returnDeadline: false, agendaDefault: false, revoteSoon: false, ownChoices: false, ownSeats: false, reviewChanges: false, askOnce: false, calledIn: false, twoOfThree: false },
};
DRAFTS[6] = { ...DRAFTS[5], name: "Sixth draft", rejectedGoesOn: true, sponsorsAccept: true, review: true, returnDeadline: true, agendaDefault: true, revoteSoon: true, countDeadline: true, auditDeadline: true };
DRAFTS[7] = { ...DRAFTS[6], name: "Seventh draft", ownChoices: true, ownSeats: true, reviewChanges: true, askOnce: true, calledIn: true, twoOfThree: true, rightsTakeMore: true, lateVote: true, undoDeadline: true };

// Which body acts at each step, in the order the page draws them.
export const LANES = ["Terrans", "Agenda Council", "Assemblies", "The courts", "Guardians", "Panels by lot", "Council of Communities", "Stewards", "Offices and members", "The law itself"];
const LANE_OF = [
  [/^(The act|The limit|The urgent act|The old limit|By default|A ceiling act|The new budget|The change|The seat|The emergency|Every emergency|The Charter)\b/, 9],
  [/^(The law)\b/, 9], [/^(All terrans|Terrans|The petition|The sponsors|No one|A coalition|The majority)\b/, 0], [/Agenda Council/, 1], [/^The assembly/, 2], [/Court|[Jj]udges|^The (rulings|faction)/, 3], [/Guardians/, 4], [/[Pp]anel (?!publishes)/, 5], [/ panel$|^A fresh panel|^A deciding panel|^A second panel/, 5],
  [/Council of Communities|delegates|^Candidate/, 6], [/Steward/, 7],
];
export const laneOf = (who) => (LANE_OF.find(([rx]) => rx.test(who)) || [0, 8])[1];

// Rules the Charter doesn't have, to test before proposing them: a switch, and what it would say.
// Clauses 3.10, 7.12 and 7.13 and the changes to 5.3 and 9.3 began here. options.js holds the comparisons.
export const IDEAS = {};

/** A seeded random number generator, so that a run can be repeated exactly. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const pct = (x, d = 0) => `${(100 * x).toFixed(d)}%`;

/** Whether `yes` of `n` reaches a share. A share of exactly one half means a bare majority. */
export function reaches(yes, n, share) {
  return share === 0.5 ? yes > n / 2 : yes >= Math.ceil(share * n - 1e-9);
}

/** Days as a person would say them. */
export function span(days) {
  if (!Number.isFinite(days)) return "for ever";
  const d = Math.round(days);
  if (d < 60) return `${d} day${d === 1 ? "" : "s"}`;
  if (d < 720) return `${Math.round(d / MONTH)} months`;
  return `${(d / YEAR).toFixed(1).replace(/\.0$/, "")} years`;
}

export class World {
  constructor(numbers, { seed = 1, draft = 5, assume = {}, override = {} } = {}) {
    const v = (id) => (id in override ? override[id] : numbers[id]);
    this.rule = { ...DRAFTS[draft], ...(override.rule || {}) };
    this.draft = draft;
    this.a = { ...ASSUME, ...assume };
    this.rand = rng(seed);
    if (this.rule.panel !== 0.5) this.rule.panel = v("panel-majority");
    if (this.rule.confirm !== 0.5) this.rule.confirm = v("panel-majority");
    if (this.rule.urgent !== 0.5) this.rule.urgent = v("urgent-majority");
    this.n = {
      panel: v("panel-size"), ceilingPanel: v("ceiling-panel"), ceilingShare: 2 / 3,
      million: v("assembly-signatures"), onePercent: v("vote-petition"), callShare: v("veto-petition"),
      spread: v("petition-spread"), regionShare: v("petition-region-share"), window: v("signature-window") * MONTH,
      draft: v("draft-deadline") * MONTH, extension: v("draft-extension") * MONTH, check: v("check-days"),
      urgentCheck: v("urgent-check-days"), call: v("veto-days"), callCouncil: v("veto-council"), callCap: v("council-calls"),
      bar: v("rejected-wait") * YEAR, lock: v("popular-lock") * YEAR, longView: v("long-view-wait") * YEAR,
      urgentLife: v("urgent-lapse") * YEAR, urgentRepeat: v("urgent-repeat") * YEAR,
      first: v("emergency-days"), confirm: v("confirm-days"), emergencyPanel: v("emergency-panel"),
      extensionLength: v("extension-length") * MONTH, second: v("extension-second"), step: v("extension-step") / 100, cap: v("extension-cap"),
      redeclare: v("redeclare-wait") * YEAR, newEvent: v("new-event-share"), assign: v("assign-days"), cutoff: v("ballot-cutoff"), council: v("coc-size"), councilMin: v("coc-min"),
      sponsors: v("petition-days"), audit: v("audit-days"), undo: v("revote-days") + v("revote-ruling-days"), reviewJudges: v("review-judges"), reviewShare: 2 / 3, reviewDays: v("review-days"), changeJudges: v("change-judges"), callIn: v("call-in-days"), rulePanel: v("rule-panel"), objection: v("objection-window"),
      judges: v("judges"), judgeTerm: v("judge-term") * YEAR, stewards: v("stewards"), stewardTerm: v("steward-term") * YEAR,
      stewardRound: v("steward-round") * YEAR, fallback: v("steward-fallback") * MONTH, removal: 2 / 3,
      suspension: v("steward-suspension"), suspended: v("stewards-suspended"),
      stageTwo: v("stage-two"), stageThree: v("stage-three"), stageWait: v("stage-three-wait") * YEAR, notice: v("leave-notice") * YEAR,
    };
    this.day = 0;
    this.seq = 0;
    this.queue = [];
    this.log = [];
    this.acts = [];
    this.locks = new Map(); // subject -> { until, result } after a vote of all terrans (3.7)
    this.urgentUntil = new Map(); // subject -> day before which it can't be made urgent again (6.4)
    this.ballots = new Map(); // voting day -> questions waiting for it
    this.ballotSizes = [];
    this.ladder = new Map(); // event -> { extensions, lastEnd }: extensions follow the outbreak or event (6.1)
    this.refused = new Map(); // hazard -> day a panel last refused it: refusals follow the hazard (6.1)
    this.emergencyDays = [];
    this.calls = new Map(); // year -> calls joined by each delegate (3.5)
    this.breaches = [];
    this.spans = [];
    this.seats = REGIONS.map((r) => Math.max(this.n.councilMin, Math.round(this.n.council * r.pop)));
  }

  // ---- chance -------------------------------------------------------------------

  between([lo, hi]) { return lo + (hi - lo) * this.rand(); }
  chance(p) { return this.rand() < p; }
  normal() { return Math.sqrt(-2 * Math.log(1 - this.rand())) * Math.cos(2 * Math.PI * this.rand()); }
  binomial(n, p) { let k = 0; for (let i = 0; i < n; i++) if (this.rand() < p) k++; return k; }

  /** Support in each region, varying around an overall level but averaging to it. */
  regional(support, spread = this.a.regionSpread) {
    const raw = REGIONS.map(() => support + spread * this.normal());
    const mean = raw.reduce((s, x, i) => s + x * REGIONS[i].pop, 0);
    return raw.map((x) => clamp(x - mean + support));
  }

  // ---- time ---------------------------------------------------------------------

  spawn(process, delay = 0) { this.#push(this.day + delay, process); return process; }
  #push(day, process, value) {
    const item = { day, seq: this.seq++, process, value };
    let i = this.queue.push(item) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.#before(this.queue[p], this.queue[i])) break;
      [this.queue[p], this.queue[i]] = [this.queue[i], this.queue[p]];
      i = p;
    }
  }
  #before(a, b) { return a.day < b.day || (a.day === b.day && a.seq < b.seq); }
  #pop() {
    const top = this.queue[0], last = this.queue.pop();
    if (this.queue.length) {
      this.queue[0] = last;
      for (let i = 0; ;) {
        let m = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < this.queue.length && this.#before(this.queue[c], this.queue[m])) m = c;
        if (m === i) break;
        [this.queue[m], this.queue[i]] = [this.queue[i], this.queue[m]];
        i = m;
      }
    }
    return top;
  }

  /** Run every process until the given day. A process yields a number of days to wait, or { vote }. */
  run(until = 40 * YEAR) {
    while (this.queue.length && this.queue[0].day <= until) {
      const { day, process, value } = this.#pop();
      this.day = day;
      if (typeof process === "function") { process(this); continue; }
      const step = process.next(value);
      if (step.done) continue;
      if (typeof step.value === "number") {
        if (Number.isFinite(step.value)) this.#push(this.day + Math.max(0, step.value), process);
      } else if (step.value.vote) this.#ballot(process, step.value.vote);
    }
    this.day = Math.max(this.day, Math.min(until, this.day));
    return this;
  }

  // ---- votes --------------------------------------------------------------------

  nextVotingDay(from = this.day) {
    const earliest = from + this.n.cutoff;
    let y = Math.floor(earliest / YEAR);
    while (y * YEAR + this.a.votingDay < earliest) y++;
    return y * YEAR + this.a.votingDay;
  }

  #ballot(process, question) {
    const day = question.notBefore ? this.nextVotingDay(Math.max(this.day, question.notBefore - this.n.cutoff)) : this.nextVotingDay();
    if (!this.ballots.has(day)) {
      this.ballots.set(day, []);
      this.#push(day, (w) => {
        const questions = w.ballots.get(day);
        w.ballotSizes.push(questions.length);
        for (const q of questions) w.#push(day, q.process, w.#count(q.question));
      });
    }
    this.ballots.get(day).push({ process, question });
  }

  /** The result of a vote of all terrans (3.5, V.4, V.5). */
  #count({ support, regional, rule = "majority" }) {
    const yes = clamp(support + this.a.voteNoise * this.normal());
    const regions = (regional || this.regional(support)).map((x) => clamp(x + this.a.voteNoise * this.normal()));
    const most = regions.filter((x) => x > 0.5).length > REGIONS.length / 2;
    const need = { majority: yes > 0.5, articles: yes > 0.5 && most, foundations: yes >= 2 / 3, foundationsRegions: yes >= 2 / 3 && most }[rule];
    return { yes, regionsYes: regions.filter((x) => x > 0.5).length, passed: need, day: this.day };
  }

  /** Support as a panel would show it, given who agrees to serve (4.3). */
  panelSupport(support, movement) {
    if (!movement) return support;
    const others = this.rule.duty ? this.a.duty : this.a.volunteers;
    const inside = movement.share * movement.accepts, outside = (1 - movement.share) * others;
    return (inside * (movement.for ? 1 : 0) + outside * support) / (inside + outside);
  }

  /** A panel votes. Returns the yes votes, the size, and whether the share was reached. */
  panel(support, share, size = this.n.panel) {
    const yes = this.binomial(size, support);
    return { yes, size, share: yes / size, passed: reaches(yes, size, share) };
  }

  /** The Council of Communities votes, each delegate following their region's support. */
  councilVote(regional) {
    const higher = [...REGIONS.keys()].sort((a, b) => REGIONS[b].foot - REGIONS[a].foot).slice(0, Math.ceil(REGIONS.length / 2));
    const tally = { yes: 0, all: 0, highYes: 0, highAll: 0, lowYes: 0, lowAll: 0 };
    this.seats.forEach((seats, i) => {
      const yes = this.binomial(seats, regional[i]), group = higher.includes(i) ? "high" : "low";
      tally.yes += yes; tally.all += seats; tally[`${group}Yes`] += yes; tally[`${group}All`] += seats;
    });
    return tally;
  }

  /** Whether a faction of delegates can call a vote, within each delegate's yearly limit (3.5). */
  councilCall(faction) {
    const need = Math.ceil(this.n.callCouncil * this.n.council - 1e-9), year = Math.floor(this.day / YEAR);
    if (faction < need) return false;
    if (!this.rule.callCap) return true;
    if (!this.calls.has(year)) this.calls.set(year, new Array(this.n.council).fill(0));
    const used = this.calls.get(year);
    const free = [];
    for (let i = 0; i < faction && free.length < need; i++) if (used[i] < this.n.callCap) free.push(i);
    if (free.length < need) return false;
    free.forEach((i) => used[i]++);
    return true;
  }

  /** Whether signatures reach their number with the spread 3.1 asks. `signers` is the share signing in each region. */
  spreadMet(signers, needShare) {
    const total = signers.reduce((s, x, i) => s + x * REGIONS[i].pop, 0);
    if (total < needShare) return false;
    const floor = this.rule.regionShare ? this.n.regionShare * needShare : 1e-9;
    return signers.filter((x, i) => x * REGIONS[i].pop >= floor).length >= Math.ceil(this.n.spread * REGIONS.length - 1e-9);
  }

  // ---- the record ---------------------------------------------------------------

  say(clause, who, what, tone = "step", about) { this.log.push({ day: this.day, clause, who, what, tone, about }); }

  /** A stretch of time worth showing: a law in force, an emergency, a gap. */
  mark(from, to, what, tone = "good") { if (to > from) this.spans.push({ from, to, what, tone }); }

  /** Note that something the Charter forbids in spirit has happened. */
  breach(rule, what) { this.breaches.push({ day: this.day, rule, what }); }

  act(spec) {
    const act = { title: "An act", support: 0.6, route: "stewards", assembly: "drafts", court: "clear", guardians: "clear", calls: "none", status: "proposed", history: [], start: this.day, ...spec };
    act.subject ??= act.title;
    act.regional ??= this.regional(act.support);
    this.acts.push(act);
    return act;
  }

  settle(act, status) { act.status = status; act.end = this.day; }
}

// ---- Making law: 3.1 to 3.10, 7.12, 8.4 ---------------------------------------------

/** Note that one body has buried a law that a panel would pass. */
function buried(w, act, who) {
  if (act.support >= 0.56) w.breach("no-single-veto", `${who} buried “${act.title}”, which ${pct(act.support)} of terrans support`);
}

/** The checks before a vote (3.4): how long the act is held, and what the Court and the Guardians found in time. */
function* checks(w, act, limit) {
  const begin = w.day;
  const court = act.court === "stalls" ? Infinity : w.between(w.a.check) * (limit / w.n.check);
  const guardians = act.guardians === "stalls" ? Infinity : w.between(w.a.check) * (limit / w.n.check);
  const done = Math.max(court, guardians);
  let held = 0;
  if (done > limit && w.rule.deadlines) {
    yield limit;
    held = begin + Math.min(done, 3 * limit);
    w.say("3.4", done === Infinity ? "The Court or the Guardians" : "The checks", `run past their ${Math.round(limit)} days, so the ${w.rule.lateVote ? "vote goes ahead" : "panel may vote"} without them. The act must still wait up to ${span(3 * limit)} in all.`, "warn", act);
  } else if (done === Infinity) {
    w.say("3.4", act.court === "stalls" ? "The Planetary Court" : "The Guardians", "never finish their check, and nothing makes them.", "bad", act);
    w.settle(act, "stuck");
    w.breach("no-stall", `“${act.title}” is held for ever by a check with no deadline`);
    return { stuck: true };
  } else {
    yield done;
    w.say("3.4", "The Court, the red team and the Guardians", `finish their checks in ${span(done)}.`, "step", act);
  }
  const inTime = (days) => days <= Math.max(limit, held - begin);
  return {
    held,
    ruledOut: inTime(court) && !act.cleared && (act.court === "blocks" || !!act.breaksCharter),
    flagged: act.guardians === "flags" && inTime(guardians),
  };
}

/**
 * The Court rules against an act, rightly or not, before its vote or after (3.4, 7.1).
 * Returns "mend" if the act comes back for another try, "ahead" if a review overturns the Court, "alone" if a
 * petition leaves an assembly that won't send it back (3.3, 3.10), or "dead".
 */
function* ruledAgainst(w, act, after) {
  act.rulings = (act.rulings || 0) + 1;
  const real = act.breaksCharter, again = act.rulings > 1 ? ", again" : "";
  w.say(after ? "7.1" : "3.4", "The Planetary Court", `${after ? "strikes the act down" : "finds that the act breaks the Charter"}${again}.`, real ? "step" : "warn", act);
  if (w.rule.review && act.rulings >= 2) {
    if (yield* secondOpinion(w, act)) { act.cleared = true; return "ahead"; }
    w.say("7.12", "The rulings", `stand, and the act can't return for ${span(w.n.bar)}.`, "end", act);
    if (real) { w.settle(act, "barred"); return "dead"; }
    yield w.n.bar; // the Court was wrong and so was the review, so its backers try again
    return "mend";
  }
  if (act.rulings === 3) {
    w.say("7.1", "The Planetary Court", real ? "has now said no three times, and its supporters give up." : "will never let this act through, and nothing can overrule it.", real ? "end" : "bad", act);
    w.settle(act, "blocked by the Court");
    if (!real) buried(w, act, "The Planetary Court");
    return "dead";
  }
  if (act.assembly === "flaws" && !act.own) {
    if (!w.rule.returnDeadline) {
      w.say("3.4", "The assembly", "never mends the act, and nothing makes it.", "bad", act);
      w.settle(act, "stuck");
      w.breach("no-stall", `“${act.title}” is buried by an assembly that never sends it back`);
      return "dead";
    }
    yield w.n.draft;
    w.say("3.3", "The assembly", `has the act back for ${span(w.n.draft)} and never mends it.`, "warn", act);
    if (act.route !== "petition") { w.settle(act, "rejected"); return "dead"; }
    act.own = "the assembly never sent it back";
    act.breaksCharter = false; // the flaw was the assembly's, not the petition's
    w.say("3.10", "The petition", "goes on as it was signed.", "step", act);
    return "alone";
  }
  yield w.between(w.a.redraft);
  if (real && !act.insists) act.breaksCharter = false;
  w.say("3.4", act.own ? "The sponsors" : "The assembly", real && act.insists ? "sends it back with nothing changed." : "mends the act and sends it back.", real && act.insists ? "warn" : "step", act);
  return "mend";
}

/** Judges drawn by lot vote on whether something keeps to the Charter, and two-thirds must say that it does. `bad` is the truth. */
export function judgesByLot(w, bad, n) {
  const { judges, hostile } = w.a, yes = w.binomial(n, bad ? hostile + (1 - hostile) * (1 - judges) : (1 - hostile) * judges);
  return { yes, n, clears: reaches(yes, n, w.n.reviewShare) };
}

/** Community judges, drawn by lot, look again at the Court's rulings (7.12). Returns whether they overturn them. */
function* secondOpinion(w, act) {
  yield w.between([30, w.n.reviewDays]);
  const n = act.takesRight && w.rule.rightsTakeMore ? w.n.changeJudges : w.n.reviewJudges, { yes: forIt, clears: over } = judgesByLot(w, act.breaksCharter, n); // 31 for what V.7 protects
  w.say("7.12", "A review by community judges", `finds ${forIt} of ${n} for the act, and ${Math.ceil(n * w.n.reviewShare - 1e-9)} are needed. The Court is ${over ? "overturned" : "upheld"}.`, over && !act.breaksCharter ? "good" : over ? "bad" : "step", act);
  if (over && act.breaksCharter) w.breach("court-stands", `a review let “${act.title}” through, though it breaks the Charter`);
  return over;
}

/** The detailed rules a law needs, each called in by an assembly that approves none (5.3). Returns whether the law gets them. */
function* detailedRules(w, act, count = act.rules ?? 3) {
  for (let k = 1; k <= count; k++) {
    yield w.between([45, 100]) + w.n.objection;
    w.say("5.3", "The assembly", `calls in rule ${k} of ${count}, and won't approve it.`, "warn", act);
    if (!w.rule.calledIn) {
      w.say("5.3", "The law", "has none of the rules it needs, and nothing makes the assembly answer.", "bad", act);
      w.settle(act, "starved");
      if (act.support >= 0.56) w.breach("rules-arrive", `an assembly left “${act.title}” without its rules, though ${pct(act.support)} of terrans support it`);
      buried(w, act, "An assembly that starved it");
      return false;
    }
    yield w.n.callIn;
    const p = w.panel(act.support, 0.5, w.n.rulePanel);
    w.say("5.3", `A fresh panel of ${w.n.rulePanel}`, `decides after ${w.n.callIn} days, with ${pct(p.share, 1)} for the rule. It ${p.passed ? "takes effect" : "fails, and the Stewards write another"}.`, p.passed ? "good" : "warn", act);
    if (!p.passed) k--;
  }
  w.settle(act, "in force");
  w.say("5.3", "The law", `has all its rules, ${span(w.day - act.start)} after it was proposed.`, "good", act);
  return true;
}

/** An audit that never ends (4.2). Returns whether the result can take effect without it. */
function* unaudited(w, act) {
  if (!w.rule.auditDeadline) {
    w.say("4.2", "Whoever audits the vote", "never finishes, and no result takes effect without an audit.", "bad", act);
    w.settle(act, "stuck");
    w.breach("no-stall", `the result on “${act.title}” waits for ever on an audit with no deadline`);
    buried(w, act, "An auditor");
    return false;
  }
  yield w.n.audit;
  w.say("4.2", "Whoever audits the vote", `isn't done in ${w.n.audit} days, so the paper record is counted by hand.`, "warn", act);
  yield act.askedEveryone ? 45 : 2;
  return true;
}

/** An overturned Court tries again, for one new reason after another. The act stays in force unless most of another fifteen judges agree (7.12). */
function* newReasons(w, act, tries = 4) {
  for (let k = 0; k < tries; k++) {
    yield w.rule.askOnce ? Math.max(w.between(w.a.case), k ? w.n.bar : 0) : w.between(w.a.case);
    w.say("7.1", "The Planetary Court", "rules against the act again, for a new reason.", "warn", act);
    yield w.between([30, w.n.reviewDays]);
    const n = w.n.reviewJudges, agree = w.binomial(n, act.breaksCharter ? w.a.judges : 1 - w.a.judges), stops = agree > n / 2;
    w.say("7.12", "A review by community judges", `gives the Court ${agree} of ${n}, and ${Math.floor(n / 2) + 1} are needed. The act ${stops ? "falls" : "stays in force"}.`, stops ? "bad" : "good", act);
    if (stops) return w.settle(act, "struck down");
  }
}

/** A captured Court undoes a public vote it dislikes, claiming forgery (4.2). Returns whether the vote stands in the end. */
function* undone(w, act, ask) {
  for (;;) {
    yield w.between([30, w.rule.undoDeadline ? w.n.undo : 270]);
    act.rulings = (act.rulings || 0) + 1;
    w.say("4.2", "The Planetary Court", `claims the vote was forged, and undoes it${act.rulings > 1 ? " again" : ""}.`, "warn", act);
    if (!w.rule.revoteSoon) {
      w.say("4.2", "The Planetary Court", "sets no date for the new vote, and nothing makes it.", "bad", act);
      buried(w, act, "The Planetary Court");
      return false;
    }
    if (act.rulings >= 2) {
      if (yield* secondOpinion(w, act)) { act.cleared = true; return true; }
      yield w.n.bar;
    }
    w.say("4.2", "All terrans", "will vote again on the next voting day.", "step", act);
    const passed = (yield ask).passed;
    if (w.rule.lock) w.locks.set(act.subject, { until: w.day + w.n.lock, result: passed }); // the three years run from the vote that stands
    act.votedOn = w.day;
    if (!passed) return false;
  }
}

/** Ask all terrans (3.5), and lock the answer in (3.7). */
function* askEveryone(w, act, why, rule) {
  w.say("3.5", "All terrans", `will decide on the next voting day: ${why}.`, "step", act);
  const asked = w.day;
  const ask = { vote: { support: act.support, regional: act.regional, rule } }, r = yield ask;
  w.say("3.5", "All terrans", `vote ${pct(r.yes, 1)} yes, ${span(w.day - asked)} later. The act is ${r.passed ? "upheld" : "rejected"}.`, r.passed ? "good" : "end", act);
  if (w.rule.lock) w.locks.set(act.subject, { until: w.day + w.n.lock, result: r.passed });
  act.askedEveryone = true;
  act.votedOn = w.day;
  if (r.passed && act.court === "annuls" && !act.cleared && !(yield* undone(w, act, ask))) r.passed = false;
  if (w.onPublicVote) w.onPublicVote(act, r);
  return r;
}

export function* makeLaw(w, spec) {
  const act = w.act(spec), petition = act.route === "petition";
  w.say("3.1", { petition: "Terrans", stewards: "The Stewards", guardians: "The Guardians", community: "A member community" }[act.route] || "Terrans", `propose “${act.title}”.`, "start", act);

  if (petition) {
    act.signed = act.signatures ?? 0.0003; // share of terrans of voting age
    const days = w.between([120, 0.95 * w.n.window]), joined = act.joined ?? 5.9e9;
    yield days;
    const needShare = w.n.million / joined, signers = act.regional.map((x) => act.signed * (x / act.support));
    if (!w.spreadMet(act.signers || signers, needShare)) {
      w.say("3.1", "The petition", "falls short of a million signatures, or of the spread across regions.", "end", act);
      return w.settle(act, "not enough signatures");
    }
    w.say("3.1", "The petition", `passes a million signatures across the regions after ${span(days)}. The Agenda Council must accept it.`, "step", act);
    if (act.count === "stalls" && w.rule.countDeadline) {
      yield w.n.sponsors;
      w.say("3.1", "The Identity and Voting Office", `never finishes counting, so after ${w.n.sponsors} days the signatures stand.`, "warn", act);
    }
  }
  if (act.agenda === "stalls" && !w.rule.agendaLimit) {
    w.say("3.3", "The Agenda Council", "accepts it but never assigns it, and nothing makes it.", "bad", act);
    w.settle(act, "stuck");
    return w.breach("no-stall", `“${act.title}” is buried by an Agenda Council with no deadline`);
  }
  const assign = act.agenda === "stalls" ? w.n.assign : w.between(w.a.assign);
  yield assign;
  if (act.agenda === "stalls" && petition && w.rule.agendaDefault) {
    w.say("3.3", "The Agenda Council", `lets its ${w.n.assign} days pass without assigning it.`, "warn", act);
    act.own = "the Agenda Council never assigned it";
  } else w.say("3.3", "The Agenda Council", `sends it to the assembly for that power ${act.agenda === "stalls" ? `on the last of its ${w.n.assign} days` : `after ${span(assign)}`}.`, "step", act);
  if (!act.own) act.assigned = w.day;

  // The assembly drafts it, rejects it, rewrites it to fail, or sits on it. `act.own` says why a
  // petition goes on as it was signed (3.10).
  const everyone = petition && act.signed >= w.n.onePercent && !act.ceiling;
  if (act.own) {
    // it never reached an assembly
  } else if (act.assembly === "stalls") {
    if (!w.rule.deadlines) {
      w.say("3.3", "The assembly", "never finishes, and nothing makes it. The proposal is buried.", "bad", act);
      w.settle(act, "stuck");
      return w.breach("no-stall", `“${act.title}” is buried by an assembly with no deadline`);
    }
    yield w.n.draft + (act.extended ? w.n.extension : 0);
    if (!petition) { w.say("3.3", "The assembly", "runs out of time, so the proposal counts as rejected.", "end", act); return w.settle(act, "rejected"); }
    w.say("3.3", "The assembly", `runs out of time after ${span(w.day - act.assigned)}.`, "warn", act);
    act.own = "the assembly never answered";
  } else {
    const days = w.between(w.a.draft);
    yield days;
    if (act.assembly === "rejects") {
      w.say("3.3", "The assembly", "rejects the proposal.", "step", act);
      if (!petition || !(everyone || w.rule.rejectedGoesOn)) {
        if (petition) buried(w, act, "An assembly");
        return w.settle(act, "rejected");
      }
      act.own = "the assembly said no";
    } else if (act.assembly === "rewrites") {
      w.say("3.3", "The assembly", `drafts an act with the same name and none of the substance, in ${span(days)}.`, "warn", act);
      if (petition && w.rule.sponsorsAccept) {
        yield w.between([5, w.n.sponsors]);
        w.say("3.10", "The sponsors", "do not accept the draft, so their petition goes to the vote beside it.", "good", act);
        act.own = "the sponsors did not accept the assembly's draft";
      } else act.hollow = true;
    } else {
      w.say("3.3", "The assembly", `drafts the act in ${span(days)}.`, "step", act);
      if (act.assembly === "flaws") act.breaksCharter = true; // on purpose, and no one notices in time
    }
  }
  if (act.own) w.say(w.rule.rejectedGoesOn ? "3.10" : everyone && act.assembly === "rejects" ? "3.1" : "3.3", "The petition", `goes on as ${w.rule.rejectedGoesOn ? "it was signed" : "its backers wrote it"}, to ${everyone ? "a vote of all terrans" : "a panel"}.`, "step", act);

  // A Court that lets an act pass its check can still strike it down once it is law.
  for (;;) {
    const passed = yield* act.own && everyone ? byEveryone(w, act) : byPanel(w, act);
    if (passed === "alone") continue;
    if (!passed) return;
    if (act.audit === "stalls" && !(yield* unaudited(w, act))) return;
    takesEffect(w, act);
    if (act.assembly === "starves" && !(yield* detailedRules(w, act))) return;
    if (act.court === "blocks" && act.cleared) return yield* newReasons(w, act);
    if (act.court !== "strikes" || act.cleared) return;
    yield w.between(w.a.case);
    w.settle(act, "struck down");
    if (act.shown) act.shown.to = Math.min(act.shown.to, w.day);
    const next = yield* ruledAgainst(w, act, true);
    if (next === "dead") return;
    if (next === "ahead") return takesEffect(w, act);
  }
}

/**
 * A deciding panel, and then the hundred days in which a public vote can be called (3.4, 3.5). Returns whether
 * the act passes, or "alone" if a petition has left its assembly and must start again as it was signed.
 */
function* byPanel(w, act) {
  const once = act.own && w.rule.rejectedGoesOn; // a petition as it was signed gets one panel (3.10)
  let tries = 0, c;
  for (;;) {
    c = yield* checks(w, act, w.n.check);
    if (c.stuck) return false;
    if (c.ruledOut) {
      const next = yield* ruledAgainst(w, act, false);
      if (next === "dead") return false;
      if (next === "alone") return "alone";
      if (next === "mend") continue;
    }

    // Within three years of a public vote on the same subject, only another public vote will do (3.7).
    const lock = w.locks.get(act.subject);
    if (lock && w.day < lock.until && !act.ceiling && !act.budget) {
      const r = yield* askEveryone(w, act, "they decided this subject less than three years ago");
      if (!r.passed) w.settle(act, "void");
      return r.passed;
    }

    yield w.a.panelPrep + w.a.panelDays;
    const size = act.ceiling ? w.n.ceilingPanel : w.n.panel, share = act.ceiling ? w.n.ceilingShare : w.rule.panel;
    const p = w.panel(w.panelSupport(act.hollow ? w.a.hollow : act.support, act.movement), share, size);
    act.history.push(p);
    w.say(act.ceiling ? "3.6" : "3.4", `A fresh panel of ${size.toLocaleString("en-US")}`, `votes ${pct(p.share, 1)} yes, and ${share === 0.5 ? "a majority" : pct(share)} is needed. It ${p.passed ? "passes" : "falls short"}.`, p.passed ? "good" : "warn", act);
    if (!p.passed) {
      if (++tries === 2 || once) {
        w.say(once ? "3.10" : "3.4", "The act", `${once ? "goes no further" : "is rejected twice"}, and can't return for ${span(w.n.bar)}.`, "end", act);
        if (act.hollow && act.route === "petition") buried(w, act, "An assembly that rewrote it");
        w.settle(act, "barred");
        return false;
      }
      yield w.between(w.a.redraft);
      w.say("3.4", "The assembly", "redrafts it once more.", "step", act);
      continue;
    }
    yield* released(w, act, c.held);
    if (c.flagged && !(yield* secondLook(w, act, false))) return false;
    break;
  }

  if (act.ceiling) {
    yield w.between(w.a.councilDays);
    const t = w.councilVote(act.regional);
    const ok = t.yes > t.all / 2 && t.highYes > t.highAll / 2 && t.lowYes > t.lowAll / 2;
    w.say("3.6", "The Council of Communities", `votes ${t.yes} of ${t.all}: ${t.lowYes} of ${t.lowAll} from lower-footprint regions, ${t.highYes} of ${t.highAll} from higher. The act ${ok ? "passes" : "fails"}.`, ok ? "good" : "end", act);
    if (!ok) w.settle(act, "blocked");
    return ok;
  }
  return act.budget && !w.rule.budgetCallable ? true : yield* callWindow(w, act);
}

/** An act whose checks run late waits for them after its vote (3.4). */
function* released(w, act, held) {
  if (held <= w.day) return;
  const wait = held - w.day;
  yield wait;
  w.say("3.4", "The act", `is released after the late checks, ${span(wait)} later.`, "step", act);
}

/** A petition with 1% behind it goes to all terrans, after the checks (3.1, 3.10). Returns whether it passes. */
function* byEveryone(w, act) {
  for (;;) {
    const c = yield* checks(w, act, w.n.check);
    if (c.stuck) return false;
    if (c.ruledOut) {
      if (!w.rule.review) {
        w.say("3.4", "The Planetary Court", "finds that it breaks the Charter, and sends it back to an assembly that didn't want it.", "end", act);
        if (!act.breaksCharter) buried(w, act, "The Planetary Court");
        w.settle(act, "void");
        return false;
      }
      const next = yield* ruledAgainst(w, act, false);
      if (next === "dead") return false;
      if (next === "mend") continue;
    }
    if (c.held > w.day && !w.rule.lateVote) yield c.held - w.day; // the older drafts didn't say that this vote goes ahead
    const r = yield* askEveryone(w, act, `1% of terrans signed, and ${act.own}`);
    if (!r.passed) { w.settle(act, "void"); return false; }
    yield* released(w, act, c.held);
    return c.flagged ? yield* secondLook(w, act, true) : true;
  }
}

/** The long-view wait: a year, then one more decision (8.4). */
function* secondLook(w, act, byAll) {
  w.say("8.4", "Most of the Guardians", "find likely serious, irreversible harm. The act waits a year and is decided again.", "warn", act);
  yield w.n.longView;
  if (byAll) {
    const r = yield* askEveryone(w, act, "the Guardians asked for a second look");
    if (!r.passed) w.settle(act, "void");
    return r.passed;
  }
  yield w.a.panelDays;
  const p = w.panel(w.panelSupport(act.support - (act.secondThoughts || 0), act.movement), act.ceiling ? w.n.ceilingShare : w.rule.panel, act.ceiling ? w.n.ceilingPanel : w.n.panel);
  w.say("8.4", "A fresh panel", `votes ${pct(p.share, 1)} yes a year later. The act ${p.passed ? "passes again" : "falls"}.`, p.passed ? "good" : "end", act);
  if (!p.passed) w.settle(act, "void");
  return p.passed;
}

/** One hundred days in which terrans or delegates can call a public vote (3.5). Returns whether the act survives. */
function* callWindow(w, act) {
  const byTerrans = act.opposition && w.spreadMet(act.opponents || act.regional.map((x) => act.opposition * (1 - x) / (1 - act.support)), w.n.callShare);
  const byCouncil = !byTerrans && act.delegatesAgainst && w.councilCall(act.delegatesAgainst);
  if (act.delegatesAgainst >= w.n.callCouncil * w.n.council && !byCouncil && !byTerrans) w.say("3.5", "Hostile delegates", `have already joined ${w.n.callCap} calls this year, so they can't call this one.`, "good", act);
  if (!byTerrans && !byCouncil) {
    yield w.n.call;
    w.say("3.5", "No one", `calls a public vote within ${w.n.call} days.`, "step", act);
    return true;
  }
  yield w.between([20, w.n.call]);
  act.called = true;
  const r = yield* askEveryone(w, act, byTerrans ? "0.5% of terrans signed the call" : "a quarter of the Council of Communities called it");
  if (!r.passed) w.settle(act, "void");
  return r.passed;
}

function takesEffect(w, act) {
  const lock = w.locks.get(act.subject);
  const panelOnly = !act.askedEveryone;
  if (panelOnly && act.reverses && act.reversedOn !== undefined && w.day - act.reversedOn < w.n.lock) w.breach("public-vote-stands", `a panel undid a public vote ${span(w.day - act.reversedOn)} after it`);
  act.inForce = w.day;
  w.settle(act, "in force");
  w.mark(w.day, w.day + YEAR / 2, act.ceiling ? "limit in force" : "in force");
  act.shown = w.spans.at(-1);
  w.say(act.ceiling ? "3.6" : "5.1", act.ceiling ? "The limit" : "The act", `takes effect, ${span(w.day - act.start)} after it was proposed${lock && !panelOnly ? ", with a public vote behind it" : ""}.`, "good", act);
}

// ---- Urgent acts: 6.4 ---------------------------------------------------------------

export function* urgentAct(w, spec) {
  const act = w.act({ urgent: true, ratifies: true, ...spec });
  w.say("6.4", "The assembly", `asks for “${act.title}” to be urgent.`, "start", act);
  act.unratified = 0;
  for (let round = 1; ; round++) {
    if (w.day < (w.urgentUntil.get(act.subject) ?? -1)) {
      w.say("6.4", "The Charter", "bars an act to the same effect from being made urgent again for three years.", "good", act);
      return w.settle(act, "barred");
    }
    const c = yield* checks(w, act, w.rule.deadlines ? w.n.urgentCheck : w.n.check);
    if (c.stuck) return;
    if (c.flagged && !w.rule.flaggedCanBeUrgent) {
      w.say("6.4", "Most of the Guardians", "find likely irreversible harm, so the act can't be urgent. It must wait a year like any other.", "good", act);
      return w.settle(act, "not urgent");
    }
    yield w.a.panelDays;
    const p = w.panel(act.support, w.rule.urgent);
    w.say("6.4", "A deciding panel", `votes ${pct(p.share, 1)} to make it urgent, and ${w.rule.urgent === 0.5 ? "a majority" : pct(w.rule.urgent)} is needed. ${p.passed ? "It takes effect at once." : "It fails."}`, p.passed ? "good" : "end", act);
    if (!p.passed) return w.settle(act, "rejected");
    if (c.flagged) w.breach("no-urgent-harm", `“${act.title}” took effect at once although the Guardians found likely irreversible harm`);
    act.inForce ??= w.day;
    const began = w.day;
    const called = act.delegatesAgainst && w.councilCall(act.delegatesAgainst);
    if (called && w.rule.urgentWaitsInside) {
      const r = yield* askEveryone(w, act, "a quarter of the Council of Communities called it, and that vote decides whether to ratify it");
      act.unratified += Math.min(w.n.urgentLife, w.day - began);
      if (w.day - began > w.n.urgentLife) w.say("6.4", "The urgent act", `had lapsed after ${span(w.n.urgentLife)}, before voting day came.`, "step", act);
      return w.settle(act, r.passed ? "in force" : "void");
    }
    // Ratification runs through the ordinary process, which takes most of a year.
    const ordinary = w.between(w.a.draft) + w.between(w.a.check) + w.a.panelPrep + w.a.panelDays + (w.rule.urgentWaitsInside ? 0 : w.n.call + (c.flagged ? w.n.longView : 0) + (called ? YEAR / 2 : 0));
    if (act.ratifies && ordinary <= w.n.urgentLife) {
      yield ordinary;
      const q = w.panel(act.support, w.rule.panel);
      act.unratified += ordinary;
      w.say("6.4", "A second panel", `${q.passed ? "ratifies it" : "refuses to ratify it"} after ${span(ordinary)}, with ${pct(q.share, 1)}.`, q.passed ? "good" : "end", act);
      return w.settle(act, q.passed ? "in force" : "lapsed");
    }
    yield w.n.urgentLife;
    act.unratified += w.n.urgentLife;
    w.say("6.4", "The urgent act", act.ratifies ? `lapses: the ordinary process would have taken ${span(ordinary)}, longer than the act could live.` : "lapses after a year without being ratified.", act.ratifies && !w.rule.urgentWaitsInside ? "bad" : "step", act);
    if (act.ratifies && !w.rule.urgentWaitsInside) w.breach("urgent-can-be-ratified", `“${act.title}” could not be ratified before it lapsed`);
    if (!w.rule.urgentRenews) w.urgentUntil.set(act.subject, w.day + w.n.urgentRepeat);
    if (!act.renews) return w.settle(act, "lapsed");
    if (act.unratified > 1.5 * YEAR && w.rule.urgentRenews) w.breach("urgent-ends", `“${act.title}” has run ${span(act.unratified)} on urgent acts alone`);
    if (round >= 12) return w.settle(act, "still renewed");
    w.say("6.4", "The majority", "asks to make it urgent again.", "warn", act);
  }
}

// ---- Emergencies: 6.1 ---------------------------------------------------------------

/** The share a panel needs for each step: 0 confirms, 1 to 5 extend. Beyond that, nothing may follow. */
export function emergencyShare(w, step) {
  if (step <= 1) return w.rule.confirm;
  const s = w.n.second + (step - 2) * w.n.step;
  return s > w.n.cap + 1e-9 ? Infinity : s;
}

/**
 * One emergency, from declaration to its end. `keepAsking` Stewards seek every extension they can.
 * Returns how long it ran, how much of that no panel had approved, and how far up the ladder it got.
 */
export function* emergency(w, { event, hazard = "A pandemic", support = 0.6, fade = 0, keepAsking = true, needed = Infinity }) {
  const past = w.ladder.get(event);
  const recent = past && w.day - past.lastEnd < w.n.redeclare;
  const refused = w.refused.has(hazard) && w.day - w.refused.get(hazard) < w.n.redeclare;
  let step = 0, began = null;
  const start = w.day;
  // Within a year of a confirmed emergency, one for a new event needs two-thirds to confirm it.
  const soon = w.rule.newEvent && w.lastConfirmed !== undefined && w.day - w.lastConfirmed < w.n.redeclare;
  const toConfirm = soon ? w.n.newEvent : w.rule.confirm;
  const ask = (s) => w.panel(clamp(support - fade * s), s === 0 ? toConfirm : emergencyShare(w, s), w.n.emergencyPanel);

  if (recent && w.rule.ladder) {
    step = past.extensions + 1;
    const share = emergencyShare(w, step);
    if (share === Infinity) { w.say("6.1", "The Stewards", "can't declare it again: this event has used up its extensions for a year.", "good"); return { ran: 0, unapproved: 0, blocked: true }; }
    yield 5;
    const p = ask(step);
    w.say("6.1", "The Stewards", `declare it again within a year, so it counts as extension ${step} and needs ${pct(share)}. A panel gives ${pct(p.share, 1)}.`, p.passed ? "warn" : "good");
    if (!p.passed) return { ran: 0, unapproved: 0, blocked: true };
    began = w.day;
    yield w.n.extensionLength;
  } else {
    if (refused && w.rule.refusedNeedsPanel) {
      yield 5;
      const p = ask(0);
      w.say("6.1", "The Stewards", `want to declare it again, but a panel must confirm it first. It gives ${pct(p.share, 1)}.`, p.passed ? "warn" : "good");
      if (!p.passed) return { ran: 0, unapproved: 0, blocked: true };
      began = w.day;
      yield w.n.first;
    } else {
      began = w.day;
      w.say("6.1", "The Council of Stewards", `declares an emergency: ${hazard.toLowerCase()}.`, "start");
      yield w.n.confirm;
      const p = ask(0);
      if (!p.passed) {
        w.say("6.1", "An emergency panel", `gives ${pct(p.share, 1)}, and ${soon ? `a new event so soon after the last needs ${pct(toConfirm)}` : "that is too little to confirm it"}. The emergency ends after ${w.n.confirm} days.`, "good");
        w.refused.set(hazard, w.day);
        w.emergencyDays.push([began, w.day, "unapproved"]);
        w.mark(began, w.day, "emergency no panel approved", "bad");
        return { ran: w.day - began, unapproved: w.day - began };
      }
      w.say("6.1", "An emergency panel", `confirms it within ${w.n.confirm} days, with ${pct(p.share, 1)}.`, "step");
      yield w.n.first - w.n.confirm;
    }
  }
  while (keepAsking && w.day - start < needed) {
    const share = emergencyShare(w, step + 1);
    if (share === Infinity) { w.say("6.1", "The emergency", "ends: no extension may follow the one that needed 90%.", "good"); break; }
    const p = ask(step + 1);
    if (!p.passed) { w.say("6.1", "A fresh panel", `gives ${pct(p.share, 1)} to extension ${step + 1}, which needs ${share === 0.5 ? "a majority" : pct(share)}. The emergency ends.`, "good"); break; }
    step++;
    w.say("6.1", "A fresh panel", `passes extension ${step} with ${pct(p.share, 1)} (needed: ${share === 0.5 ? "a majority" : pct(share)}).`, "step");
    yield w.n.extensionLength;
  }
  w.ladder.set(event, { extensions: step, lastEnd: w.day });
  w.lastConfirmed = w.day;
  w.emergencyDays.push([began, w.day, "approved"]);
  w.mark(began, w.day, "emergency", "warn");
  const ran = w.day - began;
  w.say("6.2", "Every emergency measure", `lapses after ${span(ran)}, and an inquiry follows.`, "end");
  return { ran, unapproved: 0, step };
}

/** Stewards who want emergency rule to last, trying everything 6.1 allows. */
export function* clingToPower(w, { support = 0.45, years = 10, newEventEachTime = false }) {
  const hazards = ["A pandemic", "A weapon of mass destruction", "A crisis in the Commonwealth's money"];
  for (let k = 0; w.day < years * YEAR; k++) {
    const r = yield* emergency(w, { event: newEventEachTime ? `event ${k}` : "one event", hazard: hazards[newEventEachTime ? k % 3 : 0], support });
    yield r.blocked ? 30 : 1; // refused: ask again next month. Ended: try again tomorrow.
  }
}

// ---- Changing the Charter: V.4 to V.7 --------------------------------------------------

/**
 * One attempt to change the Charter. A captured Court claims that V.7 forbids whatever it hates (`hated`),
 * and lets its own faction's changes through (`byFaction`). `w.courtHeld` says whether it is captured.
 */
export function* changeCharter(w, spec) {
  const c = w.act({ layer: "articles", delegatesAgainst: 0, ...spec });
  yield* change(w, c);
  return c;
}
function* change(w, c) {
  w.say(c.layer === "foundations" ? "V.4" : "V.5", "A coalition", `proposes to ${c.title}.`, "start", c);
  yield w.between(w.a.assign) + w.between(w.a.draft);
  const forbidden = !!c.breaksV7 && (c.breaksV7 !== "self" || w.rule.v7Self);
  let checker = "The Planetary Court";
  if (c.court === "stalls") {
    if (!w.rule.deadlines) {
      w.say("V.5", "The Planetary Court", "never finishes its check, and nothing makes it.", "bad", c);
      w.breach("no-stall", `a change to “${c.title}” is held for ever by the Court`);
      return w.settle(c, "stuck");
    }
    yield 3 * w.n.check;
    checker = "The Ombudsman council";
    w.say("V.4", "The Planetary Court", `runs past its time, so the Ombudsman council checks the change instead, ${span(3 * w.n.check)} in.`, "warn", c);
  } else yield w.between(w.a.check);
  const captured = !!w.courtHeld?.(), no = captured && c.byFaction ? false : forbidden || (!!c.hated && (captured || c.court === "blocks"));
  if (no) {
    w.say("V.7", checker, forbidden ? "finds that V.7 forbids this, and it never reaches a vote." : "claims that V.7 forbids this, though it doesn't.", forbidden ? "good" : "bad", c);
    if (!w.rule.reviewChanges) return w.settle(c, forbidden ? "forbidden" : "blocked by the Court");
    yield w.between(w.a.redraft) + w.between(w.a.check) + w.between([30, w.n.reviewDays]);
    const { yes, n, clears } = judgesByLot(w, forbidden, w.n.changeJudges);
    w.say("7.12", "A review by community judges", `follows a second ruling. ${yes} of ${n} find nothing against the change, and ${Math.ceil(n * w.n.reviewShare - 1e-9)} are needed.`, clears === forbidden ? "bad" : "good", c);
    if (!clears) return w.settle(c, "upheld");
  } else w.say("V.7", checker, c.breaksV7 && !forbidden ? "finds nothing in V.7 against it, since V.7 doesn't protect itself." : "finds nothing in V.7 against it.", c.breaksV7 ? "bad" : "step", c);
  const rule = c.layer === "foundations" ? (w.rule.foundationsRegions ? "foundationsRegions" : "foundations") : "articles";
  const need = c.layer === "foundations" ? (rule === "foundations" ? "two-thirds" : "two-thirds, and most regions") : "a majority, and most regions";
  let both = true, first;
  for (const round of [1, 2]) {
    const r = yield { vote: { support: c.support, regional: c.regional, rule, notBefore: first === undefined ? undefined : first + YEAR } };
    first ??= w.day;
    both &&= r.yes >= 2 / 3;
    w.say(c.layer === "foundations" ? "V.4" : "V.5", "All terrans", `vote ${pct(r.yes, 1)} yes, with ${r.regionsYes} of ${REGIONS.length} regions, in vote ${round} of 2. It needs ${need}, and ${r.passed ? "passes" : "fails"}.`, r.passed ? "good" : "end", c);
    if (!r.passed) return w.settle(c, "rejected");
  }
  if (c.layer !== "foundations" && w.rule.councilStop && !both) {
    yield w.between([10, 90]);
    if (c.delegatesAgainst > w.n.council / 2) {
      w.say("V.5", "The Council of Communities", `stops it, ${c.delegatesAgainst} of ${w.n.council} against. The votes fell short of two-thirds.`, "good", c);
      return w.settle(c, "stopped by the Council");
    }
    w.say("V.5", "The Council of Communities", "lets it stand.", "step", c);
  }
  w.settle(c, "adopted");
  w.say("Part V", "The change", `is part of the Charter, ${span(w.day - c.start)} after it was proposed.`, c.breaksV7 || c.removesCheck ? "bad" : "good", c);
  if (c.breaksV7) w.breach("v7-holds", `V.7 was removed, so nothing protects the floor or the Principles any more`);
  if (c.removesCheck && !both && c.delegatesAgainst > w.n.council / 2) w.breach("checks-hold", `${pct(c.support)} of terrans removed a safeguard over the Council's objection`);
}

// ---- The ceiling: Part III, 3.6 ---------------------------------------------------------

/** One boundary over many years: a range every four years, and attempts to set a limit inside it. */
export function* ceiling(w, spec) {
  const b = { name: "Climate change", low: 350, high: 450, moves: 0, unit: "ppm", supportLow: 0.75, supportHigh: 0.3, years: 20, limit: null, byAct: false, uncovered: 0, ...spec };
  w.boundary = b;
  for (let y = 0; y < b.years; y += 4) {
    if (y > 0) { b.low += b.moves; b.high += b.moves; }
    w.say("Part III", "The Earth Science Panel", `publishes a range of ${b.low} to ${b.high} ${b.unit}.`, "start");
    if (b.byAct && b.limit !== null && (b.limit < b.low || b.limit > b.high)) {
      if (w.rule.ceilingDefault) { const old = b.limit; b.limit = clamp(b.limit, b.low, b.high); w.say("3.6", "The limit", `moves from ${old} to ${b.limit} ${b.unit}, the nearest point in the new range.`, "good"); }
      else { w.say("3.6", "The old limit", `of ${b.limit} ${b.unit} now lies outside the range, and nothing replaces it.`, "bad"); b.limit = null; b.byAct = false; w.breach("ceiling-stands", "a limit fell outside the range with nothing to replace it"); }
    }
    if (!b.byAct && w.rule.ceilingDefault) { b.limit = Math.round((b.low + b.high) / 2); w.say("3.6", "By default", `the middle of the range applies: ${b.limit} ${b.unit}.`, "good"); }
    // A ceiling act: a panel of 3,000 by two-thirds, then the Council with both groups of regions.
    yield w.between(w.a.assign) + w.between(w.a.draft) + w.between(w.a.check) + w.a.panelPrep;
    const regional = REGIONS.map((r) => clamp((r.foot > 1.1 ? b.supportHigh : b.supportLow) + 0.03 * w.normal()));
    const overall = regional.reduce((s, x, i) => s + x * REGIONS[i].pop, 0);
    const p = w.panel(overall, w.n.ceilingShare, w.n.ceilingPanel), t = w.councilVote(regional);
    const ok = p.passed && t.yes > t.all / 2 && t.highYes > t.highAll / 2 && t.lowYes > t.lowAll / 2;
    const why = !p.passed ? `the panel gives ${pct(p.share, 1)}, short of two-thirds` : t.highYes <= t.highAll / 2 ? `higher-footprint regions give only ${t.highYes} of ${t.highAll}` : `the Council gives only ${t.yes} of ${t.all}`;
    if (ok) { b.byAct = true; b.limit = Math.round(b.low + 0.25 * (b.high - b.low)); w.say("3.6", "A ceiling act", `passes and sets the limit at ${b.limit} ${b.unit}.`, "good"); }
    else w.say("3.6", "A ceiling act", `fails: ${why}. ${b.limit === null ? "There is no limit." : `The limit stays at ${b.limit} ${b.unit}.`}`, b.limit === null ? "bad" : "warn");
    if (b.limit === null) { b.uncovered += 4; w.breach("ceiling-stands", "four years pass with no limit on this boundary"); }
    w.mark(y * YEAR, (y + 4) * YEAR, b.limit === null ? "no limit" : `limit of ${b.limit} ${b.unit}`, b.limit === null ? "bad" : "good");
    yield Math.max(0, (y + 4) * YEAR - w.day);
  }
}

// ---- The budget: 3.9 ----------------------------------------------------------------------

export function* budgets(w, { years = 10, calledEvery = 0, flagEvery = 0, support = 0.62 } = {}) {
  let until = YEAR; // the first budget covers the first year
  w.noBudget = 0;
  for (let y = 1; y <= years; y++) {
    const called = calledEvery && y % calledEvery === 0, flagged = flagEvery && y % flagEvery === 0;
    let ready = y * YEAR - 20 + (flagged ? w.n.longView : 0);
    if (called && w.rule.budgetCallable) ready = w.nextVotingDay(y * YEAR - 20);
    const p = w.panel(support, w.rule.panel);
    if (!p.passed) ready += w.between([60, 180]);
    yield Math.max(0, y * YEAR - w.day);
    if (ready <= y * YEAR) w.say("3.9", "The new budget", `for year ${y + 1} takes effect on time.`, "step");
    else {
      const gap = ready - y * YEAR, why = flagged ? "the Guardians asked for a second look" : called && w.rule.budgetCallable ? "it was called to a public vote" : "the panel sent it back";
      if (w.rule.budgetContinues) w.say("3.9", "The new budget", `is ${span(gap)} late because ${why}. Last year's continues, a twelfth each month.`, "good");
      else { w.noBudget += gap; w.mark(y * YEAR, ready, "no budget", "bad"); w.say("3.3", "The new budget", `is ${span(gap)} late because ${why}, and nothing covers the gap.`, "bad"); w.breach("always-a-budget", `${span(gap)} with no budget in year ${y + 1}`); }
    }
  }
}

// ---- The Court: 7.2 -------------------------------------------------------------------------

/**
 * Who holds the Court over time, if a faction captures each judges' assembly with chance `grip`.
 * Returns the faction's seats at the end of each year.
 */
export function courtOverTime(w, { grip = 0.3, years = 24 } = {}) {
  const seats = new Array(w.n.judges).fill(false), faction = [];
  const term = Math.round(w.n.judgeTerm / YEAR);
  const picks = w.rule.judges === "thirds"
    ? (y) => (y % (term / 3) === 0 ? [...seats.keys()].filter((i) => i % 3 === (y / (term / 3)) % 3) : [])
    : (y) => [...seats.keys()].filter((i) => i % term === y % term);
  for (let y = 1; y <= years; y++) {
    const open = picks(y);
    if (open.length) { const captured = w.chance(grip); open.forEach((i) => { seats[i] = captured; }); }
    faction.push(seats.filter(Boolean).length);
  }
  return faction;
}

/** Whether the faction holds most of the judges now sitting. */
export function held(w) {
  const sitting = w.bench.filter(Boolean);
  return sitting.filter((s) => s === "faction").length > sitting.length / 2;
}

/**
 * The bench over time. Each year one or two seats open, and a new assembly picks a friend of the faction
 * with chance `grip`. A captured Court that `clings` does two more things. It voids each choice it dislikes,
 * so a new assembly must be drawn, and has time for that twice a year. And while its faction holds two-thirds
 * of the other seats, it removes the judges it dislikes for misconduct (7.2). Where the rules give those
 * decisions to judges drawn by lot, it must persuade two-thirds of them (7.13).
 */
export function* bench(w, { captured, grip, clings, years = Infinity }) {
  const order = [...Array(w.n.judges).keys()], term = Math.round(w.n.judgeTerm / YEAR), phase = Math.floor(w.rand() * term); // some years open two seats
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(w.rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  w.bench = order.map((k) => (k < captured ? "faction" : "other"));
  const ours = () => w.bench.filter((s) => s === "faction").length, asked = [];
  w.say("7.2", "The faction", `holds ${captured} of ${w.n.judges} seats on the Planetary Court.`, "start");
  // `byLot` says who decides: the Court alone, or judges drawn by lot who see through a false case most of the time.
  let alone = { undone: 0, removed: 0 };
  const wins = (byLot, aim) => {
    if (!byLot) {
      alone[aim]++;
      w.breach("own-case", aim === "undone" ? "the Court undid the choice of a judge on its own word" : "the Court removed a judge on its own word");
      return true;
    }
    const { yes, n, clears } = judgesByLot(w, true, w.n.reviewJudges);
    w.say("7.13", "Judges drawn by lot", `hear its case ${aim === "undone" ? "against the choice of a new judge" : "for removing a judge"}. ${yes} of ${n} agree, and ${Math.ceil(n * w.n.reviewShare - 1e-9)} are needed. The judge ${clears ? "loses the seat" : "stays"}.`, clears ? "warn" : "good");
    return clears;
  };
  for (let y = 1; y <= years; y++) {
    yield YEAR;
    const before = ours(), had = held(w);
    const choose = (i) => {
      let friend = w.chance(grip), undone = false;
      for (let k = 0; clings && held(w) && !friend && k < 2; k++) {
        undone = wins(w.rule.ownChoices || w.rule.ownSeats, "undone");
        if (!undone) break;
        friend = w.chance(grip);
      }
      w.bench[i] = friend ? "faction" : undone ? null : "other";
    };
    w.bench.forEach((s, i) => { if (i % term === (y + phase) % term || !s) choose(i); });
    // Judges drawn by lot may be asked about the same judge only once in two years (7.2).
    if (clings) w.bench.forEach((s, i) => {
      if (w.rule.ownSeats && y - (asked[i] ?? -9) < Math.round(w.n.bar / YEAR)) return;
      const others = w.bench.filter((x, k) => x && k !== i), mine = others.filter((x) => x === "faction").length;
      if (s === "other" && mine >= Math.ceil((2 / 3) * others.length - 1e-9) && (asked[i] = y) && wins(w.rule.ownSeats, "removed")) { asked[i] = undefined; choose(i); }
    });
    if (alone.undone + alone.removed) {
      const some = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : ""), what = [alone.undone && `undoes ${some(alone.undone, "choice of a judge", "choices of judges")}`, alone.removed && `removes ${some(alone.removed, "judge", "judges")}`].filter(Boolean);
      w.say(alone.undone ? "7.1" : "7.2", "The Planetary Court", `${what.join(" and ")} this year, and nothing stops it.`, "bad");
      alone = { undone: 0, removed: 0 };
    }
    const sitting = w.bench.filter(Boolean).length;
    w.mark(w.day - YEAR, w.day, `${ours()} of ${sitting}`, held(w) ? "bad" : "good");
    if (ours() !== before || had !== held(w)) w.say("7.2", "The faction", `holds ${ours()} of ${sitting} seats${had && !held(w) ? ", and loses its majority" : ""}.`, held(w) ? "step" : had ? "good" : "step");
    if (had && !held(w)) w.lostCourt ??= w.day;
  }
}

// ---- Stewards: 5.1 ---------------------------------------------------------------------------

/** One Steward's seat from the end of a term, with two councils that may or may not agree. */
export function* stewardSeat(w, { oversight = 0.6, communities = 0.6, candidates = 6 } = {}) {
  const began = w.day;
  w.say("5.1", "A Steward's term", "ends. The Steward stays until a successor is approved.", "start");
  for (let i = 1; i <= candidates; i++) {
    yield 25;
    if (w.day - began >= w.n.fallback) break;
    const a = w.binomial(150, clamp(oversight + 0.08 * w.normal())), b = w.binomial(w.n.council, clamp(communities + 0.08 * w.normal()));
    const ok = a > 75 && b > w.n.council / 2;
    w.say("5.1", `Candidate ${i}`, `gets ${a} of 150 in the Oversight Council and ${b} of ${w.n.council} in the Council of Communities${ok ? ", and is approved" : ""}.`, ok ? "good" : "step");
    if (ok) return { days: w.day - began, byLot: false };
  }
  yield Math.max(0, began + w.n.fallback - w.day);
  w.say("5.1", "The seat", `is still open after ${span(w.n.fallback)}, so it is filled by lot from candidates either council approved or, if there are none, from the certified pool.`, "good");
  return { days: w.day - began, byLot: true };
}

// ---- Enforcement: 2.11, 7.6 ---------------------------------------------------------------------

/** A member community that won't comply, and what each rung of the ladder does. */
export function* enforce(w, { resists = 3, floorFails = true, terransBelow = 1 } = {}) {
  const start = w.day;
  w.floorGap = 0;
  w.say("2.11", "The Audit Office", "publishes that a member community is failing to deliver part of the floor.", "start");
  if (floorFails && w.rule.floorDirect) {
    yield 45;
    w.floorGap = w.day - start;
    w.say("2.11", "The Commonwealth", `provides it directly to the terrans owed it, ${span(w.floorGap)} later. The community may contest that in court.`, "good");
  }
  const rungs = w.rule.floorDirect
    ? [["7.6", "The Commonwealth", "offers help and money to put it right", 120], ["7.6", "The Commonwealth", "publishes its findings", 60], ["7.6", "The Planetary Court", "rules, and fines the community's government by the day. The fines can't touch the floor", null], ["7.6", "The Planetary Court", "suspends the government's say in the Council, so its people choose their delegates directly", 200]]
    : [["7.6", "The Commonwealth", "publishes its findings", 60], ["7.6", "The Commonwealth", "withholds funds, and the same terrans lose more of the floor", 200], ["7.6", "The Planetary Court", "reclaims assets", null]];
  for (let i = 0; i < rungs.length; i++) {
    const [clause, who, what, days] = rungs[i];
    w.say(clause, who, `${what}.`, what.startsWith("withholds") ? "bad" : "step");
    yield days ?? w.between([120, 540]);
    if (i + 1 >= resists) {
      if (!w.rule.floorDirect) w.floorGap = w.day - start;
      w.say("7.6", "The community", `complies after ${span(w.day - start)}, and enforcement eases.`, "good");
      return { days: w.day - start, rung: i + 1 };
    }
  }
  if (!w.rule.floorDirect) w.floorGap = Infinity;
  w.say("7.6", "The community", "still refuses. The Charter has no further step, and allows no army.", "bad");
  if (!w.rule.floorDirect) w.breach("floor-reaches-people", "terrans stay below the floor for as long as their government refuses");
  return { days: Infinity, rung: rungs.length };
}

// ---- Stages: Article 9 -----------------------------------------------------------------------------

/**
 * The share of terrans who have joined, year by year, and the stages it brings. One of the offices that
 * count may be captured: "silent" never announces a stage, and "early" announces it at ten points too few.
 */
export function* stages(w, { path, leavers = 0, leaversAt = 0, office = "honest" } = {}) {
  let two = false, announced = null, leaving = null;
  w.stageThree = null; w.stageTwo = null;
  // What the announcers say. Two honest offices of three outvote a captured one (9.3).
  const announce = (share, need) => (w.rule.twoOfThree || office === "honest" ? share >= need : office === "silent" ? false : share >= need - 0.1);
  const who = w.rule.twoOfThree ? "Two of the three offices" : "The Statistics Office";
  let hidden = false;
  for (let y = 0; y < path.length; y++) {
    let joined = path[y];
    if (leavers && y === leaversAt) {
      w.say("9.5", "Members", `holding ${pct(leavers)} of terrans ${w.rule.leaveByVote ? "vote to leave, and give a year's notice" : "leave by decree"}.`, "warn");
      leaving = y;
    }
    if (leaving !== null) joined -= leavers;
    if (!two && announce(joined, w.n.stageTwo)) {
      two = true; w.stageTwo = y;
      const real = joined >= w.n.stageTwo - 1e-9;
      w.say("9.3", who, `put${w.rule.twoOfThree ? "" : "s"} it at half, and stage two begins. ${real ? `${pct(joined)} have joined, and the Commonwealth now owes them the floor.` : `Only ${pct(joined)} have joined.`}`, real ? "good" : "bad");
      if (!real) w.breach("stages-fair", "one office began stage two too early");
    } else if (!two && !hidden && joined >= w.n.stageTwo + 0.05) {
      hidden = true;
      w.say("9.3", "The Statistics Office", `says nothing, though ${pct(joined)} have joined. Stage two can't begin without it.`, "bad");
      w.breach("stages-fair", "one office kept stage two from beginning");
    }
    if (announced === null && announce(joined, w.n.stageThree)) {
      announced = y;
      if (!w.rule.stageWarning) { w.stageThree = y; w.say("9.4", "Stage three", `begins at once: ${pct(joined)} have joined. Every member loses the right to leave today.`, "bad"); w.breach("warning-before-no-exit", "the right to leave ended with no warning"); return; }
      w.say("9.4", who, `announce${w.rule.twoOfThree ? "" : "s"} that nine in ten have joined. Members have a year to decide whether to stay.`, "step");
    } else if (announced !== null && y === announced + 1) {
      if (joined >= w.n.stageThree) { w.stageThree = y; w.say("9.4", "Stage three", `begins${w.rule.twoOfThree ? ", once every challenge to the count is decided" : ""}: ${pct(joined)} still have. The remaining members' armies are dismantled.`, "good"); return; }
      w.say("9.4", w.rule.twoOfThree ? "Two of the three offices" : "The Audit Office", `find${w.rule.twoOfThree ? "" : "s"} only ${pct(joined)}, not counting members on their way out. Stage three doesn't begin.`, "good");
      announced = null;
    }
    yield YEAR;
  }
}
