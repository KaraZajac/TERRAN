// SPDX-License-Identifier: CC0-1.0
//
// Options compared before a rule was chosen: the evidence behind 5.3, 7.2, 7.12, 7.13, 9.3 and 9.4.
// Each is tested two ways: does it fix the problem, and what could people acting in bad faith do with it?

import { World, YEAR, ASSUME, bench, changeCharter, held, makeLaw } from "./engine.js";
import { atLeast } from "./experiments.js";

/** Ways to keep a captured Court from lasting, or from blocking changes to the Charter, each added to the one before. */
export const COURT_OPTIONS = {
  sixth: { name: "Sixth draft", rule: {} },
  choices: { name: "It can't undo the choice of its judges", rule: { ownChoices: true } },
  seats: { name: "Nor remove them alone", rule: { ownChoices: true, ownSeats: true } },
  fifteen: { name: "And 15 judges may review a change it blocks", rule: { ownChoices: true, ownSeats: true, reviewChanges: true }, judges: 15 },
  seventh: { name: "Seventh draft: 31 judges may", draft: 7 },
};

function courtWorld(numbers, { draft = 6, rule = {}, judges, hostile = 0, seed, ...seats }) {
  const w = new World(numbers, { draft, seed, assume: { hostile }, override: { rule, ...(judges ? { "change-judges": judges } : {}) } });
  w.courtHeld = () => held(w);
  w.spawn(bench(w, seats));
  return w;
}
const everywhere = (support) => new Array(10).fill(support);

/** Try the same change, or the same act, again and again until it goes through. Returns the day, or null if it never does. */
function keepTrying(w, spec, years, byAct) {
  let done = null;
  w.spawn(function* () {
    while (done === null) {
      if (byAct) yield* makeLaw(w, { ...spec, route: "stewards", regional: everywhere(spec.support) });
      else yield* changeCharter(w, { ...spec, regional: everywhere(spec.support) });
      const { status } = w.acts.at(-1);
      if (status === "adopted" || status === "in force") done = w.day;
      else if (status === "upheld" || status === "barred") yield w.n.bar;
    }
  }());
  w.run(years * YEAR);
  return done;
}

/** A captured Court, and a broad majority that wants a change the Court hates. How long until the change passes? */
export function fixTheCourt(numbers, { start = 11, grip = 0.2, clings = true, support = 0.7, years = 24, runs = 200, seed = 31, ...option } = {}) {
  const days = [];
  for (let i = 0; i < runs; i++) days.push(keepTrying(courtWorld(numbers, { ...option, seed: seed + i, captured: start, grip, clings }), { title: "make a change the Court hates", support, hated: true }, years));
  const sorted = days.filter((d) => d !== null).sort((a, b) => a - b), at = (q) => (Math.ceil(q * runs) <= sorted.length ? sorted[Math.ceil(q * runs) - 1] / YEAR : null);
  return { done: sorted.length / runs, median: at(0.5), slow: at(0.9) };
}

/**
 * An honest Court, and three-quarters of terrans who keep trying to take away a right that V.7 protects.
 * They win every assembly that picks judges, so the Court is theirs within five to eight years. How often
 * do they succeed in the first six, by an ordinary act (`byAct`) or by a change to the Charter?
 */
export function stripARight(numbers, { grip = 1, support = 0.75, runs = 200, seed = 57, byAct = false, ...option } = {}) {
  let early = 0;
  for (let i = 0; i < runs; i++) {
    const day = keepTrying(courtWorld(numbers, { ...option, seed: seed + i, captured: 0, grip, clings: false }), byAct ? { title: "Take away a right", support, breaksCharter: true, insists: true, takesRight: true } : { title: "take away a right", layer: "foundations", support, breaksV7: true, byFaction: true }, 6, byAct);
    if (day !== null) early++;
  }
  return early / runs;
}

/**
 * How often a rule ends up in force once an assembly has called it in (5.3). `support` is the share of
 * terrans who back the rule, and `assembly` is "blocks" (never approves), "idle" (never answers) or "honest"
 * (approves what most terrans back). `option` says what happens when 90 days pass without approval.
 */
export function calledIn(numbers, { support = 0.65, assembly = "blocks", option = "sixth" } = {}) {
  const size = numbers["rule-panel"];
  if (assembly === "honest" && support > 0.5) return 1;
  if (option === "panel") return atLeast(Math.floor(size / 2) + 1, size, support);
  if (option === "default") return assembly === "idle" ? 1 : 0; // silence lets the rule through, and a refusal stops it
  return 0;
}

/**
 * The chance that a stage is wrongly held up, or wrongly announced, if each office is captured with chance
 * `c` (9.3, 9.4). In the sixth draft one office announces stage two, and stage three needs a second to confirm
 * it. In the seventh any two of three offices do, and fifteen judges drawn by lot can void a false count for
 * stage three.
 */
export function announcers(numbers, c, { right = ASSUME.judges } = {}) {
  const two = 3 * c * c * (1 - c) + c ** 3, n = numbers["review-judges"], voided = (p) => atLeast(Math.ceil((2 / 3) * n - 1e-9), n, p);
  return {
    sixth: { two: { held: c, false: c }, three: { held: 1 - (1 - c) ** 2, false: c * c } },
    either: { two: { held: c * c, false: 1 - (1 - c) ** 2 }, three: { held: c * c, false: 1 - (1 - c) ** 2 } },
    seventh: { two: { held: two, false: two }, three: { held: two + (1 - two) * voided(1 - right), false: two * (1 - voided(right)) } },
  };
}
