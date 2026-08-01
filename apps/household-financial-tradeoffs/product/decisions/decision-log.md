# Product decision log

Agents and coding partners prepare options and implement accepted direction. Humans accept consequential product decisions.

## D-001: Accept the synthetic opportunity for Product Lab evaluation

- **Status:** Accepted
- **Human owner:** Repository owner
- **Date:** 2026-07-14
- **Context:** The immediate objective is to evaluate the Product Lab's frameworks, artifact quality, traceability, handoffs, and ability to produce a functional validation prototype. It is not to establish the historical or market efficacy of the financial-guidance opportunity.
- **Decision:** “The human owner accepts this synthetic opportunity as sufficiently bounded for solution exploration so the Product Lab architecture can be evaluated. This acceptance is not customer evidence or market validation.”
- **Rationale:** Requiring a complete discovery study before exercising the factory would prevent evaluation of the factory. Explicitly limiting the claim allows the workflow to proceed without manufacturing evidence.
- **Evidence and assumption IDs:** SC-001, SC-002, SC-003; A-001 through A-008 remain unproven
- **Tradeoffs and accepted risks:** Solution work may be coherent against a synthetic framing while still addressing a weak, mischaracterized, or unimportant real-world problem.
- **Follow-up:** Generate materially different solution directions and stop for human review before detailed experience design or implementation.

## D-002: Select the prototype direction

- **Status:** Accepted
- **Human owner:** Repository owner
- **Date:** 2026-07-14
- **Context:** Three materially different directions are documented in `solution/solution-options.md`. Each addresses the synthetic outcome through a different value mechanism and carries a different advice, comprehension, and usefulness risk.
- **Options considered:** Scenario Paths; Tradeoff Stories; Conversation Canvas
- **Proposed recommendation:** Scenario Paths, borrowing a lightweight neutral conversation summary from Conversation Canvas
- **Decision:** Proceed with Scenario Paths. End with a concise summary of priorities, tensions, assumptions, and questions; do not add the full Conversation Canvas workflow.
- **Rationale:** Scenario Paths most directly exercises whether clearly disclosed scenarios can make consequences concrete. A narrow conversation summary prevents the experience from ending in an implied recommendation while avoiding the scope of a second product.
- **Evidence and assumption IDs:** No customer evidence; SC-001 through SC-003; A-001, A-002, A-004, A-005, A-006
- **Requirements affected:** R-001 through R-008
- **Tradeoffs and accepted risks:** The direction carries the highest false-precision and advice-perception risk. It requires deterministic, transparent assumptions and must not rank, recommend, predict, or guarantee a path.
- **Follow-up:** Complete and review direction-specific requirements in D-003 before experience design or implementation.

## D-003: Approve Scenario Paths prototype requirements

- **Status:** Accepted
- **Human owner:** Repository owner
- **Date:** 2026-07-14
- **Accepted direction:** Scenario Paths, D-002
- **Core problem:** Generic guidance does not make competing financial consequences concrete; personalization can create trust and advice-boundary concerns.
- **Intended outcome:** Help a household understand interactions, assumptions, uncertainty, and questions for an informed conversation without receiving a personalized recommendation.
- **Requirements reviewed:** R-001 through R-014
- **Decision:** Accept R-001 through R-014 and the coded-front-end fidelity boundaries with two adjustments: R-004 must express a balanced “if this, then that” point of view about consequences rather than merely withholding a recommendation; R-010 must separate mandatory obligations from flexible capacity and enforce disclosed floors and ceilings so an allocation cannot bypass a realistic minimum.
- **Traceability assessment:** The accepted requirements map to CP-001, CP-002, or O-001 and label their synthetic context or assumptions. R-004 makes the value mechanism explicit without ranking paths. R-010 makes the model internally credible without treating a required payment as a discretionary choice. No requirement authorizes real financial data, optimization, product sales, prediction, or personalized advice.
- **Tradeoffs and accepted risks:** Conditional consequence language may still be interpreted as implicit advice, and fictional bookends may appear authoritative. The prototype must expose the assumptions and scenario-specific nature of both, and validation must test those interpretations directly.
- **Follow-up:** Define the journey, calculation boundaries, interaction states, accessibility constraints, and direction-specific validation target. Stop for D-004 before implementation.

## D-004: Approve the Scenario Paths experience and validation target

- **Status:** Accepted
- **Human owner:** Repository owner
- **Date:** 2026-07-14
- **Accepted inputs:** Scenario Paths in D-002; R-001 through R-014 and fidelity boundaries in D-003
- **Artifacts reviewed:** `design/experience-direction.md`; `validation/validation-plan.md`
- **Decision:** Accept the proposed experience, model, states, calculations, and validation target. Keep the Product Lab coversheet separate from the participant-facing prototype; launch the prototype from the coversheet. Make the prototype behave and read like customer-facing software, with an appropriate application wrapper and no case-study or Lab-process content. In comparison, align visual and textual consequences so participants can evaluate like-for-like and decide what matters.
- **Accepted direction:** Build one progressive fictional-household journey: orient to the tension, create a valid allocation path within disclosed bookends, create an alternative, compare paired “if this, then that” consequences on equal terms, and prepare a neutral conversation note.
- **Accepted model:** Use a fixed $1,250 monthly plan, a pinned $350 required debt minimum, disclosed scenario-specific floors and ceilings, deterministic local calculations, rounded modeled consequences, and a shared 12-month comparison horizon. Treat emergency and goal floors as fictional household commitments rather than universal guidance.
- **Accepted validation target:** Test whether representative household decision-makers can compare two paths, explain a balanced conditional tradeoff, understand the bookends and a material assumption, distinguish the output from prediction or advice, and prepare a useful question.
- **Traceability assessment:** The journey and state model cover R-001 through R-014. Product-specific allocation, tradeoff, comparison, and conversation patterns remain local to the app. Production infrastructure and participant financial data remain excluded.
- **Review record:** The human owner answered yes to journey fit, model credibility, conditional-tradeoff value, and implementation readiness; no defined state or calculation should be removed before the first build.
- **Tradeoffs and accepted risks:** The main residual risks are implicit-advice perception, unjustified authority attached to fictional bookends, false precision in modeled results, and a scenario too simplified to produce credible reasoning. These remain explicit validation targets.
- **Follow-up:** Implement the smallest coherent prototype, then run an independent design critique and implementation-stage accessibility review before declaring it ready for research.

## D-005: Approve the functional prototype for research preparation

- **Status:** Proposed
- **Human owner:** Repository owner
- **Date:** 2026-07-14
- **Accepted inputs:** D-004 experience and validation direction; R-001 through R-014
- **Artifact:** Coversheet at `/`; participant-facing Scenario Paths software at `/prototype`; implementation review at `reviews/prototype-readiness.md`
- **Implementation readout:** The fixed-capacity allocation, disclosed bookends, explicit balancing, deterministic consequence updates, two-path comparison, visual and textual tradeoffs, revision and reset, model details, and conversation note function in the prototype. Model tests, lint, typecheck, production build, and route checks pass.
- **Review readout:** Independent critique and source-level accessibility review found no unresolved blocker after responsive comparison, table semantics, distinct-path, combined-balance, completion, focus, and error-state corrections. Manual browser, keyboard, zoom, contrast, and assistive-technology checks remain required before customer research.
- **Decision:** Unresolved
- **Review questions:** Does the prototype behave like credible customer-facing software? Does the separated coversheet provide the right Lab launch context without leaking into the research artifact? Is the allocation-to-comparison journey clear and useful enough to proceed to manual accessibility verification and research preparation? What targeted revisions, if any, are required first?
- **Tradeoffs and accepted risks:** Pending human review. Product risks remain advice perception, fictional-bookend authority, false precision, and scenario simplicity.
- **Follow-up:** Do not recruit participants until D-005 and the remaining manual research-readiness checks are resolved.

## D-006: Accept the backfilled customer job and critical-task model

- **Status:** Proposed — awaiting human review
- **Human owner:** Repository owner
- **Date proposed:** 2026-07-17
- **Human-provided problem:** Generic guidance may obscure the consequences of competing choices, while greater personalization may introduce trust, authority, data-use, and advice-boundary concerns.
- **Proposed customer job:** J-001
- **Proposed critical tasks:** CT-001 through CT-007
- **Evidence, gap, and assumption IDs:** No customer evidence; SC-001 through SC-003; EG-001 through EG-010; A-001 through A-008
- **Proposed decision:** Accept J-001 and CT-001 through CT-007 as synthetic framing for customer-job validation, and confirm that Scenario Paths may continue to prioritize CT-001, CT-003 through CT-005, and CT-007 while offering bounded support for CT-002 and CT-006.
- **Rationale:** The backfilled model makes the existing problem-to-solution thread explicit without claiming that the job or task sequence is validated. It also identifies where Scenario Paths is intentionally weaker than Conversation Canvas.
- **Traceability assessment:** J-001 and CT-\* now connect the brief, synthetic inputs, assumptions, solution-option comparison, accepted requirements, experience behavior, and validation layers. D-001 through D-004 remain historical decisions made before these identifiers existed.
- **Tradeoffs and accepted risks:** The task sequence, segment, switching forces, importance, and completeness remain unevidenced. Acceptance would authorize research against the framing, not validate it or retroactively strengthen prior evidence.
- **Decision effect:** If accepted, D-002 through D-004 remain in force. If revised materially, reopen the affected opportunity, direction, requirements, or experience decision before further implementation or recruitment.
