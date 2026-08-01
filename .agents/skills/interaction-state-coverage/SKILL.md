---
name: interaction-state-coverage
description: Define or audit the complete interaction and system-state model for a product workflow. Use when designing or reviewing forms, asynchronous actions, data views, multi-step flows, permissions, errors, empty states, success feedback, recovery, destructive actions, responsive behavior, or implementation readiness. Do not use for general visual critique or a simple static content change with no meaningful state behavior.
---

# Interaction State Coverage

Make workflow behavior explicit so users and implementers are not left with happy-path-only screens.

## Workflow

1. Establish the target journey, actors, platforms, constraints, and consequence of failure.
2. Inventory every user action, system action, decision point, data dependency, and transition in the journey.
3. For each meaningful moment, cover applicable initial, in-progress, completion, no-result, invalid, unavailable, and recovery states.
4. Specify what the user sees, what they can do, how focus and input behave, what persists, and how the system recovers.
5. Check cross-cutting conditions such as permissions, session loss, latency, offline behavior, concurrency, responsive layout, reduced motion, and assistive technology.
6. Separate release blockers from deliberate deferrals. Record deferred states with consequence, owner, and intended follow-up.
7. Return an updated workflow/state model or implementation findings, depending on the artifact.

## Output

Use a compact state matrix with:

| Moment or action | Trigger | State | User-visible feedback | Available actions | Persistence or recovery | Priority |
| ---------------- | ------- | ----- | --------------------- | ----------------- | ----------------------- | -------- |

Also provide:

- critical missing states
- cross-flow consistency rules
- accessibility-sensitive behaviors
- explicit deferrals and residual risks

Read [references/state-inventory.md](references/state-inventory.md) for the full condition inventory when reviewing a consequential or asynchronous workflow.

## Quality gate

- Cover the whole user journey, not only isolated components.
- Preserve user input where recovery is possible.
- Make progress, outcome, and next action perceivable.
- Provide an escape, undo, correction, or safe retry proportionate to consequence.
- Do not mark an undefined state as an implementation detail when it changes user trust or task completion.
