# Requesting targeted revisions

Targeted revision requests turn review feedback into bounded, testable product changes. They should make the observed issue, desired outcome, scope, and acceptance check explicit without requiring the human reviewer to design the implementation.

Use this procedure after a coherent concept or implementation exists. Use the project lifecycle and decision gates when feedback changes the customer problem, requirements, solution direction, data boundary, or architecture rather than treating that change as ordinary polish.

## Start with a bounded request

Give the coding partner the project, artifact, review boundary, and feedback items:

```text
Apply targeted revisions to apps/{project-slug}.

Artifact or route: [file, screen, workflow, or URL]
State or viewport reviewed: [starting state, step, device width, input mode]
Current decision or gate: [D-000, prototype review, validation revision, etc.]

Preserve:
- [approved behavior, content, visual quality, or boundary that should not change]

Feedback:

TR-001 — [short title]
Category: [visual/theme/CSS, functionality, cognitive load, usability, content/trust, accessibility, responsive behavior]
Observation: [what is visibly or behaviorally happening]
Impact: [how this may affect the customer task, comprehension, trust, recovery, or validation]
Requested outcome: [what should be true after revision]
Recommendation: [optional implementation idea, not a hidden requirement]
Trace: [requirement, decision, customer outcome, validation task, or explicit scope constraint]
Priority: [blocker, major, moderate, minor]
Acceptance check: [specific behavior or review condition]

Before implementation, identify conflicts, scope deviations, decisions that must reopen,
and any recommendation you would change or reject. Then propose the smallest coherent revision set.
```

One sentence per field is usually enough. Omit a field only when it genuinely does not apply; do not manufacture customer impact or evidence to make a preference appear stronger.

## Separate four kinds of feedback

Every item should distinguish:

1. **Observation:** What the reviewer can locate or reproduce in the artifact.
2. **Impact or interpretation:** Why it may matter. Label inference as inference unless supported by research.
3. **Requested outcome:** The condition the revision must achieve.
4. **Recommendation:** An optional way to achieve the outcome.

This distinction lets the coding partner challenge a weak implementation recommendation while honoring the underlying goal.

For example:

```text
TR-002 — Make path comparison easier to scan
Category: Cognitive load and visual hierarchy
Observation: In the comparison step, allocation values and modeled outcomes compete at the same visual weight.
Impact: A participant may scan individual numbers without recognizing the paired consequence relationship. This is a review hypothesis, not customer evidence.
Requested outcome: Make each allocation difference and its modeled consequence readable as one like-for-like relationship.
Recommendation: Explore stronger row grouping and quieter secondary labels before adding new charts.
Trace: R-004, R-007, R-012; D-004 comparison direction.
Priority: Major
Acceptance check: At desktop and narrow widths, Path A and Path B remain aligned and every visual difference has adjacent text naming what changes and what is given up.
```

The example illustrates the format; it is not a recorded finding against the current prototype.

## Package feedback by category

### Visual expression, theme, and CSS

Include:

- exact route, component, state, viewport, and element;
- the visual relationship that is weak: hierarchy, spacing, typography, contrast, grouping, density, rhythm, or responsive behavior;
- the desired experience quality in behavioral terms;
- brand or theme constraints that must remain local to the product;
- focus, reduced-motion, and non-color requirements when relevant.

Prefer “the primary comparison should remain recognizable before supporting assumptions” over “make it pop.” Recommend a specific color, type scale, or CSS technique only when it is truly required. Product-local visual expression should not be promoted into `packages/ui` without a separate reuse decision.

### Functionality, interaction, and states

Include:

- starting state and preconditions;
- action or trigger;
- current result and expected result;
- data or calculation involved;
- loading, invalid, unavailable, success, undo, reset, and recovery expectations that apply;
- whether state must persist and for how long.

An acceptance check should describe observable behavior, not merely that a handler or component exists.

### Cognitive load and information hierarchy

Identify:

- what the customer needs to understand or decide at that moment;
- which competing content, choices, concepts, or visual signals create load;
- what must remain visible and what can be delayed, grouped, summarized, or removed;
- whether simplifying the screen would hide a consequential assumption or tradeoff.

Do not use “simplify” as permission to remove trust boundaries, state feedback, or information required for the validation task.

### Usability and journey coherence

Include the customer task, entry point, barrier, likely consequence, and credible end state. Specify whether the issue concerns discoverability, control, feedback, terminology, orientation, comparison, revision, or completion.

If the feedback introduces a new destination, workflow, role, or product object, treat it as a journey or scope decision rather than a localized usability fix.

### Content, trust, and advice boundaries

Quote the affected label or passage when useful. State the intended interpretation, the harmful or ambiguous interpretation to avoid, and whether the content represents evidence, assumption, modeled output, recommendation, or human decision.

Do not strengthen a product claim merely to make copy sound more confident.

### Accessibility

Include the task, input mode, browser or assistive technology when known, reproduction steps, and affected state. Reference WCAG or an established pattern when helpful, but do not require the reviewer to diagnose a standard before reporting a barrier.

Accessibility corrections may be blockers even when visual reviewers do not encounter them. Automated results support a finding but do not establish conformance.

## Classify recommendations without smuggling scope

Use one disposition for each item:

- **Required correction:** Needed to satisfy an accepted requirement, remove a blocker, prevent material harm, or preserve the planned validation.
- **Recommended enhancement:** Likely improves the approved experience but is not necessary for the current learning cycle.
- **Explore options:** The outcome is clear, but multiple materially different approaches should be compared before implementation.
- **Defer:** Useful idea that does not belong in the current scope or fidelity.
- **Reject:** Conflicts with the customer problem, evidence, accepted direction, architecture, or learning objective.

Priority describes consequence; disposition describes what should happen. A visually minor change can be required by an accepted brand decision, while an attractive major enhancement may still be deferred because it does not improve the current learning decision.

## Check the current gate

| Feedback effect                                                                             | Normal handling                                                                  |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Refines CSS, content clarity, responsive behavior, or a state inside accepted requirements  | Keep the current product decision open and implement a bounded revision.         |
| Corrects implementation that does not meet an accepted requirement                          | Trace to the requirement, implement, and rerun proportionate checks and reviews. |
| Adds, removes, or materially changes a product requirement or fidelity boundary             | Reopen or add the requirements decision before implementation.                   |
| Changes the journey, application model, product form, fictional model, or validation target | Reopen or add an experience-direction decision.                                  |
| Changes the customer, core problem, evidence interpretation, intended outcome, or scope     | Return to opportunity framing and record the human decision.                     |
| Adds real data, an integration, production infrastructure, or a consequential dependency    | Require an explicit human data, integration, architecture, and risk decision.    |
| Changes the Product Lab contract or a shared package                                        | Record a repository-wide decision and apply the architecture-propagation rule.   |

When traceability is absent, use the repository warning:

> Scope deviation detected: this change does not clearly trace to the core problem, evidence, target outcome, or current scope guardrails. Recommend reject, defer, clarify, or update the product brief.

## Use screenshots, annotations, and examples responsibly

- Number annotations so each maps to one revision ID.
- Include the route, state, viewport, and steps needed to reproduce the image.
- State what the image demonstrates; do not expect the coding partner to infer the desired outcome from a circle or arrow alone.
- Use a reference product to explain a quality or behavior, not as permission to copy its brand or product form.
- Treat an example solution as a recommendation unless the human owner explicitly marks it required.
- Do not use a static screenshot as the only specification for dynamic, responsive, error, or recovery behavior.

## Batch revisions coherently

Group items that affect the same task or component, and order them by consequence:

1. harm, trust, scope, and validation blockers;
2. broken or missing core behavior and recovery;
3. comprehension, cognitive load, and journey coherence;
4. accessibility and responsive barriers not already captured above;
5. visual refinement and polish.

Split a packet when items require different product decisions, when one change would invalidate another, or when the batch is too large to verify as one coherent outcome. Preserve strengths explicitly so fixing one issue does not erase qualities already working.

## Coding-partner response contract

Before editing, the coding partner should:

1. read the nearest project instructions and relevant product artifacts;
2. preserve the reviewer's wording while normalizing items into revision IDs;
3. classify observations, inferences, outcomes, recommendations, priorities, and dispositions;
4. identify contradictions, missing context, scope deviations, and gates that must reopen;
5. challenge recommendations that add unnecessary complexity or weaken an accepted constraint;
6. propose the smallest coherent implementation and verification plan.

After authorization, the coding partner should:

1. implement only the accepted revision set;
2. cover affected interaction and system states;
3. run tests, lint, typecheck, build, visual or route checks, and manual checks in proportion to the change;
4. rerun independent design critique and accessibility review when the experience changes materially;
5. update requirements, experience direction, validation, project status, and decisions only where the revision actually changes them;
6. report completed, changed, rejected, deferred, and still-unverified items separately.

The response should lead with the outcome and unresolved decisions, not a file-by-file activity log.

## Where to record the packet

- Small, reversible revisions may remain in the conversation or issue that authorized them.
- A consequential multi-item review may be saved under `apps/{project-slug}/product/reviews/{date}-{topic}.md`.
- Product direction, scope, data, integration, and accepted-risk decisions belong in the project decision log.
- Product Lab architecture or operating-model changes belong in `docs/decisions/decision-log.md` and must follow propagation rules.

Do not create a revision document merely to prove that feedback occurred. Record it when preserving the rationale, acceptance criteria, or unresolved tradeoffs will help the next decision.

## Final request checklist

- [ ] The project and exact artifact or workflow are named.
- [ ] Each item contains a locatable observation and requested outcome.
- [ ] Customer impact is evidenced or explicitly labeled as an inference.
- [ ] Requirements, decisions, outcomes, or scope constraints are traced where possible.
- [ ] Required corrections and optional enhancements are distinguishable.
- [ ] Visual recommendations include responsive and accessibility implications where relevant.
- [ ] Functional requests include affected states and recovery.
- [ ] Cognitive-load requests state what must remain understandable.
- [ ] Acceptance checks are observable and proportionate.
- [ ] Preserved strengths and explicit non-goals are named.
- [ ] Any gate, requirement, or architecture change is surfaced before implementation.
