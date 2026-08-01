# create-product

Creates a Product Lab application under `apps/{slug}` from the canonical `templates/product-app` scaffold.

```bash
pnpm create:product cash-flow-guide \
  --name "Cash Flow Guide" \
  --customer "Small-business owners managing irregular income" \
  --problem "They cannot confidently anticipate near-term cash constraints" \
  --hypothesis "A projection experience grounded in transaction patterns may improve planning confidence"
```

Only the slug is required. Missing customer, problem, or hypothesis inputs remain marked as missing, and the generated project stays at the initiation gate. The generator never creates a solution direction.

Every generated project includes an unresolved JTBD and critical-task structure plus `product/evidence/sources/` instructions. The generator never invents the job or tasks. Teams may place non-sensitive, retainable PDFs, spreadsheets, images, exports, or redacted notes in that directory, or register governed external links in the evidence log. Source artifacts and attributable evidence signals remain separate.

Use `--dry-run` to validate and preview a project path without writing files.

## Checks

```bash
pnpm test:create-product
```
