---
name: accessibility-review
description: Review a product design, prototype, or implementation for accessibility barriers across perceivability, operability, understanding, and compatibility. Use when accessibility, WCAG, keyboard behavior, focus, semantics, forms, errors, contrast, motion, assistive technology, design handoff, validation readiness, or release readiness is in scope. Do not use as a generic design critique or claim conformance from an incomplete review.
---

# Accessibility Review

Find barriers in realistic user journeys and prioritize remediation appropriate to the artifact's stage.

## Workflow

1. Establish the artifact, target users, critical tasks, platforms, supported input methods, assistive-technology assumptions, and required standard. Use WCAG 2.2 where the project does not specify another applicable baseline.
2. Trace each critical journey using keyboard-only, zoom/reflow, and relevant screen-reader or semantic inspection when implementation access allows.
3. Review structure, names and labels, focus order and visibility, keyboard interactions, forms, instructions, errors, status communication, color and contrast, motion, media, touch targets, and responsive behavior.
4. Inspect dynamic changes, dialogs, menus, tabs, composite widgets, asynchronous feedback, time limits, and recovery paths. Prefer native semantics; use established ARIA patterns only when native HTML cannot express the interaction.
5. Use automated checks as supporting evidence, not as proof of accessibility. Record what was and was not tested.
6. Classify findings by task consequence and affected users. Provide a specific remediation and a way to verify it.
7. Separate blockers for the current stage from follow-up improvements and residual risk requiring human acceptance.

## Output

For each finding provide:

- severity and affected journey
- barrier and affected users or modes of interaction
- evidence or reproduction steps
- relevant standard or design principle when known
- recommended remediation
- verification method

Conclude with test coverage, blockers, follow-up work, and limits on any conformance claim.

Read [references/review-checklist.md](references/review-checklist.md) for detailed coverage and authoritative sources.

## Quality gate

- Review complete tasks, not contrast or isolated components alone.
- Include keyboard, focus, semantics, labeling, errors, and dynamic feedback when applicable.
- Make fixes actionable for the current design or implementation stage.
- Never claim an experience is accessible because automated checks passed.
- Preserve accessibility findings even when a human accepts the release risk.
