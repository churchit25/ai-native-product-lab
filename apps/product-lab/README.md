# Product Lab dashboard

This repository support app discovers validated `apps/*/product/project.json` manifests and presents the Product Lab project collection. It is not a product experiment, so it deliberately has no `product/` package or project manifest.

## Run locally

From the repository root:

```bash
pnpm --filter product-lab dev
```

Open `http://localhost:3000`. Workspace mode is the default and can start, open, and stop allowlisted local projects from their cards. Each generated project owns a deterministic port recorded in its manifest.

The runtime controller:

- accepts only discovered project slugs and manifest-owned ports;
- launches `pnpm --filter {slug} dev` without a shell;
- verifies the project identity header before reporting it ready;
- rejects cross-origin mutation requests;
- retains at most 50 KB in each ignored `.product-lab/runtime/` log;
- stops only a process held in the current dashboard runtime registry.

Closing the dashboard development process also closes child projects it launched. A project already running independently is shown as external and cannot be stopped from the dashboard.

## Portfolio mode

Use the read-only customer-shareable mode with:

```bash
PRODUCT_LAB_MODE=portfolio pnpm --filter product-lab dev
```

Portfolio mode removes all local runtime controls. A card links to `run.deployedUrl` when supplied; otherwise it states that no shareable project is available. Authentication, remote process orchestration, manifest editing, and browser-based project creation are not part of this release.

## Project metadata

The canonical schema lives in `templates/product-app/product/project.json` and is enforced by `pnpm validate:projects`. New projects enter the dashboard automatically through the generator; no registry file is maintained.
