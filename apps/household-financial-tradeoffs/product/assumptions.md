# Assumptions

- **Status:** Draft
- **Owner:** Repository owner
- **Last updated:** 2026-07-17

These are synthetic beliefs created to exercise the Product Lab. None are customer evidence.

| ID    | Assumption                                                                                                                 | Type                   | Risk if wrong | Current support           | How we could learn                                                     |
| ----- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ------------- | ------------------------- | ---------------------------------------------------------------------- |
| A-001 | The working household segment experiences meaningful difficulty comparing savings, debt, and near-term goals.              | Customer problem       | Critical      | Synthetic premise only    | Interviews using recent real decisions and existing artifacts          |
| A-002 | Seeing consequences across several paths improves understanding more than receiving a general rule.                        | Desirability           | Critical      | Human-provided hypothesis | Scenario-based comprehension study                                     |
| A-003 | People can provide enough approximate information for a useful scenario without connecting accounts.                       | Usability and data     | High          | None                      | Task-based test with ranges and fictional examples                     |
| A-004 | Transparent assumptions and uncertainty create appropriate trust rather than making the experience feel evasive.           | Trust                  | Critical      | None                      | Observe comprehension, trust calibration, and disclosure use           |
| A-005 | A non-prescriptive experience can remain useful while avoiding an objectively “best” recommendation.                       | Value and policy       | High          | None                      | Compare reactions to neutral tradeoffs and prescriptive ranking        |
| A-006 | Participants can distinguish modeled scenarios from forecasts and personalized financial advice.                           | Comprehension and harm | Critical      | None                      | Ask participants to explain what the artifact can and cannot tell them |
| A-007 | A calm, nonjudgmental framing reduces shame or defensiveness around imperfect financial choices.                           | Experience             | High          | None                      | Observe language response and willingness to explore alternatives      |
| A-008 | One near-term goal is enough to create a realistic first tradeoff without oversimplifying the situation beyond usefulness. | Scope                  | Medium        | None                      | Test whether participants need additional goals to reason credibly     |

## Highest-risk assumptions

1. **A-001:** The problem may not be important enough to justify a dedicated experience.
2. **A-002:** Scenario exploration may add complexity without improving understanding.
3. **A-004:** Disclosures may fail to produce calibrated trust.
4. **A-006:** A credible prototype may be mistaken for advice or prediction.

## JTBD trace

| Job or critical task | Assumptions shaping it            |
| -------------------- | --------------------------------- |
| J-001                | A-001, A-002, A-004 through A-007 |
| CT-001               | A-001, A-008                      |
| CT-002               | A-007, A-008                      |
| CT-003               | A-004, A-006                      |
| CT-004               | A-002, A-005, A-006               |
| CT-005               | A-004 through A-006               |
| CT-006               | A-005, A-007                      |
| CT-007               | A-005                             |

This mapping records which unproven beliefs shape the proposed job model; it does not strengthen their support.

## Assumptions deliberately deferred

- willingness to pay;
- financial-institution or advisor distribution;
- account connection and automated categorization;
- production compliance and governance;
- long-term behavior change or financial outcome improvement.
