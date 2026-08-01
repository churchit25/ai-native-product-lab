---
name: design-critique
description: Independently evaluate a product experience, prototype, implementation, or materially changed workflow against its customer problem, evidence, desired outcome, usability, coherence, differentiation, content, state coverage, and system constraints. Use for critique, review, readiness, or prioritization requests after a coherent first pass exists. Do not use to create the initial design or as a substitute for a dedicated accessibility review.
---

# Design Critique

Produce decision-useful critique tied to product context, not generic aesthetic commentary.

## Review posture

- Review independently from the artifact's authoring rationale.
- Default to read-only unless changes are explicitly requested.
- Treat project context as the evaluation frame and flag contradictions within that context.
- Do not invent user evidence or present taste as fact.

## Workflow

1. Read the project brief, evidence, outcome, scope, experience posture, constraints, and relevant decision records.
2. Identify the intended user journey and the most consequential tasks or decisions.
3. Inspect the artifact end to end before judging isolated screens or components.
4. Evaluate problem fit, journey coherence, information architecture, interaction clarity, content, differentiation, state coverage, design-system fit, and validation readiness.
5. Tie every finding to observable evidence in the artifact and explain the likely user or outcome consequence.
6. Classify findings by severity and confidence. Separate blockers from important improvements and polish.
7. Recommend the smallest corrective action. Flag findings requiring human tradeoff decisions.
8. Invoke `accessibility-review` separately when accessibility confidence affects readiness.

## Output

- overall judgment: proceed, proceed with concerns, revise, or needs human decision
- strengths worth preserving
- findings ordered by severity, each with evidence, consequence, and recommendation
- scope deviations or unsupported assumptions
- validation questions and residual risks

Read [references/critique-rubric.md](references/critique-rubric.md) when a structured cross-discipline review is needed.

## Quality gate

- Make findings specific enough to locate and act on.
- Prioritize by user and decision consequence, not personal preference.
- Include strengths so revisions do not erase what works.
- Distinguish observed problems, inferred risk, and questions requiring evidence.
- Avoid expanding scope under the label of quality.
