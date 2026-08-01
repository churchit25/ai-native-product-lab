# Solution options

- **Status:** Accepted
- **Owner:** Repository owner
- **Last updated:** 2026-07-17

## Framing

- **Customer need:** Understand how competing household priorities affect one another without being handed an unexplained answer
- **Proposed customer job:** J-001 — understand what advancing one priority changes or delays elsewhere so the household can deliberate without surrendering judgment
- **Critical tasks in scope:** CT-001 through CT-007; sequence and importance remain synthetic assumptions
- **Target outcome:** Recognize consequences, uncertainty, and questions worth discussing before making a financial choice
- **Evidence informing solution generation:** None; SC-001 through SC-003 are synthetic context only
- **Riskiest assumptions:** A-001, A-002, A-004, A-006
- **Current alternatives:** Rules of thumb, disconnected calculators, spreadsheets, informal advice, professional advice, and delay

## Option 1: Scenario Paths

- **Product form:** Interactive scenario simulator
- **Core value mechanism:** Makes the consequences of allocating limited monthly capacity among three competing priorities visible over time
- **User starting point:** A fictional household snapshot with adjustable goals, balances, and monthly capacity
- **Core objects:** Household snapshot, priorities, allocation choices, assumptions, scenario paths, milestones, uncertainty notes
- **Primary journey:** Understand the starting situation, create or adjust several allocation paths, compare how milestones and resilience change, then capture questions and preferences
- **What it must make believable:** Changing an allocation produces understandable, internally consistent consequences without implying a forecast or recommended answer
- **Advantages:** Directly tests whether scenario comparison improves tradeoff comprehension; supports rich interaction and visible causal relationships
- **Risks:** Can create false precision, resemble personalized advice, overemphasize numeric optimization, or overwhelm people with controls
- **Data dependency:** Deterministic local scenario model using fictional values and disclosed assumptions
- **Learning value:** Highest for A-002, A-004, and A-006
- **Job-task coverage:** Strong for CT-001, CT-003 through CT-005, and CT-007; partial for CT-002 and CT-006 because it supports reflection but not full multi-person deliberation
- **Prototype expression:** Coded front end; the relationship between choices and consequences must function

## Option 2: Tradeoff Stories

- **Product form:** Guided, branching decision narrative
- **Core value mechanism:** Reveals consequences progressively through relatable household moments rather than a configurable model
- **User starting point:** Select one fictional household story that resembles the type of decision they want to understand
- **Core objects:** Household story, decision moments, competing considerations, consequence reveals, reflection prompts
- **Primary journey:** Enter a situation, make a small number of meaningful choices, see near-term and later consequences unfold, then reflect on what mattered
- **What it must make believable:** The story helps someone understand tradeoffs without presenting the scripted outcome as a prediction
- **Advantages:** Lower numerical burden, emotionally legible, easier to disclose as illustrative, potentially more accessible to varied financial literacy
- **Risks:** May feel simplistic, paternalistic, or too distant from the participant's situation; branching content could encode hidden recommendations
- **Data dependency:** Curated fictional narratives and deterministic branches
- **Learning value:** Strong for A-004, A-005, and A-007; weaker for testing self-directed comparison
- **Job-task coverage:** Strong for CT-001, CT-004, and CT-005; partial for CT-002 and CT-007; weak for CT-003 and CT-006 because assumptions and live deliberation are less central
- **Prototype expression:** Coded or clickable guided journey; branching and consequence reveal must be credible

## Option 3: Conversation Canvas

- **Product form:** Structured deliberation and conversation-preparation workspace
- **Core value mechanism:** Helps a household articulate priorities, uncertainties, tensions, and questions without calculating an answer
- **User starting point:** Identify the decision they are preparing to discuss and the people involved
- **Core objects:** Priorities, concerns, non-negotiables, unknowns, tradeoff statements, question set, conversation summary
- **Primary journey:** Surface individual priorities, compare tensions, identify missing information, and produce a neutral conversation brief
- **What it must make believable:** The structure leads to a clearer and more balanced conversation than an unstructured list or generic worksheet
- **Advantages:** Safest advice boundary; includes household dynamics; emphasizes judgment and questions over optimization
- **Risks:** May not make financial consequences concrete enough to satisfy the hypothesis; could feel like a form or facilitation worksheet rather than a product
- **Data dependency:** None beyond local fictional or user-entered text
- **Learning value:** Strong for conversation readiness and A-005; weak for A-002 unless paired with scenario content
- **Job-task coverage:** Strong for CT-002, CT-003, CT-006, and CT-007; partial for CT-001 and CT-005; weak for CT-004 because it does not make modeled financial consequences concrete
- **Prototype expression:** Coded front end or credible clickable workflow; the output summary must feel useful

## Comparison

| Criterion                            | Scenario Paths               | Tradeoff Stories               | Conversation Canvas                                |
| ------------------------------------ | ---------------------------- | ------------------------------ | -------------------------------------------------- |
| Makes consequences concrete          | Strong                       | Moderate                       | Weak                                               |
| Supports household reflection        | Moderate                     | Moderate                       | Strong                                             |
| Avoids advice-like behavior          | Highest risk                 | Moderate risk                  | Lowest risk                                        |
| Tests the stated scenario hypothesis | Strongest                    | Partial                        | Partial                                            |
| Distinctive product interaction      | Manipulate and compare paths | Choose and reveal consequences | Articulate and reconcile priorities                |
| Prototype complexity                 | Medium                       | Medium                         | Low                                                |
| Main interpretation risk             | False precision              | Script mistaken for prediction | Usefulness overstated without consequence modeling |

## Job-task comparison

| Critical job task                                    | Scenario Paths          | Tradeoff Stories          | Conversation Canvas      |
| ---------------------------------------------------- | ----------------------- | ------------------------- | ------------------------ |
| CT-001 Recognize the situation and constraints       | Strong                  | Strong                    | Partial                  |
| CT-002 Identify priorities and criteria              | Partial                 | Partial                   | Strong                   |
| CT-003 Establish assumptions and unknowns            | Strong                  | Weak                      | Strong                   |
| CT-004 Compare credible alternatives                 | Strong                  | Strong                    | Weak                     |
| CT-005 Interpret without mistaking output for advice | Strong but highest risk | Strong with moderate risk | Partial with lowest risk |
| CT-006 Deliberate with others                        | Partial                 | Weak                      | Strong                   |
| CT-007 Formulate questions or a next step            | Strong                  | Partial                   | Strong                   |

This comparison is an architectural backfill from synthetic framing, not customer evidence. Human acceptance of J-001 and the proposed task prioritization is pending D-006.

## Human decision

- **Selected direction:** Option 1, Scenario Paths
- **Retained boundary from Option 3:** End with a lightweight, neutral summary of priorities, tensions, assumptions, and questions; do not add the complete Conversation Canvas workflow
- **Rationale:** Scenario Paths most directly tests whether disclosed scenarios improve tradeoff understanding. The narrow conversation summary gives the exploration a useful endpoint without ranking a path or turning the PoC into two products.
- **Accepted tradeoff:** Greater responsibility to explain assumptions, uncertainty, model limitations, and the absence of personalized advice
- **Decision log ID:** D-002 — accepted 2026-07-14

The selected direction prioritizes functional consequence comprehension through CT-001, CT-003 through CT-005, and CT-007. It gives lighter support to explicit criteria-setting and multi-person deliberation in CT-002 and CT-006. D-006 will determine whether that prioritization remains an acceptable interpretation of the proposed job.

Direction selection does not authorize experience design or implementation. Direction-specific requirements require separate human approval in D-003.
