# {{PROJECT_DISPLAY_NAME}}

This application is a Product Lab project under `apps/{{PROJECT_SLUG}}`.

The generated application is a runnable, pre-solution workspace. Its initial page deliberately avoids prescribing a dashboard, navigation structure, workflow, or visual identity. It does not generate a solution from the project name. Replace it only after the human owner provides the initial customer, problem, and hypothesis and the team works through evidence, requirements, solution direction, experience direction, and the validation target.

## Start here

1. Read the repository root `AGENTS.md` and this app's `AGENTS.md`.
2. Work through `product/README.md` in order.
3. Record human decisions in `product/decisions/decision-log.md`.
4. Build the smallest functional experience that can answer the validation question.

## Run locally

```bash
pnpm --filter {{PROJECT_SLUG}} dev
```

## Useful checks

```bash
pnpm --filter {{PROJECT_SLUG}} lint
pnpm --filter {{PROJECT_SLUG}} typecheck
pnpm --filter {{PROJECT_SLUG}} build
```
