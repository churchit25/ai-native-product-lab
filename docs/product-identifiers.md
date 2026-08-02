# Product identifier quick guide

Product Lab identifiers make product truth traceable across framing, decisions, solution work, design, and validation. The number identifies one item within its scope; the prefix identifies the item type.

For example, `J-001` is the first customer job recorded for a project. Other artifacts may reference it without duplicating or silently changing the job statement.

## Canonical identifiers

| Example   | Item type              | What it represents                                                                                                         | Canonical location                                         |
| --------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `PL-013`  | Product Lab decision   | A human-accepted operating, architecture, governance, or scope decision for the monorepo.                                  | `docs/decisions/decision-log.md`                           |
| `D-001`   | Project decision       | A consequential human product decision for one project, such as accepting an opportunity or selecting a direction.         | `apps/{project}/product/decisions/decision-log.md`         |
| `J-001`   | Customer job           | The solution-independent progress a customer is trying to make in a particular situation.                                  | `apps/{project}/product/brief.md`                          |
| `CT-001`  | Critical job task      | A solution-independent task the customer must accomplish to complete a job.                                                | `apps/{project}/product/brief.md`                          |
| `O-001`   | Customer-job outcome   | The solution-independent customer progress that should become meaningfully better.                                         | `apps/{project}/product/brief.md`                          |
| `PO-001`  | Prototype outcome      | What a selected prototype mechanism must make possible or believable.                                                      | `apps/{project}/product/brief.md` and trace tables         |
| `LO-001`  | Learning outcome       | The evidence needed to inform the next human decision.                                                                     | `apps/{project}/product/brief.md` and validation artifacts |
| `A-001`   | Assumption             | An unproven belief about desirability, behavior, value, usability, feasibility, safety, or adoption.                       | `apps/{project}/product/assumptions.md`                    |
| `S-001`   | Source                 | A source artifact or governed external location. A source is not automatically evidence.                                   | `apps/{project}/product/evidence/evidence-log.md`          |
| `E-001`   | Evidence signal        | A specific attributable observation, report, behavior, analytic result, or secondary-research finding drawn from a source. | `apps/{project}/product/evidence/evidence-log.md`          |
| `EG-001`  | Evidence gap           | An important unanswered question or unsupported claim.                                                                     | `apps/{project}/product/evidence/evidence-log.md`          |
| `R-001`   | Prototype requirement  | What an accepted prototype direction must enable or communicate; it does not imply production readiness.                   | `apps/{project}/product/solution/requirements.md`          |
| `OBS-001` | Validation observation | What was directly observed or reported during research.                                                                    | `apps/{project}/product/validation/findings.md`            |
| `I-001`   | Interpretation         | A possible meaning derived from one or more observations, with limits kept visible.                                        | `apps/{project}/product/validation/findings.md`            |

Projects may define additional prefixes for bounded project-specific concepts. Define them where they first appear and do not reuse a canonical prefix with a different meaning.

## How the identifiers connect

```text
S-001 source
  -> E-001 attributable signal
  -> J-001 customer job
  -> CT-001 critical job task
  -> O-001 customer-job outcome
  -> D-001 human acceptance for exploration
  -> D-002 selected prototype direction
  -> PO-001 prototype outcome
  -> R-001 prototype requirement
  -> D-003 requirements approval
  -> OBS-001 validation observation
  -> I-001 interpretation
  -> LO-001 learning outcome and later human decision
```

Assumptions (`A-*`) and evidence gaps (`EG-*`) may attach anywhere evidence is incomplete. Keep them visible until evidence or a human decision changes their status.

## Scope and numbering rules

- `PL-*` numbers are repository-wide. All other canonical prefixes are project-local.
- Use the next unused number for that prefix in the same scope; do not renumber historical items merely to close gaps.
- Preserve an identifier when its item changes status. Record supersession rather than reusing the number.
- A reference does not imply acceptance. Check the item's status and human decision record.
- Sources, evidence signals, observations, interpretations, assumptions, outcomes, and decisions remain distinct even when they discuss the same subject.

## Public example: Household Financial Tradeoffs

The synthesized Household Financial Tradeoffs experiment demonstrates the contract without claiming real customer evidence.

| Reference | Example item                                                                                     | Location                                                               |
| --------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `J-001`   | Understand what advancing one household priority changes or delays elsewhere.                    | `apps/household-financial-tradeoffs/product/brief.md`                  |
| `CT-001`  | Recognize the situation and constraints.                                                         | `apps/household-financial-tradeoffs/product/brief.md`                  |
| `O-001`   | Understand interactions among priorities and prepare to deliberate while retaining judgment.     | `apps/household-financial-tradeoffs/product/brief.md`                  |
| `PO-001`  | Compare modeled paths, explain a tradeoff, inspect uncertainty, and formulate a useful question. | `apps/household-financial-tradeoffs/product/brief.md`                  |
| `LO-001`  | Gather evidence for the next human job-and-solution decision.                                    | `apps/household-financial-tradeoffs/product/brief.md`                  |
| `D-002`   | Select Scenario Paths as the prototype direction.                                                | `apps/household-financial-tradeoffs/product/decisions/decision-log.md` |
| `R-001`   | Represent three priorities as competing uses of limited fictional capacity.                      | `apps/household-financial-tradeoffs/product/solution/requirements.md`  |
| `OBS-001` | Placeholder for the first direct validation observation; no finding is claimed yet.              | `apps/household-financial-tradeoffs/product/validation/findings.md`    |
| `I-001`   | Placeholder for an interpretation supported by observations; no interpretation is claimed yet.   | `apps/household-financial-tradeoffs/product/validation/findings.md`    |

Start with a project's `product/README.md` to find its current stage, next human decision, unresolved identifiers, and canonical artifacts.
