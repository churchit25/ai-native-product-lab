# Scenario Paths experience direction

- **Status:** Accepted
- **Owner:** Repository owner
- **Last updated:** 2026-07-17
- **Selected solution:** Scenario Paths, accepted in D-002
- **Requirements:** R-001 through R-014, accepted in D-003
- **Decision:** D-004 accepted with route-separation and comparison annotations

This specification turns the accepted requirements into the smallest coherent journey worth building. It uses fictional values to define prototype behavior; the values are not customer evidence, financial guidance, or predictions.

## Experience thesis

Help a person reason through a fictional household's competing priorities by making each constraint and consequence inspectable at the moment a choice changes.

The experience should behave as:

- **Causal:** every adjustment answers “if this changes, then what changes—and what does it cost elsewhere?”
- **Bounded:** required obligations, adjustable capacity, floors, ceilings, assumptions, and uncertainty are visible rather than implied.
- **Non-directive:** paths are named by their emphasis and compared on equal terms; no score, ranking, target path, or celebratory state selects an answer.

It deliberately avoids a bank dashboard, budget tracker, spreadsheet, chat advisor, account connection flow, and generic red-versus-green optimization UI.

## Selected journey slice

**Start:** A participant encounters one clearly fictional household with a fixed monthly plan and three competing priorities.

**End:** The participant has created and compared two valid paths, can explain at least one conditional tradeoff and assumption, and has a neutral summary of observations and questions for a later conversation.

The prototype does not collect the participant's finances, recommend a path, save an account, or continue into a comprehensive plan.

## Fictional model contract accepted in D-004

The coded experience should use one internally consistent local seed scenario. Exact copy may be refined before implementation, but changing the financial relationships or bookends requires requirements review.

### Household snapshot

- **Monthly plan capacity:** $1,250 after the scenario's ordinary living expenses
- **Emergency reserve:** $2,400 current; $7,500 illustrative milestone
- **Credit-card balance:** $8,600 at a fixed illustrative 16.9% APR; $350 required monthly minimum
- **Near-term household goal:** $3,600 target; $600 already set aside; 12-month desired timing
- **Comparison horizon:** 12 months, using the same definitions and assumptions for every path

### Allocation bookends

The complete $1,250 must be allocated. The experience displays the required debt minimum as a pinned part of the debt allocation, not as optional money.

| Priority          | Floor | Ceiling | Meaning                                                                                        |
| ----------------- | ----: | ------: | ---------------------------------------------------------------------------------------------- |
| Debt reduction    |  $350 |    $850 | The $350 required minimum cannot be removed; dollars above it are additional reduction.        |
| Emergency reserve |  $100 |    $650 | The fictional household has chosen to preserve at least a modest monthly reserve contribution. |
| Near-term goal    |  $100 |    $600 | The fictional household has chosen to keep the goal active rather than pause it entirely.      |

The emergency and goal floors are scenario commitments, not universal rules. Bookends appear beside the affected control and in the assumptions explanation.

### Consequence rules

After a valid change, deterministic local calculations update:

- estimated months to the emergency milestone with no assumed investment return;
- estimated debt payoff timing and modeled interest under the fixed balance, APR, and payment assumptions;
- estimated months to the near-term goal with no assumed return;
- estimated emergency balance and buffer at the shared 12-month comparison point.

Calculations should avoid false precision in presentation: whole months and rounded whole-dollar amounts are sufficient. Each value is labeled “modeled,” and its assumptions are available in context. Implementation must include calculation tests before the numbers are considered research-ready.

## Application model

### Core objects

- **Household snapshot:** the fictional balances, commitments, goals, and model assumptions
- **Plan capacity:** the fixed monthly amount available across the three priorities
- **Bookend:** a disclosed floor or ceiling that defines a valid allocation
- **Path:** one named allocation and its modeled consequences
- **Tradeoff statement:** a paired conditional explanation of what improves and what is delayed or reduced
- **Comparison:** two paths evaluated using the same horizon, units, and assumptions
- **Conversation note:** participant-selected observations, tensions, assumptions, and questions; never a recommended plan

### Information architecture

Keep Product Lab orientation separate from the software being validated:

- **Project coversheet at `/`:** a concise Lab-owner surface for project status, problem orientation, prototype limitations, and a clear **Launch prototype** action. It is not part of the participant research artifact and must not wrap, interrupt, or appear inside the prototype.
- **Participant software at `/prototype`:** the functional Scenario Paths experience. Research tasks begin here so participants encounter software addressing the customer problem, not a case study about how it was made.

The prototype uses a lightweight application wrapper: a product header with a fictional-scenario label and contextual model access, a compact task-progress indicator, the primary working area, and a restrained disclosure footer. A persistent sidebar is not useful for this PoC because there is one linear task and no credible secondary destinations. Add navigation only when the product itself earns multiple user destinations.

Inside the prototype, use one focused, progressive workspace:

1. **Meet the household** — situation, desired progress, fictional-data boundary, and ordinary-language tension
2. **Shape a path** — fixed capacity, pinned obligations, adjustable allocations, bookends, and live consequences
3. **Save for comparison** — give the valid path a neutral emphasis label or accept a generated descriptive label
4. **Shape another path** — begin from the first path, revise it, and preserve the comparison baseline
5. **Compare the paths** — paired allocations, consequences, tradeoff statements, and shared assumptions
6. **Prepare the conversation** — select observations and write questions; review a neutral summary

A compact progress indicator shows location in the journey. It is wayfinding, not a completion score. Product Lab stage, evidence, requirements, and process content never appear in this wrapper.

## Primary workflow

### Job-to-interaction mapping

Critical job tasks describe proposed customer progress; the interaction tasks below describe how Scenario Paths supports that progress.

| Critical job task | Scenario Paths interaction task                | Product artifact or behavior                                                    | Requirements                             | Outcome       |
| ----------------- | ---------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------- | ------------- |
| CT-001            | Orient to a fixed-capacity fictional situation | Household narrative, snapshot, obligations, and capacity                        | R-001, R-009, R-010                      | O-001, PO-001 |
| CT-002            | Notice priorities and record what matters      | Priority labels, tradeoff observations, and conversation note                   | R-001, R-006, R-008                      | O-001         |
| CT-003            | Inspect assumptions and uncertainty            | Contextual assumption access, bookend explanations, and model details           | R-002, R-007, R-012, R-013               | O-001, PO-001 |
| CT-004            | Create and compare two valid paths             | Fixed-capacity allocation, baseline, alternative, and like-for-like comparison  | R-003, R-004, R-010 through R-012, R-014 | PO-001        |
| CT-005            | Explain what the model can and cannot say      | Conditional language, disclosures, uncertainty labels, and non-ranking behavior | R-002, R-004, R-005, R-013               | PO-001        |
| CT-006            | Prepare for deliberation                       | Neutral observations, tensions, assumptions, and questions                      | R-006, R-008                             | O-001         |
| CT-007            | Formulate useful questions                     | Editable conversation note                                                      | R-006                                    | O-001, PO-001 |

The mapping does not establish that these are the correct or complete job tasks. D-006 and future customer research govern that determination.

### 1. Orient to the fictional situation

Present a short household narrative before the numbers. State that the example is fictional, educational, and unable to identify a best choice. The primary action is **Explore the tradeoffs**; **Review how the model works** exposes assumptions without blocking entry.

The participant should be able to restate the tension before manipulating values (R-009, R-013).

### 2. Build the first path

Show the full $1,250 as three connected allocations. Each priority includes:

- current monthly allocation;
- its floor and ceiling;
- any pinned amount, especially the required debt minimum;
- direct numeric entry plus keyboard-operable adjustment controls;
- its resulting milestone or cost consequence in plain language.

Changing one allocation requires choosing where the corresponding dollars move; the system must never silently invent, discard, or automatically optimize money. A linked adjustment may offer the other two destinations, with the participant retaining control. The update then states both sides, for example: “If $100 more goes to the emergency reserve each month, the reserve milestone arrives sooner; the selected source priority takes longer or costs more under this model.” The actual statement names the affected source and modeled consequence (R-001, R-004, R-007, R-010, R-011).

### 3. Save a valid comparison baseline

**Keep this path** becomes available only when the total and every bookend are valid. The system summarizes the allocation without praise. The saved path remains visible as the baseline and can be replaced deliberately (R-003, R-014).

### 4. Create the alternative

Start from a copy of the first path so orientation is preserved. Prompt the participant to make a meaningful change rather than implying which priority should win. **Compare paths** remains unavailable until at least one allocation differs and the path is valid.

### 5. Compare on equal terms

Compare the two paths using the same 12-month horizon, definitions, units, and assumptions. Present a like-for-like visual comparison with aligned rows for monthly allocations, milestone timing, modeled debt interest, and 12-month emergency buffer. Pair every visual difference with explicit textual language naming what changes and what is given up. Do not require the participant to infer meaning from bar length, position, or color.

Lead with paired conditional statements, then show the aligned supporting values. Use neutral labels based on allocation emphasis, such as “More monthly capacity toward the reserve,” rather than “Safer” or “Best” (R-002 through R-004, R-007, R-012, R-013). The participant—not the software—evaluates the like-for-like evidence and decides what matters.

The participant can return to either path, revise it, reset to the original fictional allocation, or inspect an assumption without losing the other path (R-014).

### 6. Prepare a conversation note

Invite the participant to select observations that mattered, identify an assumption to question, and write one or more questions. The resulting summary separates:

- **What this household appears to prioritize**
- **Tradeoffs noticed in the scenarios**
- **Assumptions worth checking**
- **Questions for a household member or financial professional**

The summary contains no next-best action, recommendation, advisor match, export of personal data, or claim that a choice is suitable (R-006, R-013).

## Content and visual expression

- Use calm, direct, nonjudgmental language: “takes longer under this scenario,” not “falls behind” or “bad choice.”
- Distinguish required, modeled, assumed, and participant-chosen information in words and structure.
- Use an editorial, scenario-led composition with generous reading rhythm rather than dense finance-dashboard chrome.
- Give each priority a recognizable label and optional restrained accent, but never rely on color to communicate status or consequence.
- Prefer typographic comparison, connected allocation controls, and concise explanatory callouts over decorative charts.
- Avoid institutional bank branding, gamification, celebration, warnings that create urgency, and imagery that implies a particular household identity.

Each product can theme shared primitives locally. The interaction and visual DNA described here belongs to this app, not `packages/ui`.

## Shared versus local component decisions

| Pattern                                           | Disposition                                   | Reason                                                                                            |
| ------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Button and basic focus behavior                   | Reuse shared primitive                        | Product-agnostic interaction behavior already exists.                                             |
| Numeric input, disclosure, and progress semantics | Compose from native/shared primitives locally | The semantics are reusable, but the current shared package has not earned broader components yet. |
| Connected allocation editor                       | Create locally                                | Pinned obligations, balanced transfers, and bookends are central to this product's model.         |
| Tradeoff statement                                | Create locally                                | Its paired consequence grammar is specific to the financial learning goal.                        |
| Path comparison and conversation note             | Create locally                                | These compositions express the selected solution and must not standardize other products.         |

Do not expand `packages/ui` during this prototype unless implementation reveals a stable, product-agnostic primitive with a second credible consumer.

## Interaction and system-state model

| Moment or action                     | Trigger                                                                        | State                     | User-visible feedback                                                                                            | Available actions                                  | Persistence or recovery                                      | Priority |
| ------------------------------------ | ------------------------------------------------------------------------------ | ------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------ | -------- |
| Enter scenario                       | Page loads                                                                     | Ready with fictional seed | Household story, disclosure, starting allocation, and model link                                                 | Explore; inspect model                             | Refresh restores the seed scenario                           | Must     |
| Inspect assumptions                  | Open model details                                                             | Expanded                  | Assumptions, formula descriptions, horizon, rounding, and scenario-specific bookends                             | Close; continue                                    | Return focus to opener; allocations remain unchanged         | Must     |
| Adjust allocation                    | Change a valid value                                                           | Changed and balanced      | Remaining dollars and both affected consequences update; changed values are identified                           | Choose source/destination; undo; reset             | Preserve current path in local component state               | Must     |
| Reach a bookend                      | Attempt or arrive at floor/ceiling                                             | Boundary                  | Control stops at the value and explains the specific constraint and whether it is required or scenario-chosen    | Adjust another priority; direct entry within range | Preserve the last valid allocation; focus stays with control | Must     |
| Enter an invalid amount              | Direct value is empty, malformed, beyond a bookend, or makes the total invalid | Invalid draft             | Inline error names the valid range and explains that no consequences update until corrected                      | Correct; escape to last valid value                | Keep draft visible; Escape or blur restores last valid value | Must     |
| Recalculate                          | Valid balanced change completes                                                | Updated                   | Values and one paired tradeoff statement change together                                                         | Continue; inspect assumptions; undo                | Deterministic and immediate; no loading state                | Must     |
| Calculation cannot resolve           | Seed data or local logic is inconsistent                                       | Model unavailable         | Do not show partial financial output; explain that the scenario cannot be calculated                             | Reset scenario                                     | Restore known seed state; log only in development            | Must     |
| Keep first path                      | Valid path selected                                                            | Baseline saved            | Neutral confirmation and persistent baseline summary                                                             | Build alternative; replace baseline                | Baseline persists only for the current browser session       | Must     |
| Compare too early                    | Second path matches baseline or is invalid                                     | Not ready                 | Explain that a valid, materially different allocation is needed                                                  | Change allocation; return to baseline              | Preserve both current work and baseline                      | Must     |
| Compare paths                        | Two valid paths differ                                                         | Comparison ready          | Equal-horizon paired tradeoffs and supporting modeled values                                                     | Revise either; reset; prepare conversation         | Preserve both paths while navigating within the experience   | Must     |
| Revise a saved path                  | Choose a path from comparison                                                  | Editing saved path        | Clearly identify which path is being edited and which remains the comparison                                     | Apply valid revision; cancel                       | Cancel restores the saved version                            | Must     |
| Reset                                | Choose reset                                                                   | Confirmation boundary     | State exactly whether the current path or both paths will reset                                                  | Confirm; cancel                                    | Reset to fictional seed; focus moves to orientation heading  | Must     |
| Prepare note                         | Enter final step                                                               | Partial or complete note  | Selected observations, assumptions, and questions appear in separate sections                                    | Add, remove, edit; return to compare               | Session-only; preserve while moving between compare and note | Must     |
| Finish note                          | Review summary                                                                 | Complete                  | Educational/non-advice boundary and neutral summary                                                              | Revise; copy text if implemented                   | Copy success or failure is announced; no server save         | Should   |
| Use narrow viewport or zoom          | Layout width reduces                                                           | Stacked                   | Paths remain separately labeled; comparison order and values stay aligned                                        | All core actions                                   | No loss of content or horizontal-only interaction            | Must     |
| Use keyboard or assistive technology | Navigate or change controls                                                    | Operable and announced    | Labels include value, unit, floor/ceiling, pinned amount, and affected result; updates use concise announcements | All core actions                                   | Focus remains predictable; no focus jump on recalculation    | Must     |
| Prefer reduced motion                | System preference set                                                          | Reduced motion            | Allocation and result changes occur without animated movement                                                    | All core actions                                   | Preference respected for session                             | Must     |

## Cross-flow consistency rules

- The fixed total, units, horizon, and bookends never change between paths.
- Required debt payments are always visually and programmatically distinct from discretionary extra debt reduction.
- Every consequential number has a nearby assumption path and a text equivalent.
- Dynamic updates identify what changed without repeatedly announcing the entire comparison.
- Undo affects the last allocation transfer; reset has a broader, explicitly confirmed scope.
- No state uses a green success treatment, red failure treatment, score, rank, or default selection to imply financial quality.

## Deliberate deferrals and residual risks

- **No authentication, account data, persistence, collaboration, network request, AI generation, or offline synchronization:** none is required to test the learning question.
- **No participant-created household:** A-003 remains deferred; all states use the fictional seed.
- **No automated recommendation or advisor handoff:** excluded by scope.
- **Residual advice risk:** conditional explanations and bookends may still appear authoritative. D-004 accepts this as a validation risk; the planned tasks test it directly.
- **Residual model risk:** the proposed illustrative values and formulas require implementation tests and human review before customer research.

## D-004 review record

1. This journey makes the approved problem testable without becoming a dashboard or advisor: **yes**.
2. The fictional household and allocation bookends are credible enough for the architecture PoC: **yes**.
3. The paired “if this, then that” interaction offers a useful point of view while preserving the non-recommendation boundary: **yes**.
4. No defined state or calculation should be removed before the first implementation: **confirmed**.
5. The experience direction is sufficiently bounded to authorize implementation: **yes**.

D-004 also requires a separate project coversheet and participant prototype, a software-like application wrapper, and visual plus textual like-for-like comparison. These annotations are incorporated above.
