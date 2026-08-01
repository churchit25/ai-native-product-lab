# Product process

This directory contains project-specific truth for a synthetic Product Lab architecture evaluation. The scenario is accepted for solution exploration, but it is not supported by customer evidence and must not be represented as market validation.

## Initiation inputs

| Input                         | Status   | Source                          | Notes or gap                                                                                       |
| ----------------------------- | -------- | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| Customer or intended audience | Provided | `brief.md`                      | Households balancing emergency savings, debt, and competing near-term goals                        |
| Problem or unmet need         | Provided | `brief.md`                      | Generic advice obscures consequences; personalized advice introduces trust and regulatory concerns |
| Initial hypothesis            | Provided | `brief.md` and `assumptions.md` | Clearly disclosed scenarios may improve tradeoff understanding and conversation readiness          |

## Evaluation mode

- **Purpose:** Evaluate the Product Lab framework and output quality
- **Opportunity posture:** Accepted synthetic scenario
- **Evidence posture:** No customer or market evidence; synthetic context is labeled separately
- **Permitted claim:** The opportunity is sufficiently bounded to exercise solution exploration
- **Prohibited claim:** The opportunity, customer need, or product value has been validated

## Current stage

- **Stage:** Prototype review
- **Owner:** Repository owner
- **Last updated:** 2026-07-17
- **Next human decisions:** Review D-006 JTBD framing, then resolve D-005 prototype readiness

## Package contents

| Artifact                         | Purpose                                                               | Status                       | Human owner      |
| -------------------------------- | --------------------------------------------------------------------- | ---------------------------- | ---------------- |
| `brief.md`                       | Customer, problem, proposed JTBD, critical tasks, outcomes, and scope | Needs revision pending D-006 | Repository owner |
| `assumptions.md`                 | Unproven beliefs and learning risks                                   | Draft                        | Repository owner |
| `evidence/evidence-log.md`       | Source register, synthetic context, evidence gaps, and research needs | Draft                        | Repository owner |
| `evidence/sources/`              | Optional non-sensitive project-local source artifacts                 | Ready                        | Repository owner |
| `solution/solution-options.md`   | Materially different solution approaches                              | Accepted                     | Repository owner |
| `solution/requirements.md`       | Scenario Paths requirements, traceability, and exclusions             | Accepted                     | Repository owner |
| `design/experience-direction.md` | Product-specific journey, interaction model, and expression           | Accepted                     | Repository owner |
| `decisions/decision-log.md`      | Human-approved consequential direction                                | Accepted                     | Repository owner |
| `validation/validation-plan.md`  | Learning objective, participants, tasks, and signals                  | Accepted                     | Repository owner |
| `reviews/prototype-readiness.md` | Design critique, accessibility coverage, and review limits            | Ready                        | Repository owner |
| `validation/findings.md`         | Observations, interpretations, limitations, and learning              | Not started                  | Repository owner |
| `project.json`                   | Machine-readable launchpad and gate metadata                          | Accepted                     | Repository owner |

## Readiness checklist

### Ready for solution generation

- [x] The human owner supplied the customer, problem, and initial hypothesis.
- [x] Synthetic context and evidence are distinguishable.
- [x] Source artifacts are distinguishable from attributable signals and interpretations.
- [x] Important evidence gaps and risky assumptions are visible.
- [x] The desired outcome does not prescribe a feature.
- [x] The human owner accepted solution generation as the next useful step for lab evaluation.
- [ ] The human owner has reviewed the backfilled J-001 and CT-001 through CT-007 model in D-006.

### Ready for prototype implementation

- [x] Materially different solution directions were considered.
- [x] A human accepted Scenario Paths as the prototype direction in D-002.
- [x] Direction-specific requirements trace to the core problem, assumptions, outcome, and scope.
- [x] Backfilled job-task trace connects the selected direction to J-001 and CT-\* without rewriting historical decisions.
- [x] A human reviewed and accepted requirements and fidelity boundaries in D-003.
- [x] The product-specific journey and experience direction are defined.
- [x] Critical interaction states have been defined for the selected journey.
- [x] The validation plan has been defined against the selected direction.
- [x] A human reviewed and accepted the experience, fictional model contract, and validation target in D-004.

### Ready for validation

- [ ] The human owner has exercised the core journey end to end.
- [ ] Known limitations will not invalidate the planned research.
- [x] Critical interaction states are implemented for the planned tasks.
- [ ] Critical critique and accessibility findings are resolved or accepted.
- [ ] Participants, tasks, and evidence-capture methods are ready.

## Current readout

- **Available customer evidence:** None
- **Proposed customer job:** J-001 — synthetic framing pending D-006
- **Proposed critical tasks:** CT-001 through CT-007 — unvalidated
- **Synthetic context:** SC-001 through SC-003
- **Highest-risk assumptions:** A-001, A-002, A-004, A-006
- **Accepted decisions:** D-001, D-002, D-003, D-004
- **Unresolved decisions:** D-005 prototype readiness; D-006 JTBD framing acceptance
- **Prototype status:** Functional; ready for human review
- **Validation status:** Plan accepted; no research conducted
- **Next learning step:** Human review of D-006, followed by D-005 and the remaining manual research-readiness checks

Do not recruit participants until implementation, critique, accessibility review, and prototype-readiness review are complete.
