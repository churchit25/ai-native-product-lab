# Downstream Product Lab workspaces

## Authority and trust boundaries

The public Product Lab `main` branch is the sole canonical owner of reusable architecture. Solo and consulting repositories are complete private monorepos derived from its Git history. Repository separation provides the confidentiality boundary; every repository still uses the same pnpm workspace, generator, shared packages, project contract, and dashboard.

Use one owner-only private workspace for solo projects and one private workspace per consulting client that requires source access. Never place one client's material in another client's repository. The public repository must not name or register private repositories.

## Remote contract

Each downstream repository uses:

```text
origin    private repository; fetch and push
upstream  public Product Lab; fetch only
```

Disable accidental upstream pushes in every downstream clone:

```bash
git remote set-url --push upstream DISABLED
```

Private work should be additive and project-local. Keep product truth in `apps/{slug}/product/`, product implementation in its app, and demonstrably reusable private capabilities in clearly namespaced packages. Avoid private changes to canonical root configuration, templates, validation, shared packages, skills, or public samples.

## Synchronizing an upstream release

For each accepted public architecture release:

1. fetch `upstream` and create `sync/product-lab-{version}` from the downstream default branch;
2. merge the public release tag or `upstream/main` without rewriting either history;
3. apply included migrations to every governed downstream project;
4. run `pnpm install --frozen-lockfile`, `pnpm check`, affected project builds, and central-journey regression tests;
5. assess confidentiality, product-truth, and accepted-decision impact;
6. merge only through a reviewed downstream pull request.

A green public build is necessary but does not prove downstream compatibility. A sync cannot merge if it breaks a downstream project, erases its truth, exposes confidential material, or invalidates an accepted decision. Resolve generally applicable defects upstream and issue a corrected release. When the constraint is genuinely workspace-specific, record an owned, time-bounded exception in that repository before deferring adoption.

## Architecture change contract

Every consequential architecture pull request in the public repository must include:

- the canonical implementation;
- an impact statement for existing public and downstream projects;
- updates to the product template and all governed public projects;
- a repeatable migration when existing projects require edits;
- validation that detects incomplete migration or incompatible schema versions;
- compatibility and rollback guidance;
- an architecture-version change proportional to impact.

Updating `templates/product-app` alone is insufficient because templates govern only future projects. Store migrations under `migrations/product-lab/{from}-to-{to}/` with instructions, an idempotent migration command when mechanical changes are safe, and fixtures or tests. Never automate changes to evidence, product decisions, findings, or other project truth that require human interpretation.

## Promoting downstream enhancements

Reusable improvements discovered in a solo or consulting workspace flow back through a public pull request only after:

1. confirming ownership and publication rights;
2. separating the general need from project and client context;
3. reproducing the change on a clean branch from public `main`;
4. replacing private data and examples with approved synthetic fixtures;
5. adding the required migration, validation, documentation, and public-project propagation;
6. reviewing the complete diff and history for confidentiality.

After the public change is accepted and released, every eligible downstream workspace receives it through its normal synchronization pull request. Never push a private branch or private commit history to the public remote.

## Workspace setup

Create a downstream repository from the public history, then configure its remotes:

```bash
git clone https://github.com/churchit25/ai-native-product-lab.git product-lab-mine
cd product-lab-mine
git remote rename origin upstream
git remote set-url --push upstream DISABLED
git remote add origin git@github.com:OWNER/PRIVATE_REPOSITORY.git
git push -u origin main
```

Repeat from the public repository for each consulting workspace; never derive a client workspace from the solo workspace or another client repository.
