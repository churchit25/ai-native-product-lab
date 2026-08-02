# AI-Native Product Lab

AI-Native Product Lab is a reusable monorepo for turning customer and business signals into working product experiments. It combines repository principles, reusable Agent Skills, project-local context, lightweight operational agents, decision models, evidence guardrails, shared UI, and validation loops.

This public repository is the canonical architecture authority. Private solo and consulting workspaces remain complete downstream monorepos and adopt architecture releases through reviewed synchronization pull requests. See `docs/downstream-workspaces.md` for the confidentiality, propagation, migration, and compatibility contract.

The repository has one canonical path: project truth lives in generated product apps, reusable methods live in Agent Skills, and only demonstrated code reuse becomes a shared package.

## What the Product Lab is

The Product Lab is a practical environment for client-facing product work:

- a small shared UI and configuration boundary
- product apps under `apps/`
- one canonical product-app template and generator
- documentation that explains the operating model and client value

## Monorepo structure

```text
apps/
  product-lab/           # repository project launchpad
  household-financial-tradeoffs/ # functional product experiment
  test-app/              # generated architecture proof

packages/
  ui/                    # shared web primitives
  config/

.agents/
  skills/              # canonical reusable Agent Skills

.github/
  agents/              # thin operational agents
  instructions/        # path-specific repository conventions

templates/
  product-app/          # canonical in-monorepo product scaffold

docs/
  product-lifecycle.md
  product-lab-positioning.md
  operating-model.md
  stack.md
  agent-system.md
  skills-system.md
  importing-existing-projects.md
  graduating-projects.md
  requesting-targeted-revisions.md
  product-app-readiness-checklist.md
  mcp-guide.md
  mcp-access-governance.md
  decision-system.md
  evidence-model.md
  product-identifiers.md
  validation-model.md
  measurement-model.md
  repo-structure.md
  product-lab-client-value.md
```

## Install dependencies

1. Make sure Node.js 22+ and pnpm are available.
2. Run `pnpm install` from the repository root.

## Run apps

- `pnpm dev` runs the Turborepo development pipeline.
- `pnpm --filter product-lab dev` runs the Product Lab dashboard at `http://localhost:3000`.
- `pnpm --filter test-app dev` runs the generated architecture proof.
- `pnpm --filter household-financial-tradeoffs dev` runs the functional Scenario Paths prototype.

The dashboard defaults to a trusted local workspace with card-level Run, Open, and Stop actions. Use `PRODUCT_LAB_MODE=portfolio pnpm --filter product-lab dev` for the customer-shareable, read-only mode. See `apps/product-lab/README.md` for its operational boundary.

## Add a new product app

Create a project under `apps/{product-name}` from the canonical `templates/product-app/` scaffold:

```bash
pnpm create:product <project-slug> \
  --name "Project name" \
  --customer "Human-provided customer or audience" \
  --problem "Human-provided problem or unmet need" \
  --hypothesis "Human-provided initial hypothesis"
```

Only the slug is required. Omitted initiation inputs remain explicitly marked as missing. Use `--dry-run` to preview the target and input status without writing files.

The generated application is a runnable pre-solution workspace, not a generic product answer. Use `docs/product-lifecycle.md` to progress from problem and evidence framing through solution generation, human direction, a product-specific experience, and validation.

For an existing project, use `docs/importing-existing-projects.md` before placing it in `apps/`. The assessment determines whether the project is a direct fit, needs a bounded migration, should remain reference material, or should not be admitted.

When a validated project is ready to leave the Lab, use `docs/graduating-projects.md` to create and verify a standalone project without treating the prototype as production-ready or deleting its Lab history.

For feedback on an existing concept or prototype, use `docs/requesting-targeted-revisions.md` to distinguish required corrections, optional enhancements, scope changes, and observable acceptance checks.

Expected local product structure:

```text
apps/{product-name}/
  AGENTS.md
  app/
  components/
  product/
    project.json
    brief.md
    assumptions.md
    evidence/
      evidence-log.md
    solution/
      solution-options.md
      requirements.md
    decisions/
      decision-log.md
    design/
      experience-direction.md
    validation/
      validation-plan.md
```

Shared primitives may improve interaction quality, but product journeys, composition, information architecture, domain components, and brand expression remain local to each app.

## Shared UI direction

- `packages/ui` is the approved target for a small set of accessible, shadcn-derived web primitives and utilities.
- Product-specific journeys, domain components, composition, and themes belong inside each app.
- Product-specific journeys and visual identity do not belong in the shared package. Native UI systems and external design-tool integrations are project-specific additions, not lab defaults.

## Agent and product-system layers

- `.github/agents` contains the small set of operational agents that coordinate work and invoke skills.
- `.agents/skills` is the canonical location for reusable Agent Skills.
- Project truth belongs under each app's `product/` directory.

## Use a coding partner with this repo

- Read `AGENTS.md` and the nearest project `AGENTS.md` first.
- Discover reusable methods under `.agents/skills/`.
- Keep reusable logic in `packages/`.
- Keep app truth in `apps/{product-name}/product/`.
- Prefer small, testable changes that preserve traceability to evidence and scope.
- Reuse shared primitives when they fit; keep domain components and product composition local.
- Run `pnpm validate:agent-system` after changing instructions, agents, or project context entry points.
- Run `pnpm validate:architecture` after changing the project contract, template, migrations, workspace architecture, or downstream propagation rules.
- Run `pnpm validate:skills` after adding or changing canonical skills or trigger evals.
- Run `pnpm validate:projects` after changing an active project's package index or launchpad metadata.
- Run `pnpm check` for the complete lean repository baseline.

## How decisions are recorded

Each product app owns its own decision log in `apps/{product-name}/product/decisions/decision-log.md`. The canonical starting structure lives in `templates/product-app/`.

## How scope deviations are flagged

Product-specific evidence, assumptions, decision rules, and deviations belong in each app's `product/` package. Promote executable logic only after multiple products demonstrate the same stable need.

## How the system supports client work

The Product Lab helps teams move from signals to experiments with reusable decision models, explainable outputs, and validation loops that are more useful than static consulting decks. See `docs/product-lab-client-value.md`.
