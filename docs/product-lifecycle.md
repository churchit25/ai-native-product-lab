# Product lifecycle

Product Lab projects move from a grounded opportunity to a functional validation prototype. The stages create decision points, not a requirement to produce every possible product artifact.

Existing projects must complete the destination-fit assessment in `docs/importing-existing-projects.md` before entering this lifecycle as active apps. Admission preserves source truth and history; it does not retroactively claim that earlier work passed current gates.

## Initiation gate

Product work begins with human-provided inputs, not an agent-generated solution. Before solution generation, the human owner must provide at least:

- the initial customer or intended audience;
- the problem or unmet need they want to investigate;
- the initial hypothesis or belief worth exploring.

These inputs may be incomplete or wrong. The Product Lab should help clarify them, identify research questions, expose assumptions, and gather evidence collaboratively. It must not fill missing inputs with invented context or jump directly to a product concept.

## 1. Frame the opportunity

Establish the target customer, human-provided problem articulation, available source material and evidence, assumptions, proposed customer job, critical job tasks, intended outcome, and initial scope.

Minimum artifacts:

- `product/brief.md`
- `product/assumptions.md`
- `product/evidence/evidence-log.md`

Local, non-sensitive source artifacts may be stored under `product/evidence/sources/`. External or restricted artifacts remain in their governed system and are referenced from the evidence log. The existence of a source does not make every statement in it evidence; record the specific attributable signal, provenance, interpretation, and limitation.

Ready to continue when:

- the problem and audience are specific enough to investigate;
- observed evidence, interpretation, and assumptions are distinguishable;
- evidence gaps and risky assumptions are visible;
- the proposed job and solution-independent critical tasks are specific enough to reject unrelated solution forms;
- the intended outcome is stated without prescribing a feature;
- a human accepts the job, critical-task model, and outcome as the basis for solution exploration.

Weak evidence does not automatically stop a project. It changes the learning objective and should reduce the cost and fidelity of the next expression.

## 2. Generate and select a solution direction

Generate materially different ways to address the need before committing to a product form. A dashboard, guided workflow, simulator, marketplace, planning surface, conversational tool, visualization, or other form is a consequence of the problem—not a default template.

Minimum artifacts:

- `product/solution/solution-options.md`
- `product/solution/requirements.md`
- `product/decisions/decision-log.md`

Ready to continue when:

- alternatives and their tradeoffs have been considered;
- the selected direction traces to an accepted customer job, critical tasks, customer need, and target outcome;
- requirements identify what the prototype must make possible or believable;
- exclusions constrain the prototype;
- the riskiest assumptions remain visible;
- a human accepts the prototype direction in the decision log;
- direction-specific requirements trace back to the core problem, customer job, critical tasks, intended outcome, evidence or explicit assumptions, and accepted scope;
- a human reviews and accepts those requirements before detailed experience design or implementation begins.

The requirements review is a distinct gate. Selecting a direction does not authorize implementation by itself.

## 3. Define the experience and validation target

Translate the selected direction into a product-specific journey, interaction model, brand expression, and learning plan. Keep critical job tasks distinct from solution-specific interaction tasks.

Minimum artifacts:

- `product/design/experience-direction.md`
- `product/validation/validation-plan.md`

Ready to build when:

- the primary journey and user starting point fit the problem;
- the experience has a product-specific information and interaction model;
- the visual and content direction reflects the audience and context;
- the prototype fidelity is sufficient to answer the validation question;
- critical accessibility constraints are known;
- success, failure, and ambiguous signals are defined.
- job-framing questions and solution-mechanism questions are distinguishable.

## 4. Build the functional prototype

Build the smallest coherent experience that can support the intended learning. Use realistic seed data and local deterministic behavior unless the hypothesis requires an approved integration.

The prototype should not include production infrastructure by default. It should include enough real interaction, system states, and content to make the central value proposition credible.

Package implementation feedback through `docs/requesting-targeted-revisions.md`. Local refinements may remain within the current gate; changes to requirements, journey, scope, data, integrations, or architecture must reopen the appropriate human decision before implementation.

Ready to validate when:

- the core journey functions end to end;
- consequential behavior traces to a requirement and intended outcome;
- empty, loading, error, success, and recovery states are covered in proportion to the test;
- critical critique and accessibility findings are resolved or accepted by a human;
- known prototype limitations will not invalidate the research.

## 5. Validate and learn

Run research with the intended audience, record observations separately from interpretations, and decide what the evidence changes.

Minimum artifacts:

- `product/validation/findings.md`
- `product/decisions/decision-log.md`

Possible outcomes include iterate, reframe, increase fidelity, change the solution direction, pause, or stop. Continuing to build is not the default measure of progress.

Findings should state which layer changed: the problem articulation, customer job, critical tasks, solution mechanism, implementation, or none. Evidence that changes an accepted job, critical task, or governing outcome reopens the opportunity decision without rewriting historical decisions.

## 6. Graduate when justified

A validated project may leave the Product Lab when its learning decision, ownership, and next independent plan justify a standalone project. Follow `docs/graduating-projects.md` to assess readiness, export only the required product and code, remove monorepo coupling, verify independence, and retain an honest Lab record.

Graduation is not required for a successful experiment and does not imply production readiness. A human approves the graduation decision and any later production architecture.

## Communicating project state

Each project uses `product/README.md` as its canonical index and status summary. It should point to source artifacts rather than duplicate their contents.

When reporting project state, communicate:

1. current lifecycle stage;
2. human-provided initiation inputs and whether each is sufficiently clear;
3. available primary and secondary evidence;
4. consequential assumptions and gaps;
5. artifacts that are draft, ready, accepted, or not started;
6. unresolved human decisions;
7. prototype and validation status;
8. the next learning step.

This summary is an orientation and readiness check, not evidence or product truth by itself.

## Propagating architecture improvements

When the Product Lab project contract changes, update the canonical template and every existing generated project governed by the change. Update deterministic validation when the contract can be checked mechanically.

If an existing project's history, evidence, decision record, or working behavior would be harmed, report the impact and proposed migration or exception before changing that project. Architecture changes may not silently rewrite project truth.
