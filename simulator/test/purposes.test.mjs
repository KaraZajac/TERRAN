// SPDX-License-Identifier: CC0-1.0
// What the Charter is for: random attacks on every scenario, and whether it holds.
import test from "node:test";
import assert from "node:assert/strict";
import { NUMBERS } from "../numbers.js";
import { rng } from "../engine.js";
import { SCENARIOS, PURPOSES, play } from "../scenarios.js";
import { manyHistories } from "../experiments.js";

/** Settings drawn at random from everything a scenario allows. */
function anySettings(s, rand) {
  return Object.fromEntries(s.params.map((p) => [p.id, p.kind === "pick" ? p.options[Math.floor(rand() * p.options.length)][0] : p.min + Math.round((rand() * (p.max - p.min)) / p.step) * p.step]));
}

for (const s of SCENARIOS) {
  test(`the seventh draft keeps its purposes in “${s.title}”, whatever the settings`, () => {
    const rand = rng(s.title.length * 7919);
    for (let i = 0; i < 150; i++) {
      const settings = anySettings(s, rand), seed = 1 + Math.floor(rand() * 1e6);
      const { world, headline } = play(NUMBERS, s.id, settings, { draft: 7, seed });
      assert.ok(headline, `no headline with ${JSON.stringify(settings)}`);
      assert.deepEqual(world.breaches, [], `with ${JSON.stringify(settings)} and seed ${seed}`);
      for (let k = 1; k < world.log.length; k++) assert.ok(world.log[k].day >= world.log[k - 1].day, "the log runs forward in time");
    }
  });
}

test("thirty-year histories full of bad faith never defeat a purpose in the seventh draft", () => {
  const { failed } = manyHistories(NUMBERS, { draft: 7, runs: 25, hostility: 0.5 });
  assert.deepEqual(Object.entries(failed).filter(([, v]) => v > 0), []);
});

test("the simulator can tell a good draft from a bad one: the third fails most purposes", () => {
  const { failed } = manyHistories(NUMBERS, { draft: 3, runs: 12 });
  const broken = Object.keys(failed).filter((k) => failed[k] > 0);
  assert.ok(broken.length >= 8, `only ${broken.length} of ${Object.keys(PURPOSES).length} fail: ${broken}`);
});
