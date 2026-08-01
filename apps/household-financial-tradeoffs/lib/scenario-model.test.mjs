import assert from "node:assert/strict";
import test from "node:test";

import {
  applyTransfer,
  calculatePath,
  isValidAllocation,
  SCENARIO,
  SEED_ALLOCATION,
} from "./scenario-model.mjs";

test("the seed allocation is valid and conserves the complete plan", () => {
  assert.equal(isValidAllocation(SEED_ALLOCATION), true);
  assert.equal(
    Object.values(SEED_ALLOCATION).reduce((sum, value) => sum + value, 0),
    SCENARIO.total,
  );
});

test("a transfer preserves the total and respects every bookend", () => {
  const next = applyTransfer(SEED_ALLOCATION, "goal", "emergency", 100);

  assert.deepEqual(next, { debt: 450, emergency: 550, goal: 250 });
  assert.equal(isValidAllocation(next), true);
});

test("a transfer cannot bypass the required debt minimum", () => {
  const atMinimum = { debt: 350, emergency: 550, goal: 350 };

  assert.equal(applyTransfer(atMinimum, "debt", "emergency", 50), null);
});

test("more debt allocation reduces modeled payoff time and interest", () => {
  const lowerDebt = calculatePath(SEED_ALLOCATION);
  const higherDebt = calculatePath({ debt: 650, emergency: 350, goal: 250 });

  assert.ok(lowerDebt);
  assert.ok(higherDebt);
  assert.ok(higherDebt.payoffMonths < lowerDebt.payoffMonths);
  assert.ok(higherDebt.totalInterest < lowerDebt.totalInterest);
});

test("more reserve allocation advances the reserve milestone", () => {
  const baseline = calculatePath(SEED_ALLOCATION);
  const reserveEmphasis = calculatePath({
    debt: 400,
    emergency: 600,
    goal: 250,
  });

  assert.ok(baseline);
  assert.ok(reserveEmphasis);
  assert.ok(reserveEmphasis.emergencyMonths < baseline.emergencyMonths);
  assert.ok(reserveEmphasis.emergencyAtHorizon > baseline.emergencyAtHorizon);
});
