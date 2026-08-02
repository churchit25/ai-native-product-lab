# Product Lab architecture decisions

This public record contains the durable decisions consumers need to understand and extend the Product Lab. Product-specific decisions belong in each app's `product/decisions/decision-log.md`. Private opportunity discovery, roadmap material, implementation planning, and the complete historical decision record remain outside this repository.

## PL-001: Use a layered, tool-neutral agent capability model

- **Status:** Accepted
- **Decision:** Use root instructions for enduring principles, `.agents/skills/` for reusable methods, app-local instructions and `product/` documents for project truth, thin operational agents for coordination, and deterministic scripts plus CI for validation.
- **Rationale:** Products share a coherent operating model without coupling it to one model, vendor, or coding-partner surface.

## PL-002: Use a staged, in-monorepo product creation path

- **Status:** Accepted
- **Decision:** Create runnable products under `apps/{product-name}` with localized `product/` context. Begin with a human-provided customer, problem, and hypothesis; progress through opportunity framing, solution comparison, requirements approval, experience definition, implementation, and validation.
- **Rationale:** A generated shell is not a product solution. Explicit gates preserve traceability and human product authority.

## PL-003: Share primitives without standardizing product form

- **Status:** Accepted
- **Decision:** Keep accessible primitives, utilities, and neutral configuration in shared packages. Keep product journeys, information architecture, domain components, content, visual identity, and interaction signatures inside each app.
- **Rationale:** Shared foundations improve delivery without turning distinct products into reskinned copies.

## PL-004: Keep production systems and external design tooling out of the baseline

- **Status:** Accepted
- **Decision:** Treat authentication, persistence, production infrastructure, native platforms, backend services, deployment systems, and external design-tool integrations as project-specific, human-approved additions rather than Product Lab defaults.
- **Rationale:** The baseline optimizes for credible learning prototypes; successful experiments still require explicit production planning.

## PL-005: Propagate architecture improvements safely

- **Status:** Accepted
- **Decision:** Apply accepted architecture improvements to their canonical owner and every governed public project. Include compatibility assessment, migration or compatibility measures, deterministic validation, and downstream adoption guidance. Never silently rewrite evidence, decisions, historical truth, or working behavior.
- **Rationale:** One evolving architecture requires deliberate migration rather than template-only updates or forced conformity.

## PL-006: Require human approval of solution requirements

- **Status:** Accepted
- **Decision:** After selecting a solution direction, require a distinct human requirements decision before detailed experience design or implementation. Requirements must trace to the problem, customer job, critical tasks, intended outcome, evidence or explicit assumptions, and accepted scope.
- **Rationale:** Direction selection does not by itself protect against scope drift or implementation-led requirements.

## PL-007: Assess existing projects before importing them

- **Status:** Accepted
- **Decision:** Inventory product truth, evidence, working behavior, architecture, dependencies, and rights before admitting an existing project. A human chooses direct fit, migratable, reference only, or do not admit before migration begins.
- **Rationale:** Admission is a product and architecture decision, not a file-copying operation.

## PL-008: Graduate projects through an explicit export

- **Status:** Accepted
- **Decision:** A human-approved graduation assessment precedes standalone export. Preserve the validated product dossier and origin, internalize only consumed shared capabilities, remove Product Lab coupling, verify the central journey independently, and retain an honest Lab record.
- **Rationale:** Graduation transfers learning and ownership without implying prototype code is production-ready.

## PL-009: Keep targeted revision requests traceable

- **Status:** Accepted
- **Decision:** Separate observable issues, inferred impact, requested outcomes, optional recommendations, priorities, and acceptance checks. Reopen the appropriate decision when feedback changes requirements, scope, journey, data, integrations, or architecture.
- **Rationale:** Actionable feedback should not convert preference into evidence or conceal material scope changes.

## PL-010: Use a manifest-driven Product Lab dashboard

- **Status:** Accepted
- **Decision:** `apps/product-lab` automatically discovers validated project manifests. It supports a trusted local workspace with allowlisted runtime controls and a read-only portfolio mode. Product identity and journeys remain owned by each app.
- **Rationale:** A repository launchpad improves navigation and demonstration without becoming the product experience or a remote orchestration service.

## PL-011: Make customer jobs and source provenance explicit

- **Status:** Accepted
- **Decision:** Preserve the human-provided problem; use stable customer-job, critical-task, and outcome identifiers across solution, requirements, experience, validation, findings, and decisions. Keep source artifacts, attributable signals, interpretations, assumptions, and decisions distinct.
- **Rationale:** The Product Lab must govern why a solution exists and which customer progress it supports, not only whether code satisfies requirements.

## PL-012: Govern downstream workspaces from one public authority

- **Status:** Accepted
- **Decision:** The public Product Lab `main` branch is the sole canonical architecture authority. Solo and consulting monorepos are private downstream workspaces synchronized through reviewed pull requests. Reusable downstream improvements return through sanitized public pull requests after ownership review.
- **Rationale:** Repository separation provides confidentiality while one upstream authority, migration system, and regression-gated propagation path prevent architectural drift.

## PL-013: Use distinct identifiers for outcomes and validation observations

- **Status:** Accepted
- **Date:** 2026-08-02
- **Decision:** Reserve `O-*` for customer-job outcomes, `PO-*` for prototype outcomes, and `LO-*` for learning outcomes. Use `OBS-*` for direct validation observations and retain `I-*` for interpretations. Publish the identifier contract in `docs/product-identifiers.md`, update the canonical template and all governed public projects, and provide a mechanical migration for downstream findings files.
- **Rationale:** The prior template used `O-*` for both intended outcomes and validation observations, making cross-file trace references ambiguous. Distinct prefixes preserve the separation between intended change, what research directly records, and what the team infers.
- **Tradeoffs:** Existing findings files must rename observation IDs and their local interpretation references. Customer-outcome references remain unchanged, minimizing migration impact.
- **Follow-up:** Release architecture version 1.1.0 and require downstream workspaces to run `migrations/product-lab/1.0.0-to-1.1.0/migrate.mjs` before validation.
