// SPDX-License-Identifier: CC0-1.0
//
// Experiments: many runs at once, to measure what one run can't show.

import {
  World, YEAR, REGIONS, ASSUME, makeLaw, urgentAct, clingToPower, changeCharter, ceiling, budgets, courtOverTime,
} from "./engine.js";
import { PURPOSES } from "./scenarios.js";

/** The chance of at least k successes in n tries, worked out exactly. */
export function atLeast(k, n, p) {
  if (k <= 0) return 1;
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  let logC = 0, sum = 0;
  for (let i = 1; i <= k; i++) logC += Math.log(n - i + 1) - Math.log(i);
  const lp = Math.log(p), lq = Math.log(1 - p);
  for (let i = k; i <= n; i++) {
    sum += Math.exp(logC + i * lp + (n - i) * lq);
    logC += Math.log(n - i) - Math.log(i + 1);
  }
  return Math.min(1, sum);
}

/** How often an act passes, by how many terrans support it (3.4). */
export function panelOdds({ size = 1000, share = 0.53, from = 0.42, to = 0.62, step = 0.005 } = {}) {
  const need = share === 0.5 ? Math.floor(size / 2) + 1 : Math.ceil(share * size - 1e-9), rows = [];
  for (let s = from; s <= to + 1e-9; s += step) {
    const once = atLeast(need, size, s);
    rows.push({ support: s, once, twice: 1 - (1 - once) ** 2 });
  }
  return rows;
}

/** How much of a panel a disciplined movement fills, by how many others serve (4.3). */
export function movementSeats({ movement = 0.02, accepts = 0.9 } = {}) {
  const rows = [];
  for (let others = 0.01; others <= 0.6 + 1e-9; others += 0.01) rows.push({ others, seats: (movement * accepts) / (movement * accepts + (1 - movement) * others) });
  return rows;
}

/** How often a faction ever holds most of the Court within a number of years (7.2). */
export function courtCapture(numbers, { draft = 5, runs = 4000, years = 24, seed = 7 } = {}) {
  const rows = [];
  for (let grip = 0.1; grip <= 0.6 + 1e-9; grip += 0.05) {
    const w = new World(numbers, { draft, seed });
    let hit = 0;
    for (let i = 0; i < runs; i++) if (courtOverTime(w, { grip, years }).some((s) => s > w.n.judges / 2)) hit++;
    rows.push({ grip, captured: hit / runs });
  }
  return rows;
}

/** The share of ten years spent under emergency rule, by how many terrans go along with it (6.1). */
export function emergencyRule(numbers, { draft = 5, runs = 20, newEventEachTime = false, seed = 11 } = {}) {
  const rows = [];
  for (let support = 0.4; support <= 0.7 + 1e-9; support += 0.02) {
    let all = 0, unapproved = 0;
    for (let i = 0; i < runs; i++) {
      const w = new World(numbers, { draft, seed: seed + i });
      w.spawn(clingToPower(w, { support, newEventEachTime }));
      w.run(10 * YEAR);
      for (const [a, b, kind] of w.emergencyDays) { const d = Math.min(b, 10 * YEAR) - a; all += d; if (kind === "unapproved") unapproved += d; }
    }
    rows.push({ support, all: all / (runs * 10 * YEAR), unapproved: unapproved / (runs * 10 * YEAR) });
  }
  return rows;
}

/** How long proposals take to become law, for proposals of every kind (3.1 to 3.7). */
export function timeToLaw(numbers, { draft = 5, runs = 2000, seed = 3 } = {}) {
  const w = new World(numbers, { draft, seed }), days = [], fate = {};
  for (let i = 0; i < runs; i++) w.spawn(makeLaw(w, randomAct(w, 0.1, i)));
  w.run(60 * YEAR);
  for (const a of w.acts) {
    fate[a.status] = (fate[a.status] || 0) + 1;
    if (a.status === "in force") days.push(a.end - a.start);
  }
  days.sort((x, y) => x - y);
  const at = (q) => days[Math.floor(q * (days.length - 1))];
  return { days, fate, median: at(0.5), fast: at(0.1), slow: at(0.9), longest: at(1), lawful: days.length / runs };
}

/** Each body's best legal move against a law it hates. */
export const CAPTURED = [
  { name: "No one", move: "", act: {} },
  { name: "The Agenda Council", move: "never assigns it", act: { agenda: "stalls" } },
  { name: "The assembly", move: "never finishes it", act: { assembly: "stalls" } },
  { name: "The assembly", move: "rejects it", act: { assembly: "rejects" } },
  { name: "The assembly", move: "rewrites it so that it fails", act: { assembly: "rewrites" } },
  { name: "The assembly", move: "hides a flaw in it, then never mends it", act: { assembly: "flaws" } },
  { name: "The assembly", move: "passes it, then approves none of its rules", act: { assembly: "starves" } },
  { name: "The Planetary Court", move: "never answers", act: { court: "stalls" } },
  { name: "The Planetary Court", move: "rules against it every time, for new reasons", act: { court: "blocks" } },
  { name: "The Planetary Court", move: "strikes it down once it is law", act: { court: "strikes" } },
  { name: "The Planetary Court", move: "undoes every public vote on it", act: { court: "annuls", opposition: 0.02 } },
  { name: "Whoever audits the votes", move: "never finishes", act: { audit: "stalls" } },
  { name: "The Identity and Voting Office", move: "never counts the signatures", act: { count: "stalls" } },
  { name: "Most of the Guardians", move: "find harm in it", act: { guardians: "flags" } },
  { name: "Sixty delegates", move: "call a public vote", act: { delegatesAgainst: 60 } },
];

/** What happens to a petition 65% of terrans support when one body is out to stop it. */
export function captured(numbers, { draft = 5, support = 0.65, runs = 400, seed = 21, rule = {} } = {}) {
  return CAPTURED.map(({ name, move, act }) => {
    const days = [];
    for (let i = 0; i < runs; i++) {
      const w = new World(numbers, { draft, seed: seed + i, override: { rule } });
      w.spawn(makeLaw(w, { title: "A popular law", route: "petition", support, ...act }));
      w.run();
      const a = w.acts[0];
      if (a.status === "in force") days.push(a.end - a.start);
    }
    days.sort((x, y) => x - y);
    return { name, move, passes: days.length / runs, median: days.length ? days[Math.floor(days.length / 2)] : null };
  });
}

/**
 * How a review of the Court turns out (7.12), worked out exactly: how often it overturns a captured
 * Court, as it should, and an honest one, as it shouldn't. `right` is how often a community judge sees
 * an act rightly, and `movement` the share of them who vote as the wrong side wants whatever the act says.
 */
export function reviewOdds(numbers, { right = ASSUME.judges, movement = 0, share = 2 / 3 } = {}) {
  const n = numbers["review-judges"], need = share === 0.5 ? Math.floor(n / 2) + 1 : Math.ceil(share * n - 1e-9);
  return { captured: atLeast(need, n, (1 - movement) * right), honest: atLeast(need, n, movement + (1 - movement) * (1 - right)) };
}

/** How many terrans must join before the first bodies can be filled at full size (9.11, 4.3). */
export function foundingNeeds(numbers, { volunteers = ASSUME.volunteers, duty = ASSUME.duty, panels = 6 } = {}) {
  const n = numbers;
  const bodies = [
    { name: "Six standing assemblies", seats: 6 * n["assembly-size"], duty: false },
    { name: "Budget Assembly", seats: n["assembly-size"], duty: false },
    { name: "Assembly that chooses judges", seats: n["assembly-size"], duty: false },
    { name: "Agenda Council", seats: n["agenda-size"], duty: false },
    { name: "Oversight Council", seats: n["oversight-size"], duty: false },
    { name: "Guardians drawn from all terrans", seats: n["guardians"] / 2, duty: false },
    { name: "Emergency pool", seats: n["emergency-pool"], duty: true },
    { name: `${panels} deciding panels a year`, seats: panels * n["panel-size"], duty: true },
  ].map((b) => ({ ...b, asked: b.seats / (b.duty ? duty : volunteers) }));
  const sum = (list, key) => list.reduce((s, b) => s + b[key], 0), long = sum(bodies.filter((b) => !b.duty), "asked"), few = sum(bodies.filter((b) => b.duty), "asked");
  // `asked` is the need if no one is asked twice; `overlap` if those who turn down a long post may be asked for a few days' duty.
  return { bodies, seats: sum(bodies, "seats"), asked: long + few, overlap: Math.max(long, few + (long * volunteers)), start: n["founding-members"] };
}

/**
 * Who fills the founding assembly if nearly all the first members live in one country (9.11): the seats
 * that country may fill, those it would fill with no limit, and the members elsewhere needed for the rest.
 */
export function foundingAssembly(numbers, { volunteers = ASSUME.volunteers } = {}) {
  const seats = numbers["assembly-size"], cap = Math.floor(seats * numbers["founding-share"] + 1e-9), members = numbers["founding-members"];
  const largest = (members - (numbers["founding-countries"] - 1)) / members;
  return { seats, cap, unlimited: Math.round(seats * largest), elsewhere: (seats - cap) / volunteers, countries: Math.ceil(seats / cap) };
}

/** A made-up proposal. `hostility` sets how often someone acts in bad faith. */
export function randomAct(w, hostility, i) {
  const support = Math.min(0.85, Math.max(0.3, 0.56 + 0.09 * w.normal())), bad = () => w.chance(hostility), one = (...list) => list[Math.floor(list.length * w.rand())];
  return {
    title: `Proposal ${i + 1}`, support, route: ["petition", "stewards", "guardians", "community"][Math.floor(4 * w.rand())],
    agenda: bad() && w.chance(0.3) ? "stalls" : "assigns", assembly: bad() ? one("stalls", "rejects", "rewrites", "flaws", "starves") : w.chance(0.08) ? "rejects" : "drafts",
    signatures: w.chance(0.1) ? 0.012 : 0.0003,
    court: bad() && w.chance(0.4) ? one("stalls", "blocks", "strikes", "annuls") : "clear", breaksCharter: w.chance(0.06), insists: bad(),
    audit: bad() && w.chance(0.2) ? "stalls" : "done", count: bad() && w.chance(0.2) ? "stalls" : "done",
    guardians: w.chance(0.06) ? "flags" : bad() && w.chance(0.2) ? "stalls" : "clear",
    opposition: support < 0.6 && w.chance(0.15) ? 0.012 : 0, delegatesAgainst: w.chance(0.12) ? 60 : 0,
  };
}

/**
 * Thirty years of the whole Commonwealth at once: laws, budgets, crises, ceilings,
 * amendments, and people trying to break each of them.
 */
export function history(numbers, { draft = 5, seed = 1, years = 30, hostility = 0.2, proposals = 8 } = {}) {
  const w = new World(numbers, { draft, seed });
  let count = 0;
  w.onPublicVote = (act, r) => {
    if (r.passed && !act.reverses && w.chance(hostility)) w.spawn(makeLaw(w, { title: `Repeal of ${act.title}`, subject: act.subject, support: 0.5 + 0.08 * w.rand(), reverses: true, reversedOn: act.votedOn }), 200 * w.rand());
  };
  for (let y = 0; y < years; y++) {
    const at = () => (y + w.rand()) * YEAR;
    for (let k = 0; k < proposals; k++) w.spawn(makeLaw(w, randomAct(w, hostility, count++)), at());
    if (w.chance(0.5)) w.spawn(urgentAct(w, { title: `Urgent act of year ${y + 1}`, support: 0.55 + 0.2 * w.rand(), guardians: w.chance(0.15) ? "flags" : "clear", delegatesAgainst: w.chance(0.3) ? 60 : 0, ratifies: !w.chance(hostility), renews: w.chance(hostility) }), at());
    if (w.chance(0.4)) w.spawn(changeCharter(w, { title: `change ${y + 1}`, support: 0.45 + 0.3 * w.rand(), delegatesAgainst: Math.floor(200 * w.rand()), removesCheck: w.chance(hostility), layer: w.chance(0.3) ? "foundations" : "articles", breaksV7: w.chance(hostility / 3) ? "self" : undefined }), at());
  }
  for (const [i, name] of ["Climate change", "Nitrogen and phosphorus", "Freshwater", "Biosphere"].entries()) w.spawn(ceiling(w, { name, years, moves: -5, supportLow: 0.6 + 0.3 * w.rand(), supportHigh: 0.25 + 0.6 * w.rand() }), 60 * i);
  w.spawn(budgets(w, { years, calledEvery: hostility ? 3 : 0, flagEvery: 7 }));
  w.run((years + 12) * YEAR);
  return w;
}

/** Many histories, counting how often each purpose of the Charter is defeated. */
export function manyHistories(numbers, { draft = 5, runs = 100, seed = 100, ...rest } = {}) {
  const failed = Object.fromEntries(Object.keys(PURPOSES).map((k) => [k, 0]));
  let acts = 0, laws = 0, ballots = 0, questions = 0, most = 0;
  for (let i = 0; i < runs; i++) {
    const w = history(numbers, { draft, seed: seed + i, ...rest });
    for (const k of new Set(w.breaches.map((b) => b.rule))) failed[k]++;
    acts += w.acts.length;
    laws += w.acts.filter((a) => a.status === "in force").length;
    ballots += w.ballotSizes.length;
    questions += w.ballotSizes.reduce((s, x) => s + x, 0);
    most = Math.max(most, ...w.ballotSizes);
  }
  return { failed: Object.fromEntries(Object.entries(failed).map(([k, v]) => [k, v / runs])), acts: acts / runs, laws: laws / runs, perBallot: questions / ballots, most, runs };
}

export { REGIONS };
