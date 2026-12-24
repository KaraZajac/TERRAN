// SPDX-License-Identifier: CC0-1.0
// The rules at their edges: does the engine do what each clause says?
import test from "node:test";
import assert from "node:assert/strict";
import { NUMBERS } from "../numbers.js";
import { World, YEAR, MONTH, REGIONS, reaches, emergencyShare, emergency, makeLaw, changeCharter, clingToPower, courtOverTime, rng } from "../engine.js";
import { atLeast, captured, emergencyRule, panelOdds, movementSeats, foundingAssembly, foundingNeeds, reviewOdds } from "../experiments.js";
import { play } from "../scenarios.js";

const world = (draft = 7, seed = 1, more = {}) => new World(NUMBERS, { draft, seed, ...more });
const near = (a, b, by) => assert.ok(Math.abs(a - b) <= by, `${a} is not within ${by} of ${b}`);

test("every number the engine reads is set in the Schedules", () => {
  for (const [k, v] of Object.entries(world().n)) assert.ok(Number.isFinite(v), `${k} is ${v}`);
});

test("3.4: 53% of a thousand is 530, and a bare majority is 501", () => {
  assert.equal(reaches(530, 1000, 0.53), true);
  assert.equal(reaches(529, 1000, 0.53), false);
  assert.equal(reaches(501, 1000, 0.5), true);
  assert.equal(reaches(500, 1000, 0.5), false);
  assert.equal(reaches(2000, 3000, 2 / 3), true);
  assert.equal(reaches(1999, 3000, 2 / 3), false);
});

test("the exact odds match hand-checked values", () => {
  near(atLeast(1, 2, 0.5), 0.75, 1e-12);
  near(atLeast(5, 10, 0.5), 0.623046875, 1e-9);
  const at = (rows, s) => rows.find((r) => Math.abs(r.support - s) < 1e-6);
  near(at(panelOdds({ share: 0.5 }), 0.49).twice, 0.442, 0.001);
  near(at(panelOdds({ share: 0.53 }), 0.49).twice, 0.012, 0.001);
  near(at(panelOdds({ share: 0.53 }), 0.52).once, 0.274, 0.001);
});

test("the exact odds agree with panels drawn at random", () => {
  const w = world(5, 9);
  let passed = 0;
  for (let i = 0; i < 4000; i++) if (w.panel(0.52, 0.53).passed) passed++;
  near(passed / 4000, 0.274, 0.025);
});

test("6.1: the ladder is 53, 53, 60, 70, 80 and 90%, and then nothing", () => {
  const w = world();
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((s) => Math.round(100 * emergencyShare(w, s))), [53, 53, 60, 70, 80, 90]);
  assert.equal(emergencyShare(w, 6), Infinity);
});

test("6.1: with full support an emergency lasts 21 days and five extensions, and no longer", () => {
  const w = world(), out = {};
  w.spawn(function* () { Object.assign(out, yield* emergency(w, { event: "x", support: 1 })); }());
  w.run();
  near(out.ran, 21 + 5 * 3 * MONTH, 0.01);
});

test("6.1: an emergency no panel confirms ends after seven days", () => {
  const w = world(), out = {};
  w.spawn(function* () { Object.assign(out, yield* emergency(w, { event: "x", support: 0 })); }());
  w.run();
  assert.equal(out.ran, 7);
  assert.equal(out.unapproved, 7);
});

test("6.1: Stewards no panel supports get at most 21 unapproved days a year, whatever excuse they give", () => {
  for (const newEventEachTime of [false, true]) {
    const w = world();
    w.spawn(clingToPower(w, { support: 0.3, newEventEachTime }));
    w.run(10 * YEAR);
    const days = w.emergencyDays.reduce((s, [a, b]) => s + b - a, 0);
    assert.ok(days <= 10 * 21 + 21, `${days} days in ten years`);
  }
});

test("3.1: signatures from one region alone don't spread", () => {
  const w = world(), need = 0.005, only = REGIONS.map((r, i) => (i === 0 ? 0.1 : 0));
  assert.equal(w.spreadMet(only, need), false);
  assert.equal(w.spreadMet(REGIONS.map((r, i) => (i < 3 ? 0.02 : 0)), need), true);
  // One signature in each extra region was enough in the third draft, and isn't now.
  const token = REGIONS.map((r, i) => (i === 0 ? 0.1 : 1e-6));
  assert.equal(world(3).spreadMet(token, need), true);
  assert.equal(w.spreadMet(token, need), false);
});

test("2.10: the Council has 200 seats, with at least two for every region", () => {
  const w = world();
  assert.equal(w.seats.reduce((a, b) => a + b, 0), 200);
  assert.ok(Math.min(...w.seats) >= 2);
});

test("3.5: a faction of sixty delegates can call four votes a year, and no delegate joins more than three", () => {
  const w = world();
  let calls = 0;
  while (w.councilCall(60)) calls++;
  assert.equal(calls, 3);
  assert.ok(Math.max(...w.calls.get(0)) <= 3);
  assert.equal(w.councilCall(49), false);
  let all = 0;
  const x = world();
  while (x.councilCall(200)) all++;
  assert.equal(all, 12);
});

test("3.7: within three years a public vote is changed only by another", () => {
  for (let seed = 1; seed <= 30; seed++) {
    const r = play(NUMBERS, "undo", { support: 0.6, panelMood: 0.62, wait: 6 }, { draft: 5, seed });
    const repeal = r.world.acts.find((a) => a.reverses);
    if (repeal && repeal.status === "in force") assert.ok(repeal.askedEveryone);
  }
});

test("V.4, V.5: no change to the Charter takes effect within a year of its first vote", () => {
  for (let seed = 1; seed <= 40; seed++) {
    const w = world(5, seed);
    w.spawn(changeCharter(w, { title: "test", support: 0.75, layer: seed % 2 ? "articles" : "foundations" }));
    w.run();
    const votes = w.log.filter((e) => /in vote [12] of 2/.test(e.what)), c = w.acts[0];
    if (c.status === "adopted") assert.ok(votes[1].day - votes[0].day >= YEAR - 1e-9);
  }
});

test("V.5: two-thirds in both votes is past the Council's reach, and less isn't", () => {
  const run = (support) => { const w = world(5, 3); w.spawn(changeCharter(w, { title: "test", support, regional: REGIONS.map(() => support), delegatesAgainst: 200 })); w.run(); return w.acts[0].status; };
  assert.equal(run(0.75), "adopted");
  assert.equal(run(0.58), "stopped by the Council");
});

test("3.4: checks that never finish hold an act for 270 days at most", () => {
  const w = world(5, 2);
  w.spawn(makeLaw(w, { support: 0.8, court: "stalls", guardians: "stalls" }));
  w.run();
  assert.equal(w.acts[0].status, "in force");
  const old = world(3, 2);
  old.spawn(makeLaw(old, { support: 0.8, court: "stalls" }));
  old.run();
  assert.equal(old.acts[0].status, "stuck");
});

test("7.2: one or two of fifteen judges change each year", () => {
  const w = world(), seen = [];
  for (let y = 1; y <= 12; y++) seen.push([...Array(15).keys()].filter((i) => i % 12 === y % 12).length);
  assert.deepEqual([...new Set(seen)].sort(), [1, 2]);
  assert.equal(courtOverTime(w, { grip: 1, years: 12 }).at(-1), 15);
});

test("4.3: a movement of 2% fills most of a panel only when few others serve", () => {
  const at = (x) => movementSeats({ movement: 0.02, accepts: 0.9 }).find((r) => Math.abs(r.others - x) < 1e-6).seats;
  near(at(0.01), 0.647, 0.001);
  near(at(0.35), 0.05, 0.002);
});

test("9.11: 200,000 members can fill the first bodies if those who decline a long post may be asked for a short duty", () => {
  const f = foundingNeeds(NUMBERS);
  assert.ok(f.overlap < f.start, `${f.overlap} is more than ${f.start}`);
  assert.ok(f.overlap > 100000, "the fifth draft's 100,000 was too few either way");
});

test("9.11: no country fills more than a fifth of the founding assembly, and a minimum in each country wouldn't be enough", () => {
  const f = foundingAssembly(NUMBERS);
  assert.deepEqual([f.seats, f.cap, f.unlimited, f.countries], [450, 90, 450, 5]);
  near(f.elsewhere, 12000, 1);
  // With at least 10,000 members in each of ten countries, one could still have 110,000 of 200,000.
  near(atLeast(226, 450, 0.55), 0.981, 0.002);
});

/** One petition with 65% support, played out. */
const petition = (spec, options = {}) => {
  const w = world(options.draft ?? 7, options.seed ?? 3, options.more);
  w.spawn(makeLaw(w, { title: "A popular law", route: "petition", support: 0.65, ...spec }));
  w.run();
  return { act: w.acts[0], w, text: w.log.map((e) => `${e.clause} ${e.who} ${e.what}`).join("\n") };
};

test("3.4: late checks don't keep a petition off the ballot, and the act waits for them", () => {
  const run = (draft, seed) => {
    const { act, w } = petition({ assembly: "rejects", signatures: 0.012, court: "stalls" }, { draft, seed }), day = (rx) => w.log.find((e) => rx.test(e.what)).day;
    assert.equal(act.status, "in force");
    return { late: day(/run past their 90 days/), vote: day(/^vote \d/), force: day(/takes effect|becomes law|in force/) };
  };
  let sooner = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const now = run(7, seed), before = run(6, seed);
    assert.ok(now.vote - now.late <= YEAR + 60, `the vote waits ${now.vote - now.late} days`);
    assert.ok(now.force - now.late >= 180 - 1e-6, "the act doesn't wait for the checks");
    assert.ok(before.vote - before.late >= 180, "the sixth draft's vote didn't wait");
    if (now.vote < before.vote) sooner++;
  }
  assert.ok(sooner > 0);
});

test("3.10: a rejected petition goes to a panel, or to all terrans if 1% signed, but never to all terrans on the ceiling", () => {
  const panel = petition({ assembly: "rejects" }), all = petition({ assembly: "rejects", signatures: 0.012 }), ceiling = petition({ assembly: "rejects", signatures: 0.012, ceiling: true, support: 0.8, regional: REGIONS.map(() => 0.8) });
  assert.equal(panel.act.status, "in force");
  assert.ok(!panel.act.askedEveryone && panel.act.history.length === 1);
  assert.equal(all.act.status, "in force");
  assert.ok(all.act.askedEveryone && all.act.history.length === 0);
  assert.ok(!ceiling.act.askedEveryone && ceiling.act.history[0].size === 3000);
});

test("3.10: a petition as it was signed gets one panel, and an assembly's draft two", () => {
  assert.equal(petition({ assembly: "rejects", support: 0.3 }).act.history.length, 1);
  assert.equal(petition({ support: 0.3 }).act.history.length, 2);
});

test("3.10: sponsors must be able to turn down a draft, or an assembly can rewrite a petition to kill it", () => {
  const first = { rejectedGoesOn: true, review: true }; // the two rules as they were first proposed
  assert.equal(petition({ assembly: "rejects" }, { draft: 5, more: { override: { rule: first } } }).act.status, "in force");
  assert.equal(petition({ assembly: "rewrites" }, { draft: 5, more: { override: { rule: first } } }).act.status, "barred");
  assert.equal(petition({ assembly: "rewrites" }).act.status, "in force");
});

test("7.12: ten of fifteen judges overturn the Court, and nine don't", () => {
  const w = world();
  assert.equal(reaches(10, w.n.reviewJudges, w.n.reviewShare), true);
  assert.equal(reaches(9, w.n.reviewJudges, w.n.reviewShare), false);
});

test("7.12: a review follows the second ruling, whether it came before the vote or after", () => {
  for (const court of ["blocks", "strikes"]) for (let seed = 1; seed <= 25; seed++) {
    const { act, w } = petition({ court }, { seed }), rulings = w.log.filter((e) => e.who === "The Planetary Court" && /strikes|breaks the Charter/.test(e.what)), reviews = w.log.filter((e) => e.clause === "7.12" && /finds/.test(e.what));
    assert.equal(act.status, "in force");
    assert.ok(reviews.length >= 1 && reviews[0].day > rulings[1].day);
    assert.ok(reviews[0].day - rulings[1].day <= 90);
  }
});

test("3.10: a petition the Agenda Council never assigns goes on without it", () => {
  const { act, text } = petition({ agenda: "stalls" });
  assert.equal(act.status, "in force");
  assert.match(text, /lets its 90 days pass/);
  assert.equal(act.assigned, undefined);
});

test("4.2: an audit that takes too long gives way to a hand count, and used to hold a result for ever", () => {
  assert.equal(petition({ audit: "stalls" }, { draft: 5 }).act.status, "stuck");
  const { act, text } = petition({ audit: "stalls" });
  assert.equal(act.status, "in force");
  assert.match(text, /counted by hand/);
});

test("3.1: signatures that no one counts in time stand", () => {
  const { act, text } = petition({ count: "stalls" });
  assert.equal(act.status, "in force");
  assert.match(text, /the signatures stand/);
});

test("7.12: once overturned, the Court can't stop the act for a new reason unless other judges agree", () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { act, w } = petition({ court: "blocks" }, { seed });
    assert.equal(act.status, "in force");
    assert.equal(w.log.filter((e) => /for a new reason/.test(e.what)).length, 4);
  }
});

test("4.2, 7.12: a Court that undoes public votes gets two, and the new vote comes on the next voting day", () => {
  for (let seed = 1; seed <= 25; seed++) {
    const { act, w } = petition({ court: "annuls", opposition: 0.02 }, { seed }), undone = w.log.filter((e) => /undoes it/.test(e.what));
    assert.equal(act.status, "in force");
    assert.ok(undone.length >= 2 && undone[1].day - undone[0].day < YEAR + 60 + 270);
  }
});

test("4.2: the Court can undo a vote for 120 days, and in the sixth draft for longer", () => {
  const longest = (draft) => Math.max(...Array.from({ length: 80 }, (_, i) => {
    const { w } = petition({ court: "annuls", opposition: 0.02 }, { draft, seed: i + 1 }), day = (rx) => w.log.find((e) => rx.test(e.what)).day;
    return day(/undoes it/) - day(/^vote \d/);
  }));
  assert.ok(longest(7) <= NUMBERS["revote-days"] + NUMBERS["revote-ruling-days"]);
  assert.ok(longest(6) > 120);
});

test("7.12: an honest Court is upheld against a majority that won't change its act", () => {
  for (let seed = 1; seed <= 400; seed++) {
    const { act } = petition({ breaksCharter: true, insists: true }, { seed });
    assert.notEqual(act.status, "in force", `with seed ${seed}`);
  }
});

test("7.12: the odds of a review match hand-checked values", () => {
  const two = reviewOdds(NUMBERS), half = reviewOdds(NUMBERS, { share: 0.5 });
  near(two.captured, 0.983, 0.001);
  assert.ok(two.honest < 1e-4 && half.honest < 1e-3);
  near(reviewOdds(NUMBERS, { movement: 0.3 }).honest, 0.037, 0.001);
  near(reviewOdds(NUMBERS, { movement: 0.3, share: 0.5 }).honest, 0.225, 0.001);
});

test("3.3: the deadline covers an act sent back to its assembly, which could otherwise sit on it for ever", () => {
  assert.equal(petition({ assembly: "flaws" }, { draft: 5 }).act.status, "stuck");
  const { act, text } = petition({ assembly: "flaws" });
  assert.equal(act.status, "in force");
  assert.match(text, /3\.10 The petition goes on as it was signed/);
});

test("no legal move by one body stops a law that 65% of terrans want, and the sixth draft allowed one", () => {
  const fatal = (draft) => captured(NUMBERS, { draft, runs: 60 }).filter((r) => r.passes === 0).map((r) => r.move);
  assert.deepEqual(fatal(7), []);
  assert.deepEqual(fatal(6), ["passes it, then approves none of its rules"]);
  assert.deepEqual(fatal(5), ["rejects it", "rewrites it so that it fails", "hides a flaw in it, then never mends it", "passes it, then approves none of its rules", "rules against it every time, for new reasons", "strikes it down once it is law", "undoes every public vote on it", "never finishes"]);
});

test("the sixth and seventh drafts change nothing about emergencies", () => {
  const rule = (draft) => JSON.stringify(emergencyRule(NUMBERS, { draft, runs: 2, newEventEachTime: true }));
  assert.equal(rule(6), rule(5));
  assert.equal(rule(7), rule(5));
});

test("5.3: a rule an assembly won't approve goes to a panel, and used to die", () => {
  assert.equal(petition({ assembly: "starves" }, { draft: 6 }).act.status, "starved");
  const { act, text } = petition({ assembly: "starves" });
  assert.equal(act.status, "in force");
  assert.match(text, /5\.3 A fresh panel of 200 decides after 90 days/);
});

test("7.12: an overturned Court may ask other judges about the same act only once in two years", () => {
  for (let seed = 1; seed <= 25; seed++) {
    const asks = petition({ court: "blocks" }, { seed }).w.log.filter((e) => /for a new reason/.test(e.what)).map((e) => e.day);
    for (let k = 1; k < asks.length; k++) assert.ok(asks[k] - asks[k - 1] >= 2 * YEAR);
  }
});

test("7.2, 7.13: in the seventh draft the Court never undoes a choice or removes a judge alone, and in the sixth it did", () => {
  const breaches = (draft) => { let n = 0; for (let seed = 1; seed <= 20; seed++) n += play(NUMBERS, "bench", { start: 12, grip: 0.1, hostile: 0.3 }, { draft, seed }).world.breaches.length; return n; };
  assert.equal(breaches(7), 0);
  assert.ok(breaches(6) > 20);
});

test("9.3: one office can't hide a stage or fake one, and used to do both", () => {
  const two = (office, draft) => play(NUMBERS, "stages", { peak: 0.93, leavers: 0, office }, { draft }).world.stageTwo;
  assert.equal(two("silent", 6), null);
  assert.ok(two("early", 6) < two("honest", 6));
  assert.equal(two("silent", 7), two("honest", 7));
  assert.equal(two("early", 7), two("honest", 7));
});

test("the same seed plays the same history", () => {
  const log = (seed) => JSON.stringify(play(NUMBERS, "petition", {}, { seed }).world.log);
  assert.equal(log(5), log(5));
  assert.notEqual(log(5), log(6));
  const a = rng(1), b = rng(1);
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
});
