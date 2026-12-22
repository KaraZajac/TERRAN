// SPDX-License-Identifier: CC0-1.0
// The comparisons behind the seventh draft's rules: do they still show what the text says they do?
import test from "node:test";
import assert from "node:assert/strict";
import { NUMBERS } from "../numbers.js";
import { COURT_OPTIONS, announcers, calledIn, fixTheCourt, stripARight } from "../options.js";

const slow = (r) => r.slow ?? Infinity; // null means not within the 24 years played

test("a captured Court lasts if it may undo choices or remove judges alone, and not if others must agree", () => {
  const run = (id) => fixTheCourt(NUMBERS, { ...COURT_OPTIONS[id], runs: 80 });
  assert.equal(run("sixth").done, 0);
  assert.ok(run("seats").done > 0.97);
  assert.ok(slow(run("choices")) > slow(run("seats")) + 3, "a faction that can still remove judges lasts years longer");
  assert.ok(run("seventh").median < run("seats").median - 3, "a review of the changes it blocks is faster");
});

test("rules about the Court's seats give a hostile majority nothing, and a review of changes gives it a little", () => {
  const early = (id, hostile) => stripARight(NUMBERS, { ...COURT_OPTIONS[id], hostile, runs: 250 });
  assert.equal(early("sixth", 0.5), 0);
  assert.equal(early("seats", 0.5), 0);
  assert.equal(early("seventh", 0.2), 0);
  assert.ok(early("seventh", 0.4) < early("fifteen", 0.4) / 2, "31 judges are much harder to sway than 15");
});

test("7.12: an act against a protected right is far harder to push through in the seventh draft than in the sixth", () => {
  const byAct = (draft) => stripARight(NUMBERS, { draft, byAct: true, hostile: 0.4, runs: 250 });
  assert.ok(byAct(7) < byAct(6) / 2);
});

test("when a rule is called in, only a panel lets a popular one through and stops an unpopular one", () => {
  const at = (support, assembly, option) => calledIn(NUMBERS, { support, assembly, option });
  assert.equal(at(0.65, "blocks", "sixth"), 0);
  assert.equal(at(0.65, "blocks", "default"), 0);
  assert.ok(at(0.65, "blocks", "panel") > 0.999);
  assert.equal(at(0.35, "idle", "default"), 1);
  assert.ok(at(0.35, "idle", "panel") < 0.001);
});

test("any two of three offices are harder to stop than one, and a false stage three is harder to fake", () => {
  const { sixth, seventh } = announcers(NUMBERS, 0.1);
  assert.ok(seventh.two.held < sixth.two.held && seventh.two.false < sixth.two.false);
  assert.ok(seventh.three.held < sixth.three.held && seventh.three.false < sixth.three.false);
  assert.ok(Math.abs(seventh.two.held - 0.028) < 1e-9);
});
