# Graduating a project from the Product Lab

Graduation moves a validated Product Lab project into an independent project space where a new team can plan and build beyond prototype constraints. It is an export and transition—not a silent promotion of prototype code to production readiness.

The coding partner performs the dependency analysis, extraction, standalone scaffolding, product-history transfer, and verification. The human owner approves graduation, the target path, retained scope, ownership, and any production-oriented expansion.

## Start a graduation

From the Product Lab root, give the coding partner:

```text
Evaluate apps/project-slug for graduation from the Product Lab.
Proposed destination: /absolute/path/to/independent-project
Do not remove or alter the Lab project during export.
Assess readiness and stop for my graduation decision before writing the destination.
```

Writing outside the Product Lab workspace requires explicit filesystem approval. The destination must not already contain unrelated work unless the human owner approves an integration plan.

## 1. Assess graduation readiness

The coding partner evaluates and records:

- the validated customer problem, current evidence, and remaining uncertainty;
- validation findings and the human learning decision that justifies graduation;
- the accepted solution, requirements, core journey, and known limitations;
- prototype-only simulations, synthetic data, shortcuts, and non-production assumptions;
- Product Lab workspace dependencies, shared UI/config consumers, scripts, and aliases;
- security, privacy, accessibility, compliance, data, integration, hosting, and operational work not yet performed;
- intellectual-property and third-party license obligations;
- the proposed independent product scope and what must remain explicitly undecided.

The assessment proposes one of three dispositions:

- **Graduate now:** evidence and ownership justify an independent plan, and extraction is bounded.
- **Graduate with conditions:** export is reasonable after named blockers or transition tasks are resolved.
- **Remain in the Lab:** the next consequential uncertainty is still best addressed as a Product Lab experiment.

The human owner records the final graduation decision in the project's `product/decisions/decision-log.md` before export.

## 2. Define the independent destination

Before copying files, agree on:

- absolute destination path and new repository name;
- product owner and technical owner;
- whether Git history is copied, summarized, or restarted with an origin record;
- which validated journey and assets form the initial independent baseline;
- which Product Lab-only surfaces, such as a coversheet or launchpad metadata, should be removed;
- package manager, runtime, deployment posture, and first independent planning gate.

Graduation does not authorize production architecture by default. The new project should begin with an explicit plan for the risks and capabilities that were intentionally deferred in the Lab.

## 3. Create the standalone project

The coding partner creates the destination without deleting or mutating the Lab source, then:

1. copies the customer-facing application, tests, and approved assets;
2. copies the product dossier—brief, evidence, assumptions, requirements, decisions, experience direction, validation plan, and findings—into a clearly documented `product/` or `docs/product-origin/` location;
3. adds an origin record containing the Product Lab project slug, source revision, export date, accepted graduation decision, and known limitations;
4. replaces `workspace:*` dependencies and Product Lab path aliases with standalone dependencies or local equivalents;
5. internalizes only the shared primitives and configuration the product actually consumes, preserving licenses and attribution;
6. removes Lab-specific manifests, generator assumptions, monorepo scripts, caches, build output, secrets, and unrelated packages;
7. creates standalone install, run, test, lint, typecheck, and build instructions;
8. writes a new independent roadmap that begins with unresolved customer, product, technical, compliance, and operational decisions rather than implying production readiness.

Do not copy the entire monorepo, hidden credentials, dependency folders, or unconsumed shared packages.

## 4. Verify independence

From the destination alone, the coding partner must verify:

- a clean dependency install succeeds;
- lint, typecheck, tests, and build pass;
- the customer-facing core journey runs without the Product Lab repository;
- no imports, scripts, paths, or documentation require the original workspace;
- prototype limitations and synthetic behavior remain visible;
- the transferred product history retains dates, evidence status, and decision ownership.

Exercise the validated journey, not merely the landing route. Report any visual, behavioral, calculation, or accessibility differences introduced by extraction.

## 5. Complete the handoff

After the human owner accepts the standalone result:

1. record the destination repository or durable handoff reference in the Lab project's decision log;
2. set the Lab project manifest to a graduated or archived status;
3. retain a concise, non-executable Lab record of the problem, evidence, validation result, graduation decision, and destination;
4. remove the active Lab app only through a separate, explicit cleanup decision.

The final handoff identifies copied, transformed, internalized, removed, and deferred elements; verification results; ownership; and the first independent decision gate. Graduation is complete only when the destination runs independently and the Lab retains an honest historical record.
