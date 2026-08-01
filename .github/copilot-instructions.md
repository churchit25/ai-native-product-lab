# Product Lab repository conventions

These always-on conventions apply to any coding partner working in this monorepo. Product principles and decision authority live in `/AGENTS.md`; project truth lives with each product app.

## Navigate before changing

- Read `/AGENTS.md`.
- For app work, read the app's nearest `AGENTS.md` and relevant `product/` context.
- Reuse shared capabilities from `packages/` before adding app-local equivalents.
- Preserve valuable material in `templates/`, `packages/`, and `docs/`.

## Build conventions

- Use small, reviewable, locally runnable increments.
- Prefer readable TypeScript and existing repository patterns.
- Use the package manager and scripts declared at the repository root.
- Update tests, documentation, fixtures, and sample data when behavior changes.
- Do not add dependencies without documenting why existing capabilities are insufficient.
- Do not add authentication, persistence, external integrations, or sensitive-data handling unless the relevant decision log approves them.

## Product applications

- Product apps must behave like software, not case studies or framework explanations.
- Keep the primary interface focused on the user's job, workflow, information, decisions, and actions.
- Keep briefs, evidence, critique, scope notes, and decision records in documentation, audit, administrative, or secondary surfaces when they need to be visible.
- Identify the dominant application pattern before implementing a substantial UI change.
- Use local seed data before external systems unless project context approves a richer path.

## Shared systems and quality

- Prefer the small shared primitive boundary in `packages/ui` before creating equivalent low-level controls.
- Differentiate products through app composition and app-local themes rather than forks of shared base components.
- Keep workflow and domain logic local until repeated use demonstrates a stable shared capability.
- Use semantic HTML and accessible interaction patterns by default.
- Run relevant lint, typecheck, test, state-coverage, design-critique, and accessibility checks before consequential work is complete.
- Document skipped checks and remaining risks.
