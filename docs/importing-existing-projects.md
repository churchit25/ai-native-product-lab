# Importing an existing project

Existing projects enter the Product Lab through an assessment and migration decision, not by being copied into `apps/` and presumed compatible. The aim is to preserve useful product truth and working behavior while deciding whether the project belongs in this architecture at all.

The coding partner performs the inventory, assessment, extraction, mapping, code migration, and verification. The human owner supplies the source path, approves the disposition and material tradeoffs, and provides any credentials or rights decisions that cannot be inferred safely.

This is an AI-led, review-gated pathway until repeated imports demonstrate which steps are stable enough to automate.

## Start an import

From the Product Lab root, give the coding partner:

```text
Import the local project at /absolute/path/to/source into the Product Lab.
Proposed slug: project-slug
Proposed name: Project name
Do not modify or remove the source project.
Assess fit first and stop for my disposition decision before migration.
```

The source path must be a local directory the coding partner can read. If it is outside the current workspace, approve read access when requested. Do not place the source folder inside `apps/` as a shortcut.

The coding partner must first confirm:

- the canonical Product Lab root and intended `apps/{project-slug}` destination;
- whether the destination already exists;
- the source repository status and whether uncommitted work must be preserved;
- how the source currently installs, runs, tests, and builds;
- which files may contain secrets, personal data, generated output, or third-party assets.

## 1. Inventory the source project

Identify what actually exists before interpreting it:

- intended customer and problem to solve;
- available primary and secondary evidence, with provenance;
- current solution and the hypothesis it expresses;
- product and technical requirements;
- consequential decisions and unresolved tradeoffs;
- working prototype, core journey, and run instructions;
- data, integrations, dependencies, environment assumptions, and tests;
- sensitive data, security, compliance, intellectual-property, and licensing constraints.

Missing artifacts are gaps to assess, not blanks for an agent to fill with invented history.

## 2. Assess destination fit before admission

Evaluate the candidate against the Product Lab's purpose and current contract:

| Dimension             | Fit question                                                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Product truth         | Can the customer, problem, outcome, solution, and requirements be recovered without rewriting history?                                                 |
| Evidence integrity    | Can evidence, interpretation, synthetic context, and assumptions be separated and attributed?                                                          |
| Learning posture      | Is the project a prototype or proof of concept intended to reduce uncertainty, rather than a production system seeking a permanent platform home?      |
| Solution traceability | Does the working experience address the stated problem, or is a product reframe required before migration?                                             |
| Runtime fit           | Can its core journey run in the monorepo without importing production infrastructure into the lab baseline?                                            |
| Architecture fit      | Can shared capabilities remain in `packages/` and project-specific truth and composition remain local to the app?                                      |
| Risk and rights       | Can sensitive data, unsupported integrations, security obligations, and licensing constraints be removed, simulated, isolated, or explicitly accepted? |

Record one human-owned disposition before migration:

- **Direct fit:** the project can adopt the current contract without changing its truth or core behavior.
- **Migratable:** the project fits after bounded product, dependency, or structural changes documented in a migration plan.
- **Reference only:** the history is useful, but the project should remain an archive or input to a newly framed project.
- **Do not admit:** the project conflicts with the lab's purpose, cannot preserve evidence or rights, or would force the baseline around a one-off system.

The coding partner writes the assessment to `docs/import-assessments/{project-slug}.md`. It must contain the source path and revision, inventory, destination mapping, gaps, risks, proposed disposition, migration cost, behavior-preservation checks, and required human decision.

The coding partner recommends a disposition but does not make the final admission decision. No active app or architecture exception is created until the human owner accepts the disposition in the repository-wide decision log.

## 3. Map an accepted project into the lab contract

For a direct-fit or migratable project, the coding partner creates a canonical app scaffold from the Product Lab root. Use product inputs recovered from the source; leave an input missing when it cannot be recovered without invention.

```bash
pnpm create:product project-slug \
  --name "Project name" \
  --customer "Recovered customer or audience" \
  --problem "Recovered problem or unmet need" \
  --hypothesis "Recovered or explicitly supplied hypothesis"
```

If any initiation input is absent, omit its flag. The generator will preserve it as missing. The coding partner then maps source material deliberately:

| Source concept                               | Product Lab destination                              |
| -------------------------------------------- | ---------------------------------------------------- |
| Customer, problem, outcome, scope            | `product/brief.md`                                   |
| Research and source material                 | `product/evidence/evidence-log.md`                   |
| Unproven beliefs and inferred context        | `product/assumptions.md`                             |
| Existing and alternative solution directions | `product/solution/solution-options.md`               |
| Product requirements and exclusions          | `product/solution/requirements.md`                   |
| Journey, interaction model, and expression   | `product/design/experience-direction.md`             |
| Historical and migration decisions           | `product/decisions/decision-log.md`                  |
| Research intent and prior findings           | `product/validation/`                                |
| Working prototype                            | App-local application code                           |
| Demonstrably reusable code                   | `packages/`, only after consumer and boundary review |

Preserve source dates, attribution, uncertainty, and historical decision status. Do not relabel assumptions as evidence or retroactively imply that the current Product Lab gates were completed.

For an imported app, also create:

- `product/import/assessment.md` — the accepted fit assessment and disposition;
- `product/import/source-map.md` — source paths or revisions mapped to their Product Lab destinations, including anything intentionally omitted.

## 4. Migrate the working prototype

The coding partner migrates rather than blindly copies the source:

1. copy the customer-facing application code and assets needed by the accepted journey into `apps/{project-slug}`;
2. reconcile the source package manifest with the generated app instead of replacing the monorepo package contract wholesale;
3. convert internal source aliases and shared dependencies to app-local code or approved Product Lab packages;
4. exclude `.git`, dependency folders, generated output, local caches, secrets, personal data, and unapproved infrastructure;
5. keep product-specific UI, domain logic, content, and visual identity inside the app;
6. preserve or reconstruct tests for the central behavior;
7. update the app's run command, project manifest, README, and decision record to reflect its actual migrated state.

Bring over the smallest coherent customer journey first. For every removed or replaced dependency, integration, or infrastructure layer:

1. identify its current consumer and customer-visible behavior;
2. decide whether to retain, simulate, replace, or remove it;
3. record any behavior or fidelity loss;
4. verify the run command and central journey;
5. apply current project validation and proportionate code checks.

Do not create a compatibility layer merely to preserve a legacy architecture. If the experience cannot conform without material harm, return to the disposition decision.

## 5. Complete the admission review

An imported project is ready to become an active Product Lab app only when:

- its disposition and migration boundaries have human approval;
- project truth is traceable and unsupported claims remain labeled;
- the active solution and requirements can be distinguished from historical alternatives;
- the prototype's central journey runs or its non-running status is explicit;
- architecture deviations, accepted risks, and owners are recorded;
- `pnpm validate:projects` and relevant project checks pass.

The coding partner must also run, as applicable:

```bash
pnpm install
pnpm --filter project-slug lint
pnpm --filter project-slug typecheck
pnpm --filter project-slug build
pnpm validate:projects
```

It should launch the migrated project, exercise the central journey against the behavior-preservation checks, and report differences. A successful build alone does not prove a successful import.

After admission, the project follows the same lifecycle, propagation rules, and human decision authority as a generated project. Its history remains history; conformance does not mean rewriting the past.

The final handoff must identify what was imported, transformed, omitted, simulated, or deferred; whether the solution runs as expected; remaining architecture exceptions; and the next Product Lab gate.
