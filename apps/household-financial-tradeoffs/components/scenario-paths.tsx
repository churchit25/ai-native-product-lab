"use client";

import { Button } from "@product-lab/ui";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  applyTransfer,
  calculatePath,
  PRIORITIES,
  SCENARIO,
  SEED_ALLOCATION,
} from "@/lib/scenario-model.mjs";
import type {
  Allocation,
  PathOutcome,
  Priority,
} from "@/lib/scenario-model.mjs";

const PRIORITY_CONTENT: Record<
  Priority,
  { label: string; shortLabel: string; description: string }
> = {
  debt: {
    label: "Debt reduction",
    shortLabel: "debt",
    description: "$350 is the required monthly minimum.",
  },
  emergency: {
    label: "Emergency reserve",
    shortLabel: "the reserve",
    description: "The household keeps at least $100 going to its reserve.",
  },
  goal: {
    label: "Near-term goal",
    shortLabel: "the goal",
    description: "The household keeps at least $100 going to this goal.",
  },
};

type Stage = "shape-a" | "shape-b" | "edit" | "compare" | "note";
type EditTarget = "a" | "b" | null;

type PendingChange = {
  priority: Priority;
  draft: string;
};

type BalanceOption = {
  key: string;
  label: string;
  next: Allocation;
  delta: number;
  description: string;
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatMonths(months: number) {
  if (months === 0) return "Already reached";
  return `${months} ${months === 1 ? "month" : "months"}`;
}

function pathName(allocation: Allocation) {
  const highest = PRIORITIES.reduce((current, priority) =>
    allocation[priority] > allocation[current] ? priority : current,
  );
  return `${PRIORITY_CONTENT[highest].label} emphasis`;
}

function equalAllocations(a: Allocation, b: Allocation) {
  return PRIORITIES.every((priority) => a[priority] === b[priority]);
}

function allocationTotal(allocation: Allocation) {
  return PRIORITIES.reduce((sum, priority) => sum + allocation[priority], 0);
}

function consequenceFor(priority: Priority, outcome: PathOutcome) {
  if (priority === "debt") {
    return `${formatMonths(outcome.payoffMonths)} to modeled payoff · ${currency.format(outcome.totalInterest)} modeled interest`;
  }
  if (priority === "emergency") {
    return `${formatMonths(outcome.emergencyMonths)} to the reserve milestone · ${currency.format(outcome.emergencyAtHorizon)} after 12 months`;
  }
  return `${formatMonths(outcome.goalMonths)} to the goal · ${currency.format(outcome.goalAtHorizon)} after 12 months`;
}

function comparisonStatements(
  pathA: Allocation,
  pathB: Allocation,
  outcomeA: PathOutcome,
  outcomeB: PathOutcome,
) {
  const statements: string[] = [];

  for (const priority of PRIORITIES) {
    const difference = pathB[priority] - pathA[priority];
    if (difference <= 0) continue;

    const sources = PRIORITIES.filter(
      (candidate) => pathB[candidate] < pathA[candidate],
    ).map((candidate) => PRIORITY_CONTENT[candidate].shortLabel);
    const sourceText = sources.join(" and ");

    if (priority === "debt") {
      statements.push(
        `If Path B puts ${currency.format(difference)} more per month toward debt, modeled payoff is ${outcomeA.payoffMonths - outcomeB.payoffMonths} months sooner and modeled interest is ${currency.format(outcomeA.totalInterest - outcomeB.totalInterest)} lower; ${sourceText} receives less each month.`,
      );
    } else if (priority === "emergency") {
      statements.push(
        `If Path B puts ${currency.format(difference)} more per month toward the reserve, its milestone is ${outcomeA.emergencyMonths - outcomeB.emergencyMonths} months sooner and the 12-month reserve is ${currency.format(outcomeB.emergencyAtHorizon - outcomeA.emergencyAtHorizon)} higher; ${sourceText} receives less each month.`,
      );
    } else {
      statements.push(
        `If Path B puts ${currency.format(difference)} more per month toward the goal, its milestone is ${outcomeA.goalMonths - outcomeB.goalMonths} months sooner; ${sourceText} receives less each month.`,
      );
    }
  }

  return statements;
}

function ComparisonValue({
  a,
  b,
  formatter = String,
}: {
  a: number;
  b: number;
  formatter?: (value: number) => string;
}) {
  return (
    <>
      <div className="comparison-value" data-path="Path A" role="cell">
        {formatter(a)}
      </div>
      <div className="comparison-value" data-path="Path B" role="cell">
        {formatter(b)}
      </div>
    </>
  );
}

export function ScenarioPaths() {
  const modelDialog = useRef<HTMLDialogElement>(null);
  const resetDialog = useRef<HTMLDialogElement>(null);
  const journeyHeading = useRef<HTMLHeadingElement>(null);
  const notePreviewHeading = useRef<HTMLHeadingElement>(null);
  const hasMounted = useRef(false);
  const [stage, setStage] = useState<Stage>("shape-a");
  const [allocation, setAllocation] = useState<Allocation>({
    ...SEED_ALLOCATION,
  });
  const [pathA, setPathA] = useState<Allocation | null>(null);
  const [pathB, setPathB] = useState<Allocation | null>(null);
  const [editTarget, setEditTarget] = useState<EditTarget>(null);
  const [history, setHistory] = useState<Allocation[]>([]);
  const [pending, setPending] = useState<PendingChange | null>(null);
  const [announcement, setAnnouncement] = useState(
    "Starting allocation loaded.",
  );
  const [selectedObservations, setSelectedObservations] = useState<string[]>(
    [],
  );
  const [question, setQuestion] = useState("");
  const [noteComplete, setNoteComplete] = useState(false);

  const outcome = calculatePath(allocation);
  const outcomeA = pathA ? calculatePath(pathA) : null;
  const outcomeB = pathB ? calculatePath(pathB) : null;
  const statements = useMemo(() => {
    if (!pathA || !pathB || !outcomeA || !outcomeB) return [];
    return comparisonStatements(pathA, pathB, outcomeA, outcomeB);
  }, [pathA, pathB, outcomeA, outcomeB]);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    journeyHeading.current?.focus();
  }, [stage]);

  const activeStep =
    stage === "shape-a"
      ? 1
      : stage === "shape-b" || stage === "edit"
        ? 2
        : stage === "compare"
          ? 3
          : 4;
  const editMatchesOther =
    stage === "edit" &&
    ((editTarget === "a" && pathB && equalAllocations(allocation, pathB)) ||
      (editTarget === "b" && pathA && equalAllocations(allocation, pathA)));

  function resetDrafts(next: Allocation) {
    setPending(null);
    setAllocation(next);
  }

  function beginChange(priority: Priority, draft: string) {
    if (draft.trim() && Number(draft) === allocation[priority]) {
      setPending(null);
      return;
    }
    setPending({ priority, draft });
  }

  function pendingError() {
    if (!pending) return null;
    const value = Number(pending.draft);
    const { min, max } = SCENARIO.bookends[pending.priority];

    if (!pending.draft.trim() || !Number.isInteger(value)) {
      return "Enter a whole-dollar monthly amount.";
    }
    if (value < min || value > max) {
      return `${PRIORITY_CONTENT[pending.priority].label} must stay between ${currency.format(min)} and ${currency.format(max)} in this fictional scenario.`;
    }
    if (value === allocation[pending.priority]) {
      return null;
    }
    return null;
  }

  function balanceOptions(): BalanceOption[] {
    if (!pending || pendingError()) return [];
    const activePending = pending;
    const value = Number(activePending.draft);
    const delta = value - allocation[activePending.priority];
    if (delta === 0) return [];

    const otherPriorities = PRIORITIES.filter(
      (priority) => priority !== activePending.priority,
    );
    const singleOptions = otherPriorities
      .map((other) => {
        const next =
          delta > 0
            ? applyTransfer(allocation, other, activePending.priority, delta)
            : applyTransfer(allocation, activePending.priority, other, -delta);
        return {
          key: other,
          label: `${delta > 0 ? "Take from" : "Send to"} ${PRIORITY_CONTENT[other].label}`,
          next,
          delta,
          description: PRIORITY_CONTENT[other].label,
        };
      })
      .filter(
        (
          option,
        ): option is {
          key: Priority;
          label: string;
          next: Allocation;
          delta: number;
          description: string;
        } => option.next !== null,
      );

    if (singleOptions.length > 0) return singleOptions;

    let remaining = Math.abs(delta);
    let combined = { ...allocation };
    const parts: string[] = [];

    for (const other of otherPriorities) {
      const { min, max } = SCENARIO.bookends[other];
      const capacity =
        delta > 0 ? combined[other] - min : max - combined[other];
      const amount = Math.min(capacity, remaining);
      if (amount <= 0) continue;

      const next =
        delta > 0
          ? applyTransfer(combined, other, activePending.priority, amount)
          : applyTransfer(combined, activePending.priority, other, amount);
      if (!next) continue;
      combined = next;
      remaining -= amount;
      parts.push(
        `${currency.format(amount)} ${delta > 0 ? "from" : "to"} ${PRIORITY_CONTENT[other].label}`,
      );
    }

    if (remaining > 0) return [];

    return [
      {
        key: "combined",
        label: `Balance across both: ${parts.join("; ")}`,
        next: combined,
        delta,
        description: parts.join(" and "),
      },
    ];
  }

  function commitBalancedChange(
    next: Allocation,
    balanceDescription: string,
    delta: number,
  ) {
    const target = pending?.priority;
    if (!target) return;
    setHistory((current) => [...current, allocation]);
    resetDrafts(next);
    const direction = delta > 0 ? "to" : "from";
    setAnnouncement(
      `${currency.format(Math.abs(delta))} moved ${direction} ${PRIORITY_CONTENT[target].label} and balanced with ${balanceDescription}. Modeled consequences updated.`,
    );
  }

  function undo() {
    const previous = history.at(-1);
    if (!previous) return;
    resetDrafts(previous);
    setHistory((current) => current.slice(0, -1));
    setAnnouncement("The last allocation change was undone.");
  }

  function keepFirstPath() {
    setPathA({ ...allocation });
    setPathB(null);
    setHistory([]);
    setStage("shape-b");
    setAnnouncement("Path A saved. Create a different allocation for Path B.");
  }

  function comparePaths() {
    if (!pathA || equalAllocations(pathA, allocation)) return;
    setPathB({ ...allocation });
    setStage("compare");
    setAnnouncement("Two paths are now compared on the same assumptions.");
  }

  function revisePath(target: "a" | "b") {
    const selected = target === "a" ? pathA : pathB;
    if (!selected) return;
    setEditTarget(target);
    setAllocation({ ...selected });
    setHistory([]);
    setPending(null);
    setStage("edit");
  }

  function saveRevision() {
    if (editTarget === "a") setPathA({ ...allocation });
    if (editTarget === "b") setPathB({ ...allocation });
    setEditTarget(null);
    setStage("compare");
    setAnnouncement("The revised path is reflected in the comparison.");
  }

  function resetExperience() {
    setStage("shape-a");
    setAllocation({ ...SEED_ALLOCATION });
    setPathA(null);
    setPathB(null);
    setEditTarget(null);
    setHistory([]);
    setPending(null);
    setSelectedObservations([]);
    setQuestion("");
    setNoteComplete(false);
    setAnnouncement("The fictional scenario was reset.");
    resetDialog.current?.close();
  }

  function toggleObservation(statement: string) {
    setNoteComplete(false);
    setSelectedObservations((current) =>
      current.includes(statement)
        ? current.filter((item) => item !== statement)
        : [...current, statement],
    );
  }

  function completeNote() {
    setNoteComplete(true);
    setAnnouncement(
      "Conversation note ready. It remains a fictional comparison, not a recommendation.",
    );
    requestAnimationFrame(() => notePreviewHeading.current?.focus());
  }

  return (
    <div className="prototype-shell">
      <header className="app-header">
        <a className="product-name" href="#main-workspace">
          <span className="product-mark" aria-hidden="true">
            SP
          </span>
          <span>Scenario Paths</span>
        </a>
        <div className="header-actions">
          <span className="fictional-badge">Fictional household</span>
          <button
            className="text-button"
            type="button"
            onClick={() => modelDialog.current?.showModal()}
          >
            How the model works
          </button>
        </div>
      </header>

      <nav className="progress-nav" aria-label="Scenario progress">
        {["Shape a path", "Create another", "Compare", "Prepare"].map(
          (label, index) => {
            const step = index + 1;
            return (
              <div
                className={
                  step === activeStep ? "progress-step active" : "progress-step"
                }
                aria-current={step === activeStep ? "step" : undefined}
                key={label}
              >
                <span>{step}</span>
                {label}
              </div>
            );
          },
        )}
      </nav>

      <main className="workspace" id="main-workspace">
        {(stage === "shape-a" || stage === "shape-b" || stage === "edit") &&
          outcome && (
            <>
              <section className="workspace-intro">
                <div>
                  <p className="eyebrow">
                    {stage === "shape-a"
                      ? "A fictional household"
                      : stage === "shape-b"
                        ? "Create Path B"
                        : `Revise Path ${editTarget?.toUpperCase()}`}
                  </p>
                  <h1 ref={journeyHeading} tabIndex={-1}>
                    {stage === "shape-a"
                      ? "One monthly total. Three priorities."
                      : stage === "shape-b"
                        ? "What changes under a different emphasis?"
                        : "Adjust the path without changing the total."}
                  </h1>
                  <p>
                    {stage === "shape-a"
                      ? "This household has $1,250 each month after ordinary living expenses. Explore how the same money changes debt, reserve, and goal timing."
                      : "Move the same $1,250 into a meaningfully different path. Required obligations and the household’s fictional commitments stay in place."}
                  </p>
                </div>
                <div
                  className="capacity-readout"
                  aria-label="Monthly plan capacity"
                >
                  <span>Monthly plan</span>
                  <strong>{currency.format(SCENARIO.total)}</strong>
                  <small>
                    {currency.format(allocationTotal(allocation))} allocated
                  </small>
                </div>
              </section>

              <section
                className="scenario-context"
                aria-label="Household snapshot"
              >
                <div>
                  <span>Emergency reserve</span>
                  <strong>{currency.format(SCENARIO.emergencyCurrent)}</strong>
                  <small>
                    {currency.format(SCENARIO.emergencyTarget)} milestone
                  </small>
                </div>
                <div>
                  <span>Credit-card balance</span>
                  <strong>{currency.format(SCENARIO.debtBalance)}</strong>
                  <small>16.9% fixed illustrative APR</small>
                </div>
                <div>
                  <span>Near-term goal</span>
                  <strong>{currency.format(SCENARIO.goalTarget)}</strong>
                  <small>
                    {currency.format(SCENARIO.goalCurrent)} already set aside
                  </small>
                </div>
              </section>

              <section
                className="allocation-section"
                aria-labelledby="allocation-heading"
              >
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Monthly allocation</p>
                    <h2 id="allocation-heading">Shape this path</h2>
                  </div>
                  <Button
                    variant="ghost"
                    type="button"
                    onClick={undo}
                    disabled={history.length === 0}
                  >
                    Undo last change
                  </Button>
                </div>

                <div className="allocation-grid">
                  {PRIORITIES.map((priority) => {
                    const content = PRIORITY_CONTENT[priority];
                    const bookend = SCENARIO.bookends[priority];
                    const isPending = pending?.priority === priority;
                    const inputValue = isPending
                      ? (pending?.draft ?? "")
                      : String(allocation[priority]);
                    const error = isPending ? pendingError() : null;

                    return (
                      <article
                        className={`allocation-card ${priority}`}
                        key={priority}
                      >
                        <div className="allocation-card-heading">
                          <div>
                            <h3>{content.label}</h3>
                            <p>{content.description}</p>
                          </div>
                          {priority === "debt" && (
                            <span className="required-label">
                              Required floor
                            </span>
                          )}
                        </div>

                        <label className="amount-input">
                          <span>Monthly amount</span>
                          <span className="input-frame">
                            <span aria-hidden="true">$</span>
                            <input
                              aria-describedby={`${priority}-range${error ? ` ${priority}-error` : ""}`}
                              aria-invalid={error ? "true" : undefined}
                              inputMode="numeric"
                              min={bookend.min}
                              max={bookend.max}
                              step="50"
                              type="number"
                              value={inputValue}
                              onChange={(event) =>
                                beginChange(priority, event.target.value)
                              }
                              onKeyDown={(event) => {
                                if (event.key === "Escape") setPending(null);
                              }}
                            />
                          </span>
                        </label>

                        <div
                          className="quick-adjust"
                          aria-label={`Adjust ${content.label}`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              beginChange(
                                priority,
                                String(allocation[priority] - 50),
                              )
                            }
                            disabled={allocation[priority] <= bookend.min}
                          >
                            − $50
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              beginChange(
                                priority,
                                String(allocation[priority] + 50),
                              )
                            }
                            disabled={allocation[priority] >= bookend.max}
                          >
                            + $50
                          </button>
                        </div>

                        <p className="range-copy" id={`${priority}-range`}>
                          Scenario range {currency.format(bookend.min)}–
                          {currency.format(bookend.max)}
                        </p>
                        {error && (
                          <p
                            className="input-error"
                            id={`${priority}-error`}
                            aria-live="polite"
                          >
                            {error}
                          </p>
                        )}

                        <div className="modeled-result">
                          <span>Modeled consequence</span>
                          <strong>{consequenceFor(priority, outcome)}</strong>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {pending && !pendingError() && balanceOptions().length > 0 && (
                  <aside className="balance-panel" aria-live="polite">
                    <div>
                      <p className="eyebrow">Keep the monthly total fixed</p>
                      <h3>Where should the difference move?</h3>
                      <p>
                        The software will not choose another priority for this
                        household.
                      </p>
                    </div>
                    <div className="balance-options">
                      {balanceOptions().map(
                        ({ key, label, next, delta, description }) => (
                          <Button
                            variant="secondary"
                            type="button"
                            key={key}
                            onClick={() =>
                              commitBalancedChange(next, description, delta)
                            }
                          >
                            {label}
                          </Button>
                        ),
                      )}
                      <Button
                        variant="ghost"
                        type="button"
                        onClick={() => setPending(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </aside>
                )}

                {pending &&
                  !pendingError() &&
                  balanceOptions().length === 0 &&
                  Number(pending.draft) !== allocation[pending.priority] && (
                    <p className="boundary-message" role="status">
                      That change cannot be balanced without crossing another
                      priority’s disclosed bookend. Try a smaller amount.
                    </p>
                  )}
              </section>

              <div className="workspace-actions">
                <button
                  className="text-button"
                  type="button"
                  onClick={() => resetDialog.current?.showModal()}
                >
                  Reset scenario
                </button>
                {stage === "shape-a" && (
                  <Button
                    size="lg"
                    type="button"
                    onClick={keepFirstPath}
                    disabled={Boolean(pending)}
                  >
                    Keep as Path A
                  </Button>
                )}
                {stage === "shape-b" && (
                  <Button
                    size="lg"
                    type="button"
                    onClick={comparePaths}
                    disabled={
                      Boolean(pending) ||
                      !pathA ||
                      equalAllocations(pathA, allocation)
                    }
                  >
                    Compare Path A and Path B
                  </Button>
                )}
                {stage === "edit" && (
                  <div className="button-row">
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() => setStage("compare")}
                    >
                      Cancel revision
                    </Button>
                    <Button
                      size="lg"
                      type="button"
                      onClick={saveRevision}
                      disabled={Boolean(pending) || Boolean(editMatchesOther)}
                    >
                      Apply revision
                    </Button>
                  </div>
                )}
              </div>
              {editMatchesOther && (
                <p className="boundary-message" role="status">
                  The two paths need different allocations before this revision
                  can be compared.
                </p>
              )}
            </>
          )}

        {stage === "compare" && pathA && pathB && outcomeA && outcomeB && (
          <section
            className="comparison-section"
            aria-labelledby="comparison-heading"
          >
            <div className="comparison-intro">
              <div>
                <p className="eyebrow">Same money. Same assumptions.</p>
                <h1 id="comparison-heading" ref={journeyHeading} tabIndex={-1}>
                  Compare what changes.
                </h1>
                <p>
                  Read each row across. The visuals show relative size; the text
                  gives the actual modeled difference.
                </p>
              </div>
              <button
                className="text-button"
                type="button"
                onClick={() => modelDialog.current?.showModal()}
              >
                Review shared assumptions
              </button>
            </div>

            <div className="path-heading-grid" aria-hidden="true">
              <div />
              <div>
                <span>Path A</span>
                <strong>{pathName(pathA)}</strong>
              </div>
              <div>
                <span>Path B</span>
                <strong>{pathName(pathB)}</strong>
              </div>
            </div>

            <div
              className="comparison-table"
              role="table"
              aria-label="Path comparison"
            >
              <div className="sr-only" role="row">
                <div role="columnheader">Measure</div>
                <div role="columnheader">Path A</div>
                <div role="columnheader">Path B</div>
              </div>
              {PRIORITIES.map((priority) => (
                <div className="comparison-row" role="row" key={priority}>
                  <div className="comparison-label" role="rowheader">
                    <strong>{PRIORITY_CONTENT[priority].label}</strong>
                    <span>Monthly allocation</span>
                  </div>
                  {[pathA, pathB].map((path, index) => (
                    <div
                      className="path-cell"
                      data-path={index === 0 ? "Path A" : "Path B"}
                      role="cell"
                      key={index}
                    >
                      <strong>{currency.format(path[priority])}</strong>
                      <div className="comparison-bar" aria-hidden="true">
                        <span
                          style={{ width: `${(path[priority] / 850) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <div className="comparison-row metric" role="row">
                <div className="comparison-label" role="rowheader">
                  <strong>Debt payoff</strong>
                  <span>Modeled timing</span>
                </div>
                <ComparisonValue
                  a={outcomeA.payoffMonths}
                  b={outcomeB.payoffMonths}
                  formatter={formatMonths}
                />
              </div>
              <div className="comparison-row metric" role="row">
                <div className="comparison-label" role="rowheader">
                  <strong>Debt interest</strong>
                  <span>Modeled total</span>
                </div>
                <ComparisonValue
                  a={outcomeA.totalInterest}
                  b={outcomeB.totalInterest}
                  formatter={currency.format}
                />
              </div>
              <div className="comparison-row metric" role="row">
                <div className="comparison-label" role="rowheader">
                  <strong>Reserve milestone</strong>
                  <span>Modeled timing</span>
                </div>
                <ComparisonValue
                  a={outcomeA.emergencyMonths}
                  b={outcomeB.emergencyMonths}
                  formatter={formatMonths}
                />
              </div>
              <div className="comparison-row metric" role="row">
                <div className="comparison-label" role="rowheader">
                  <strong>Reserve after 12 months</strong>
                  <span>Modeled balance</span>
                </div>
                <ComparisonValue
                  a={outcomeA.emergencyAtHorizon}
                  b={outcomeB.emergencyAtHorizon}
                  formatter={currency.format}
                />
              </div>
              <div className="comparison-row metric" role="row">
                <div className="comparison-label" role="rowheader">
                  <strong>Goal milestone</strong>
                  <span>Modeled timing</span>
                </div>
                <ComparisonValue
                  a={outcomeA.goalMonths}
                  b={outcomeB.goalMonths}
                  formatter={formatMonths}
                />
              </div>
            </div>

            <div className="tradeoff-readout">
              <p className="eyebrow">If this, then that</p>
              <h2>What Path B changes from Path A</h2>
              <ul>
                {statements.map((statement) => (
                  <li key={statement}>{statement}</li>
                ))}
              </ul>
              <p className="non-advice-copy">
                Neither path is ranked or recommended. These modeled differences
                help you decide which questions and tensions matter.
              </p>
            </div>

            <div className="workspace-actions compare-actions">
              <div className="button-row">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => revisePath("a")}
                >
                  Revise Path A
                </Button>
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => revisePath("b")}
                >
                  Revise Path B
                </Button>
              </div>
              <Button size="lg" type="button" onClick={() => setStage("note")}>
                Prepare a conversation
              </Button>
            </div>
          </section>
        )}

        {stage === "note" && pathA && pathB && outcomeA && outcomeB && (
          <section className="note-section" aria-labelledby="note-heading">
            <div className="note-intro">
              <p className="eyebrow">Conversation note</p>
              <h1 id="note-heading" ref={journeyHeading} tabIndex={-1}>
                Carry the useful questions forward.
              </h1>
              <p>
                Select what stood out and add a question. This is a discussion
                aid, not a recommended plan.
              </p>
            </div>

            <div className="note-layout">
              <div className="observation-picker">
                <h2>Tradeoffs noticed</h2>
                {statements.map((statement) => (
                  <label className="observation-option" key={statement}>
                    <input
                      type="checkbox"
                      checked={selectedObservations.includes(statement)}
                      onChange={() => toggleObservation(statement)}
                    />
                    <span>{statement}</span>
                  </label>
                ))}

                <label className="question-field">
                  <span>Question for a household member or professional</span>
                  <textarea
                    value={question}
                    onChange={(event) => {
                      setQuestion(event.target.value);
                      setNoteComplete(false);
                    }}
                    placeholder="For example: Which assumption should we verify before comparing these paths?"
                    rows={5}
                  />
                </label>
              </div>

              <aside
                className="conversation-preview"
                aria-label="Conversation note preview"
              >
                <p className="eyebrow">Prepared summary</p>
                <h2 ref={notePreviewHeading} tabIndex={-1}>
                  {noteComplete ? "Conversation note ready" : "What to discuss"}
                </h2>

                <h3>Household tension</h3>
                <p>
                  The same {currency.format(SCENARIO.total)} monthly plan
                  affects debt, emergency reserves, and a near-term goal
                  differently.
                </p>

                <h3>Tradeoffs noticed</h3>
                {selectedObservations.length > 0 ? (
                  <ul>
                    {selectedObservations.map((statement) => (
                      <li key={statement}>{statement}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="preview-empty">
                    Select an observation to include it here.
                  </p>
                )}

                <h3>Assumption worth checking</h3>
                <p>
                  The balances, fixed APR, monthly capacity, and allocation
                  bookends are illustrative and remain unchanged across both
                  paths.
                </p>

                <h3>Question to carry forward</h3>
                <p className={question ? undefined : "preview-empty"}>
                  {question || "Add a question to complete this note."}
                </p>

                <div className="summary-boundary">
                  This summary describes a fictional comparison. It does not
                  determine suitability or provide financial advice.
                </div>
              </aside>
            </div>

            <div className="workspace-actions">
              <Button
                variant="ghost"
                type="button"
                onClick={() => setStage("compare")}
              >
                Back to comparison
              </Button>
              <Button
                type="button"
                onClick={completeNote}
                disabled={selectedObservations.length === 0 || !question.trim()}
              >
                Review completed note
              </Button>
              <button
                className="text-button"
                type="button"
                onClick={() => resetDialog.current?.showModal()}
              >
                Start over
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Fictional data · Educational prototype · Modeled outcomes are not
          forecasts or personalized advice
        </p>
      </footer>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <dialog className="model-dialog" ref={modelDialog}>
        <form method="dialog">
          <div className="dialog-heading">
            <div>
              <p className="eyebrow">Shared across every path</p>
              <h2>How the fictional model works</h2>
            </div>
            <button
              className="dialog-close"
              aria-label="Close model details"
              value="close"
            >
              ×
            </button>
          </div>
          <div className="assumption-list">
            <div>
              <strong>Same monthly total</strong>
              <p>
                Every path allocates exactly {currency.format(SCENARIO.total)}.
              </p>
            </div>
            <div>
              <strong>Disclosed bookends</strong>
              <p>
                Debt stays between $350–$850, reserve between $100–$650, and
                goal between $100–$600. Only the debt floor is a required
                payment; the others are fictional household commitments.
              </p>
            </div>
            <div>
              <strong>Simple deterministic calculations</strong>
              <p>
                The model uses a fixed 16.9% debt APR, no savings or goal
                return, whole-month timing, and rounded dollars.
              </p>
            </div>
            <div>
              <strong>One 12-month comparison point</strong>
              <p>
                Both paths use the same starting values, definitions, and
                horizon. Real balances and rates may behave differently.
              </p>
            </div>
          </div>
          <Button type="submit" value="close">
            Return to the scenario
          </Button>
        </form>
      </dialog>

      <dialog className="reset-dialog" ref={resetDialog}>
        <div>
          <p className="eyebrow">Reset both paths</p>
          <h2>Return to the starting allocation?</h2>
          <p>
            This clears Path A, Path B, and the conversation note. The fictional
            household values stay the same.
          </p>
          <div className="dialog-actions">
            <Button
              variant="ghost"
              type="button"
              onClick={() => resetDialog.current?.close()}
            >
              Keep exploring
            </Button>
            <Button type="button" onClick={resetExperience}>
              Reset scenario
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
