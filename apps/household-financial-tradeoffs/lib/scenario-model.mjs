export const PRIORITIES = ["debt", "emergency", "goal"];

export const SCENARIO = {
  total: 1250,
  debtBalance: 8600,
  debtApr: 0.169,
  emergencyCurrent: 2400,
  emergencyTarget: 7500,
  goalCurrent: 600,
  goalTarget: 3600,
  horizonMonths: 12,
  bookends: {
    debt: { min: 350, max: 850 },
    emergency: { min: 100, max: 650 },
    goal: { min: 100, max: 600 },
  },
};

export const SEED_ALLOCATION = {
  debt: 450,
  emergency: 450,
  goal: 350,
};

export function isValidAllocation(allocation) {
  const total = PRIORITIES.reduce(
    (sum, priority) => sum + allocation[priority],
    0,
  );

  return (
    total === SCENARIO.total &&
    PRIORITIES.every((priority) => {
      const value = allocation[priority];
      const { min, max } = SCENARIO.bookends[priority];
      return Number.isFinite(value) && value >= min && value <= max;
    })
  );
}

export function applyTransfer(allocation, from, to, amount) {
  if (
    from === to ||
    !PRIORITIES.includes(from) ||
    !PRIORITIES.includes(to) ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    return null;
  }

  const next = {
    ...allocation,
    [from]: allocation[from] - amount,
    [to]: allocation[to] + amount,
  };

  return isValidAllocation(next) ? next : null;
}

function monthsToTarget(current, target, monthlyAmount) {
  if (current >= target) return 0;
  return Math.ceil((target - current) / monthlyAmount);
}

function calculateDebt(payment) {
  const monthlyRate = SCENARIO.debtApr / 12;
  let balance = SCENARIO.debtBalance;
  let interest = 0;
  let months = 0;
  let balanceAtHorizon = balance;

  while (balance > 0.005 && months < 600) {
    const monthlyInterest = balance * monthlyRate;
    const appliedPayment = Math.min(payment, balance + monthlyInterest);
    interest += monthlyInterest;
    balance = Math.max(0, balance + monthlyInterest - appliedPayment);
    months += 1;

    if (months === SCENARIO.horizonMonths) {
      balanceAtHorizon = balance;
    }
  }

  if (months < SCENARIO.horizonMonths) balanceAtHorizon = 0;

  return {
    payoffMonths: months,
    totalInterest: Math.round(interest),
    balanceAtHorizon: Math.round(balanceAtHorizon),
  };
}

export function calculatePath(allocation) {
  if (!isValidAllocation(allocation)) return null;

  const debt = calculateDebt(allocation.debt);
  const emergencyMonths = monthsToTarget(
    SCENARIO.emergencyCurrent,
    SCENARIO.emergencyTarget,
    allocation.emergency,
  );
  const goalMonths = monthsToTarget(
    SCENARIO.goalCurrent,
    SCENARIO.goalTarget,
    allocation.goal,
  );

  return {
    ...debt,
    emergencyMonths,
    goalMonths,
    emergencyAtHorizon:
      SCENARIO.emergencyCurrent + allocation.emergency * SCENARIO.horizonMonths,
    goalAtHorizon:
      SCENARIO.goalCurrent + allocation.goal * SCENARIO.horizonMonths,
  };
}
