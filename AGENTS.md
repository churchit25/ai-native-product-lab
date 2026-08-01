# Product Lab agent instructions

This monorepo supports multiple product teams and product experiments under one shared Product Lab operating system.

## Enduring principles

- Start with the human-provided customer problem, available evidence and source artifacts, intended audience, customer job, and target outcome.
- Do not provide or implement a product solution until the human owner supplies the initial customer, problem, and hypothesis and participates in the project discovery process. Help clarify missing inputs; never invent them.
- Separate observed evidence, interpretation, and assumptions. Never invent evidence.
- Keep source artifacts distinct from the attributable signals drawn from them. A link, PDF, spreadsheet, image, transcript, or export is not by itself evidence of a claim.
- Optimize for learning and customer outcomes, not artifact volume or feature count.
- Build functioning product experiences. Do not turn the primary product UI into a case study, process explanation, or Product Lab dashboard.
- Keep reusable capabilities in `packages/` and project-specific truth in `apps/{product-name}/product/`.
- Prefer the smallest useful, testable change that respects the recorded scope.

## Decision authority

Agents and coding partners prepare options, critique work, identify risks, and implement human-approved direction. They do not make final product, scope, architecture, data, integration, or release decisions.

- Record product decisions in `apps/{product-name}/product/decisions/decision-log.md`.
- Record Product Lab-wide operating decisions in `docs/decisions/decision-log.md`.
- Mark unresolved tradeoffs, assumptions, accepted risks, and owners explicitly.

## Project context

Before consequential work in an app, read its nearest `AGENTS.md` and the relevant files under `product/`. If the work does not trace to the core problem, evidence, scope, or target outcome, flag the deviation before proceeding.

Each project owns its job-to-be-done, critical job tasks, evidence, assumptions, outcomes, and product decisions. The Product Lab owns the reusable JTBD method, artifact contract, gates, and checks. Changes to an accepted customer job, critical task model, or governing outcome reopen the relevant human decision rather than silently changing downstream artifacts.

## Architecture propagation

An accepted Product Lab architecture improvement must be implemented in its canonical template, instructions, documentation, checks, or shared package and propagated to every existing generated project that the change governs.

The public Product Lab `main` branch is the canonical architecture authority for every downstream solo or consulting workspace. Reusable architecture discovered downstream must be generalized, cleared of private context and ownership restrictions, and merged into the public Product Lab before other workspaces consume it. Downstream workspaces adopt canonical changes through reviewable synchronization pull requests; they do not become alternate architecture authorities.

An architecture change is not complete merely because the public template or sample projects pass. Its change set must include the compatibility assessment, migration or compatibility measure, and validation needed for existing downstream projects. A downstream sync must not be merged when it breaks working behavior, erases project truth, weakens confidentiality, or invalidates an accepted product decision. Resolve the impact in the canonical architecture when it is generally applicable; otherwise record an explicit, owned, time-bounded downstream exception.

Do not silently skip an existing project. If propagation would erase project truth, break working behavior, misrepresent historical evidence or decisions, or otherwise cause undue harm, stop before applying it to that project and report:

- the affected project and architectural change;
- the expected impact and why it is harmful;
- the proposed migration, compatibility measure, or exception;
- the human decision required before proceeding.

Project-specific product direction does not propagate to other projects. Architecture and operating-system improvements do.

## Existing project imports

Assess an existing project before placing it under `apps/`. Follow `docs/importing-existing-projects.md` to inventory its product truth and working behavior, evaluate destination fit, and obtain a human-owned disposition. Do not assume every project should be migrated, create compatibility layers by default, or rewrite historical evidence and decisions to imply conformance.

## Project graduation

Follow `docs/graduating-projects.md` when a validated project leaves the Product Lab for an independent project space. Export and verify a standalone copy before changing the Lab source. Graduation does not imply production readiness, authorize deferred infrastructure, or permit deleting the Lab project without a separate human decision.

## Targeted revisions

Use `docs/requesting-targeted-revisions.md` to package feedback against an existing concept or implementation. Separate observable issues, inferred impact, requested outcomes, optional recommendations, and acceptance checks. Trace revisions to the current product context and surface any requirement, direction, scope, data, integration, or architecture decision that must reopen before implementation.

## Skills and reviews

Discover reusable Agent Skills from `.agents/skills/`. Skills contain detailed methods; agents should invoke them by name rather than duplicate their procedures.

For new or materially changed product experiences:

1. Establish project context.
2. Use the relevant experience-design skill.
3. Cover interaction and system states.
4. Produce a coherent first pass.
5. Run an independent design critique.
6. Run an accessibility review at the appropriate design or implementation stage.
7. Resolve critical findings or record the accepted risk and human decision.

This workflow may iterate. Apply it in proportion to the consequence of the change.

## Scope deviation

Use this warning when traceability is weak:

> Scope deviation detected: this change does not clearly trace to the core problem, evidence, target outcome, or current scope guardrails. Recommend reject, defer, clarify, or update the product brief.
