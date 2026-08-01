# Product Lab Agent Skills

`.agents/skills/` is the canonical repository-level location for reusable craft and review methods. Agent Skills-compatible coding partners should discover skills here when working anywhere in this monorepo.

Each skill owns one clear unit of work and must contain a `SKILL.md` whose frontmatter `name` matches its directory. Keep core instructions concise and place detailed references, deterministic scripts, and output assets in the skill only when needed.

## Operating contract

- Project instructions provide customer, evidence, brand, constraints, scope, and outcomes.
- Skills provide reusable methods and must not contain project-specific truth.
- Agents select and invoke skills but do not reproduce their detailed procedures.
- Apps reference root skills instead of copying them.
- Human-validated decisions remain in the relevant decision log.

## Consolidation policy

Prefer fewer, broader skills when one coherent workflow can replace several overlapping methods; preserve a separate skill when it has a distinct trigger, output, or review responsibility.

The initial consolidation resolved these overlaps:

- `accessibility-review` replaces the legacy Accessibility Review.
- `design-critique` replaces Design Quality Review.
- `interaction-state-coverage` owns exhaustive state auditing previously mixed into Interaction Model Design.
- `application-experience-design` absorbs Journey-Led Solutioning, Information Architecture, Content Clarity, Design System Fit, and the core interaction-model workflow.

`packages/skills` retains seven distinct upstream or learning methods: customer-needs synthesis, jobs-to-be-done framing, opportunity framing, differentiated-experience strategy, prototype-expression selection, validation planning, and measurement and learning. Convert those only when their native skill boundaries and triggers are intentionally designed.

Do not maintain two hand-authored canonical versions. Migrate valuable unique guidance, validate the consolidated skill, and only then remove or redirect the legacy method.
