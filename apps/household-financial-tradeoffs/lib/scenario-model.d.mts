export type Priority = "debt" | "emergency" | "goal";

export type Allocation = Record<Priority, number>;

export type PathOutcome = {
  payoffMonths: number;
  totalInterest: number;
  balanceAtHorizon: number;
  emergencyMonths: number;
  goalMonths: number;
  emergencyAtHorizon: number;
  goalAtHorizon: number;
};

export const PRIORITIES: Priority[];
export const SCENARIO: {
  total: number;
  debtBalance: number;
  debtApr: number;
  emergencyCurrent: number;
  emergencyTarget: number;
  goalCurrent: number;
  goalTarget: number;
  horizonMonths: number;
  bookends: Record<Priority, { min: number; max: number }>;
};
export const SEED_ALLOCATION: Allocation;

export function isValidAllocation(allocation: Allocation): boolean;
export function applyTransfer(
  allocation: Allocation,
  from: Priority,
  to: Priority,
  amount: number,
): Allocation | null;
export function calculatePath(allocation: Allocation): PathOutcome | null;
