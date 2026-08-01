# Product process

This directory contains project-specific truth. This file is the canonical package index and readiness summary; link to source artifacts rather than duplicating their contents here. Use the repository-wide process in `docs/product-lifecycle.md` and update project artifacts only with real context.

## Initiation inputs

No solution generation or consequential implementation should begin until the human owner provides these inputs and participates in discovery.

| Input                         | Status  | Source                         | Notes or gap                                 |
| ----------------------------- | ------- | ------------------------------ | -------------------------------------------- |
| Customer or intended audience | Missing | `brief.md`                     | Not provided — clarify with the human owner. |
| Problem or unmet need         | Missing | `brief.md`                     | Not provided — clarify with the human owner. |
| Initial hypothesis            | Missing | `brief.md` or `assumptions.md` | Not provided — clarify with the human owner. |

## Current stage

- **Stage:** Opportunity framing
- **Owner:** [Human owner]
- **Last updated:** 2026-07-17
- **Next human decision:** [Decision or none]

## Package contents

| Artifact                         | Purpose                                                      | Status      | Human owner |
| -------------------------------- | ------------------------------------------------------------ | ----------- | ----------- |
| `brief.md`                       | Customer, problem, JTBD, critical tasks, outcomes, and scope | Draft       | [Owner]     |
| `assumptions.md`                 | Unproven beliefs and learning risks                          | Draft       | [Owner]     |
| `evidence/evidence-log.md`       | Source register, attributable signals, provenance, and gaps  | Draft       | [Owner]     |
| `evidence/sources/`              | Optional project-local, non-sensitive source artifacts       | Draft       | [Owner]     |
| `solution/solution-options.md`   | Materially different solution approaches                     | Not started | [Owner]     |
| `solution/requirements.md`       | Traceable prototype requirements and exclusions              | Not started | [Owner]     |
| `design/experience-direction.md` | Product-specific journey, interaction model, and expression  | Not started | [Owner]     |
| `decisions/decision-log.md`      | Human-approved consequential direction                       | Draft       | [Owner]     |
| `validation/validation-plan.md`  | Learning objective, participants, tasks, and signals         | Not started | [Owner]     |
| `validation/findings.md`         | Observations, interpretations, limitations, and learning     | Not started | [Owner]     |
| `project.json`                   | Machine-readable launchpad and gate metadata                 | Accepted    | [Owner]     |

Use only: `Not started`, `Draft`, `Ready for decision`, `Accepted`, `Needs revision`, or `Superseded`.

## Readiness checklist

### Ready for solution generation

- [ ] The human owner supplied the customer, problem, and initial hypothesis.
- [ ] Evidence and assumptions are distinguishable.
- [ ] Source artifacts are distinguishable from signals and interpretations.
- [ ] Important evidence gaps and risky assumptions are visible.
- [ ] The proposed customer job and solution-independent critical tasks are explicit.
- [ ] The desired outcome does not prescribe a feature.
- [ ] A human accepted the job, critical-task model, and outcome as the basis for solution exploration.

### Ready for prototype implementation

- [ ] Materially different solution directions were considered.
- [ ] Requirements trace to the problem, job, critical tasks, evidence or assumptions, and outcomes.
- [ ] Prototype exclusions and fidelity decisions are explicit.
- [ ] A human accepted the prototype direction in the decision log.
- [ ] A human reviewed and accepted the direction-specific requirements in the decision log.
- [ ] The product-specific journey and experience direction are clear.
- [ ] The validation question and observable signals are defined.

### Ready for validation

- [ ] The core journey functions end to end.
- [ ] Known limitations will not invalidate the research.
- [ ] Critical interaction states are covered for the planned tasks.
- [ ] Critical critique and accessibility findings are resolved or accepted.
- [ ] Participants, tasks, and evidence-capture methods are ready.

## Current readout

- **Available evidence:** [Evidence IDs or none]
- **Highest-risk assumptions:** [Assumption IDs or none]
- **Unresolved decisions:** [Decision IDs or none]
- **Prototype status:** Not started
- **Validation status:** Not started
- **Next learning step:** Clarify the missing initiation inputs with the human owner before solution generation.

## Stage sequence

1. Frame the problem, customer job, critical tasks, outcomes, evidence, and assumptions in `brief.md`, `assumptions.md`, and `evidence/`.
2. Generate alternatives and requirements in `solution/`.
3. Record human acceptance of the job for exploration and the selected prototype direction in `decisions/decision-log.md`.
4. Review requirement traceability and record human acceptance before experience design.
5. Define the product-specific journey and expression in `design/experience-direction.md`.
6. Define what the prototype must test in `validation/validation-plan.md`.
7. Build the smallest coherent experience that can answer the validation question.
8. Record findings and decide whether to iterate, reframe, increase fidelity, pause, or stop.

Do not advance a stage by filling placeholders with invented evidence or decisions.
