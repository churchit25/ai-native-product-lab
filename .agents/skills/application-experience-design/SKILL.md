---
name: application-experience-design
description: Design or materially reshape a functioning application experience from product context through an implementable workflow. Use for new product screens, multi-step flows, workspaces, dashboards, editors, navigation models, or substantial UX changes that require journey selection, information architecture, interaction patterns, content, differentiation, and design-system decisions. Do not use for isolated visual polish, small bug fixes, or review-only requests.
---

# Application Experience Design

Turn evidence-backed product intent into a coherent application workflow rather than a collection of screens.

## Workflow

1. Read repository and project instructions. Identify the customer, problem, evidence, desired outcome, audience, brand posture, constraints, scope, and open questions.
2. Flag missing or conflicting context. Continue with explicit assumptions when the risk is low; request human direction when an assumption would materially change scope or product intent.
3. Select the smallest coherent journey slice that can achieve or test the target outcome. Exclude operating-layer material from the primary user experience unless the user needs it to perform the job.
4. State the experience thesis: how the journey should feel meaningfully better, which moments carry that difference, and what the design will deliberately avoid.
5. Define the application model: core objects, hierarchy, navigation, wayfinding, primary actions, and recurring interaction patterns.
6. Design the end-to-end happy path with clear decisions, feedback, confirmation, revision, recovery, and user-facing language.
7. Reuse the shared design system where it fits. Extend it only when the user need cannot be met through composition or theming; record the rationale for a new shared pattern.
8. Invoke `interaction-state-coverage` before treating the workflow as implementation-ready.
9. Produce an implementable experience specification or build the approved experience, depending on the request.

## Output

Provide only the artifacts useful for the current stage:

- context and assumption summary
- experience thesis and selected journey slice
- application model and navigation
- ordered workflow with actions, feedback, and key content
- reusable versus app-local pattern decisions
- unresolved tradeoffs, scope flags, and state-coverage handoff

Read [references/experience-coverage.md](references/experience-coverage.md) when the workflow is complex, risks feeling generic, or needs a detailed design-system decision.

## Quality gate

- Trace every major element to the user job, evidence, desired outcome, or an explicit assumption.
- Preserve a coherent journey rather than optimizing screens independently.
- Make primary actions and system feedback unambiguous.
- Keep project truth local and shared patterns product-agnostic.
- Do not present recommendations or agent output as human decisions.
