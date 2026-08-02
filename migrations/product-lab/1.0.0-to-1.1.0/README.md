# Product Lab 1.0.0 to 1.1.0

Architecture 1.1.0 resolves the `O-*` collision by reserving `O-*` for customer-job outcomes and changing validation observation identifiers to `OBS-*`. It also makes `O-*`, `PO-*`, and `LO-*` explicit in generated briefs.

## Impact

- Existing customer-outcome `O-*` references do not change.
- Observation rows and observation references inside `product/validation/findings.md` change from `O-*` to `OBS-*`.
- Empty or placeholder outcome models should adopt `O-*`, `PO-*`, and `LO-*` when edited or regenerated.
- No evidence, decision, finding text, or status is changed.

## Apply

From the downstream repository root:

```bash
node migrations/product-lab/1.0.0-to-1.1.0/migrate.mjs
pnpm validate:architecture
pnpm validate:projects
```

The command is idempotent. It changes identifiers only inside the observations and interpretations portion of each `apps/*/product/validation/findings.md` file.

## Compatibility

Architecture 1.1.0 retains project manifest schema version 2. Product applications do not require runtime or package changes. Downstream workspaces may review and merge the architecture update without rebuilding customer-facing behavior, but must confirm that external research records or tools do not still reference the renamed observation IDs.

## Rollback

Revert the migration commit before recording new `OBS-*` references. If observations were added after migration, do not mechanically rename them back: review references first to avoid recreating the outcome/observation ambiguity.
