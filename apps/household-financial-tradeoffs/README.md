# Household Financial Tradeoffs

This application is a Product Lab validation prototype under `apps/household-financial-tradeoffs`.

- `/` is the project coversheet and prototype launch point.
- `/prototype` is the participant-facing Scenario Paths software.

The prototype uses fictional local data and deterministic calculations to compare household allocation tradeoffs. It does not provide a recommendation, prediction, or personalized financial advice.

## Start here

1. Read the repository root `AGENTS.md` and this app's `AGENTS.md`.
2. Work through `product/README.md` in order.
3. Record human decisions in `product/decisions/decision-log.md`.
4. Review `product/reviews/prototype-readiness.md` before treating the prototype as research-ready.

## Run locally

```bash
pnpm --filter household-financial-tradeoffs dev
```

Open the localhost URL printed by Next.js. The coversheet launches the prototype; use `/prototype` directly for participant tasks.

## Useful checks

```bash
pnpm --filter household-financial-tradeoffs lint
pnpm --filter household-financial-tradeoffs typecheck
pnpm --filter household-financial-tradeoffs test
pnpm --filter household-financial-tradeoffs build
```
