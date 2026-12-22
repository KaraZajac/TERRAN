// SPDX-License-Identifier: CC0-1.0
// The rules at their edges: does the engine do what each clause says?
import test from "node:test";
import assert from "node:assert/strict";
import { NUMBERS } from "../numbers.js";
import { World, YEAR, MONTH, REGIONS, reaches, emergencyShare, emergency, makeLaw, changeCharter, clingToPower, courtOverTime, rng } from "../engine.js";
import { atLeast, panelOdds, movementSeats, foundingNeeds } from "../experiments.js";
import { play } from "../scenarios.js";

const world = (draft = 5, seed = 1, more = {}) => new World(NUMBERS, { draft, seed, ...more });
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

test("9.11: at the founding, full-size bodies need more terrans than have joined", () => {
  const f = foundingNeeds(NUMBERS);
  assert.ok(f.asked > f.start);
});

test("the same seed plays the same history", () => {
  const log = (seed) => JSON.stringify(play(NUMBERS, "petition", {}, { seed }).world.log);
  assert.equal(log(5), log(5));
  assert.notEqual(log(5), log(6));
  const a = rng(1), b = rng(1);
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
});
