# Scenario Paths prototype requirements

- **Status:** Accepted
- **Owner:** Repository owner
- **Last updated:** 2026-07-17
- **Accepted solution decision:** Scenario Paths, D-002
- **Requirements decision:** D-003 accepted with annotated adjustments

These requirements define what the prototype must make possible or believable. D-003 authorizes experience definition, not prototype implementation; the experience and validation target remain subject to D-004.

## Problem and outcome anchors

- **CP-001 — Consequence clarity:** Generic guidance does not make the effects of competing household choices sufficiently concrete.
- **CP-002 — Trust and advice boundary:** Greater personalization may create uncertainty about authority, data use, prediction, and regulated financial advice.
- **O-001 — Intended customer outcome:** Understand how priorities affect one another, inspect assumptions and uncertainty, and prepare better questions for an informed conversation without receiving a personalized recommendation.
- **J-001 — Proposed customer job:** Understand what advancing one priority changes or delays elsewhere so the household can deliberate and prepare informed questions without surrendering judgment.

## Requirements

| ID    | Requirement                                                                                                                                                                                                                                                         | Problem or outcome trace | Context or assumption IDs        | Priority | Validation signal                                                                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | -------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-001 | Represent emergency savings, debt reduction, and one near-term goal as genuinely competing uses of limited capacity.                                                                                                                                                | CP-001                   | SC-001, A-001                    | Must     | Participant explains that increasing one allocation changes another outcome.                                                                       |
| R-002 | Make every material model assumption visible, understandable, and available where its consequence appears.                                                                                                                                                          | CP-002, O-001            | SC-002, A-004, A-006             | Must     | Participant identifies a material assumption and describes why it matters.                                                                         |
| R-003 | Let the participant compare at least two meaningfully different allocation paths rather than receive a generic rule.                                                                                                                                                | CP-001                   | SC-003, A-002                    | Must     | Participant describes a practical gain and cost for each path.                                                                                     |
| R-004 | Explain each material change as a balanced conditional tradeoff: if an allocation changes, state what modeled consequence changes and what is given up. Do not collapse the relationship into a ranked, universal, or personalized recommendation.                  | CP-001, CP-002, O-001    | A-005, A-006                     | Must     | Participant can explain an “if this, then that” relationship and its cost without attributing personalized advice to the product.                  |
| R-005 | Complete the core journey with fictional seed data only; do not request or invite the participant's personal financial values.                                                                                                                                      | CP-002                   | Scope constraint; A-003 deferred | Must     | Participant completes the journey without providing real financial data.                                                                           |
| R-006 | End with a lightweight summary of priorities, tensions, assumptions, and questions for a later conversation.                                                                                                                                                        | O-001                    | SC-003, A-005                    | Must     | Participant identifies at least one useful question without interpreting the summary as advice.                                                    |
| R-007 | Explain quantitative consequences in plain language and without relying on color, charts, or motion alone.                                                                                                                                                          | CP-001, CP-002           | A-006, A-007                     | Must     | The comparison remains understandable in text and with non-color indicators.                                                                       |
| R-008 | Use calm, nonjudgmental language that does not shame debt, limited savings, delayed goals, or imperfect choices.                                                                                                                                                    | CP-002, O-001            | A-007                            | Must     | Review and research surface no critical judgment or coercion barrier.                                                                              |
| R-009 | Begin with one clearly fictional household snapshot that establishes balances, minimum obligations, goal amounts, time context, and monthly allocation capacity.                                                                                                    | CP-001                   | SC-001, A-008                    | Must     | Participant can restate the household tension before manipulating a path.                                                                          |
| R-010 | Separate mandatory baseline obligations from flexible monthly capacity. Keep the flexible total fixed and enforce disclosed, scenario-specific floors and ceilings for every priority so no path can bypass required obligations or create implausible allocations. | CP-001, CP-002           | A-002, A-006                     | Must     | Controls prevent or correct values beyond a disclosed bookend, required debt payments remain intact, and every path uses the same available money. |
| R-011 | Recalculate a limited set of modeled consequences after a valid allocation changes: milestone timing, modeled debt cost, and available emergency buffer under fixed assumptions.                                                                                    | CP-001                   | A-002, A-006                     | Must     | Participant connects a changed allocation to the resulting modeled consequences.                                                                   |
| R-012 | Compare paths using the same time horizon, definitions, units, and assumptions, with differences explained alongside the values.                                                                                                                                    | CP-001, O-001            | A-002, A-006                     | Must     | Participant can compare paths without misreading a scale or hidden assumption.                                                                     |
| R-013 | Present synthetic-data, educational-use, uncertainty, and non-advice disclosures before exploration and contextually at consequential moments.                                                                                                                      | CP-002                   | A-004, A-005, A-006              | Must     | Participant accurately explains what the experience can and cannot tell them.                                                                      |
| R-014 | Allow changes to be reversed or reset while preserving orientation and clearly identifying the current path and comparison baseline.                                                                                                                                | CP-001, O-001            | A-002                            | Should   | Participant can recover from an unwanted change without restarting or losing track of the comparison.                                              |

## Traceability gate check

### Job and critical-task trace

| Critical job task                                    | Requirements enabling the task           | Coverage boundary                                                           |
| ---------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------- |
| CT-001 Recognize the situation and constraints       | R-001, R-005, R-009, R-010               | Uses one fictional household; does not validate real triggering situations  |
| CT-002 Identify priorities and criteria              | R-001, R-006, R-008                      | Supports reflection but not a complete criteria-setting workflow            |
| CT-003 Establish assumptions and unknowns            | R-002, R-007, R-012, R-013               | Exposes model assumptions; does not resolve real household unknowns         |
| CT-004 Compare credible alternatives                 | R-003, R-004, R-010 through R-012, R-014 | Compares modeled allocation paths only                                      |
| CT-005 Interpret without mistaking output for advice | R-002, R-004, R-005, R-007, R-013        | Advice-boundary comprehension remains a critical validation risk            |
| CT-006 Deliberate with others                        | R-006, R-008                             | Prepares a later conversation; no multi-person collaboration is implemented |
| CT-007 Formulate questions or a next step            | R-006                                    | Produces questions, not a recommendation or action plan                     |

This task model is a proposed architectural backfill pending D-006. The accepted requirements remain governed by CP-001, CP-002, O-001, D-002, and D-003 unless that human review reopens them.

| Review question                                   | Assessment before human decision                                                                                                                                                                                                                  |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Do the requirements address the original problem? | Yes. R-001, R-003, and R-009 through R-012 make competing consequences concrete; R-002, R-004, R-005, R-007, R-008, and R-013 protect the trust and advice boundary.                                                                              |
| Do they support the intended outcome?             | Yes. R-002, R-003, R-006, R-007, R-012, and R-014 support understanding, comparison, and conversation preparation.                                                                                                                                |
| Are unsupported claims labeled?                   | Yes. Every basis is synthetic context or an explicit assumption; no customer evidence is claimed.                                                                                                                                                 |
| Do any requirements exceed the accepted scope?    | No known deviation after review. R-004 communicates conditional tradeoffs without selecting a path. R-010 treats required obligations and scenario bookends as model constraints, not personal advice. Personal financial values remain excluded. |
| Is a coded front end justified?                   | Yes, provisionally. The central learning depends on manipulating allocations, seeing consistent consequences, comparing paths, and recovering from changes. Static screens cannot adequately represent that behavior.                             |
| What remains unresolved?                          | The fictional household values, deterministic calculation rules, final consequence set, disclosure language, detailed states, responsive behavior, and accessibility implementation require definition during experience design.                  |

## Prototype exclusions

- personalized recommendation, optimization score, or “best path”;
- real account, credit, transaction, investment, or identity data;
- participant-entered personal balances, income, debt, goals, or other financial values;
- claims about future returns, emergencies, behavior, or financial outcomes;
- advisor matching, product sales, lead generation, or institution integration;
- production compliance, authentication, persistence, analytics, or multi-household collaboration;
- comprehensive financial planning outside the three-priority scenario;
- the complete Conversation Canvas workflow.

## Deferred assumption

A-003—whether people can provide enough approximate personal information for a useful scenario—is intentionally not tested by this PoC. Testing it would require a later human decision to expand beyond fictional seed data and reassess trust, privacy, advice-boundary, and research risks.

## Accepted fidelity boundaries in D-003

- **Must function:** Fixed-capacity allocation, deterministic consequence updates, assumption inspection, consistent path comparison, reversal or reset, and the neutral conversation summary
- **May be simulated:** All household data, financial calculations, time progression, and uncertainty through disclosed deterministic local logic
- **May be static:** Supporting educational explanations and detailed disclosures not central to the task
- **Must not be misrepresented:** Synthetic context as evidence; modeled consequences as forecasts; outputs as recommendations; the prototype as compliant or personalized financial guidance

## Requirements gate decision

The human owner accepted D-003 with the R-004 and R-010 adjustments above. Experience design and state definition may proceed. Prototype implementation remains blocked until the experience direction and direction-specific validation target are reviewed in D-004.
