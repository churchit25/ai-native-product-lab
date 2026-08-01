# Household Financial Tradeoffs project context

This file localizes the Product Lab instructions for this project. Repository-level principles and decision authority are inherited from the root `AGENTS.md`.

## Read order

Before consequential product or implementation work, read:

1. `product/brief.md`
2. `product/evidence/evidence-log.md`
3. `product/assumptions.md`
4. `product/solution/solution-options.md`
5. `product/solution/requirements.md`
6. `product/design/experience-direction.md`
7. `product/decisions/decision-log.md`
8. `product/validation/validation-plan.md`
9. `product/reviews/prototype-readiness.md` when implementation exists
10. `product/validation/findings.md`

## Local product truth

- Customer, problem, customer job, critical tasks, outcomes, and scope: `product/brief.md`
- Source artifacts, attributable evidence, and gaps: `product/evidence/`
- Unproven beliefs: `product/assumptions.md`
- Alternative and selected solution direction: `product/solution/`
- Product-specific journey, interaction model, and brand expression: `product/design/experience-direction.md`
- Human-approved direction: `product/decisions/decision-log.md`
- Implementation critique, accessibility coverage, and readiness limits: `product/reviews/prototype-readiness.md`
- Learning objective and research approach: `product/validation/validation-plan.md`
- Observations, interpretations, limitations, and learning decisions: `product/validation/findings.md`

## JTBD and product-form guardrail

The Product Lab owns the reusable JTBD method and gates; this project owns J-001, CT-001 through CT-007, its evidence, outcomes, and decisions. Preserve the human-provided problem articulation as an input. Treat PDFs, spreadsheets, links, images, transcripts, and exports as sources, then record specific attributable signals and interpretations in the evidence log.

Critical job tasks describe solution-independent customer progress. Scenario Paths interaction tasks describe how the accepted direction supports that progress. J-001 and CT-\* are proposed synthetic framing pending D-006; do not represent them as customer-validated. A material change to the accepted job, tasks, or governing outcome reopens the relevant decision.

Shared primitives do not determine this product's form. Do not default to a dashboard, sidebar, card grid, generic assistant, or standard workflow. Derive the journey, information architecture, interaction model, and composition from this project's customer needs and selected solution direction.

Keep domain components and composed product experiences inside this app. Use shared UI only for genuinely reusable primitive behavior.

## Stage guardrail

The generated page is a pre-solution holding state, not a product prototype. Do not present it as validated or solution-ready.

Do not propose or implement a product solution until the human owner provides the initial customer, problem, and hypothesis and participates in discovery. If any initiation input is missing, help the human clarify it and identify research needs; do not infer or manufacture the answer.

Before building a consequential experience, verify that:

- evidence and assumptions are distinguishable;
- the customer job and solution-independent critical tasks are explicit and human-reviewed for exploration;
- requirements trace to the problem, job, critical tasks, evidence or assumptions, and outcomes;
- a human has accepted the prototype direction;
- a human has reviewed and accepted the direction-specific requirements;
- the experience direction and validation question are explicit.

Invoke applicable skills from the root `.agents/skills/` directory rather than copying their procedures into this project.

Use the lifecycle skills in sequence only when their entry conditions are met:

1. Invoke `problem-opportunity-framing` after the human owner supplies the initiation inputs and evidence can be assessed.
2. Invoke `prototype-strategy` only after the human owner authorizes solution exploration.
3. Invoke `application-experience-design` and `interaction-state-coverage` after a direction is selected for prototyping.
4. Invoke `design-critique` and `accessibility-review` on a coherent first pass.
5. Invoke `validation-learning` to define the research decision and capture findings without overstating evidence.
