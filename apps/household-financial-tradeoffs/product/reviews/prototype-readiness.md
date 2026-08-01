# Prototype implementation review

- **Status:** Ready for human review
- **Review date:** 2026-07-14
- **Artifact:** Coversheet at `/`; participant prototype at `/prototype`
- **Requirements:** R-001 through R-014
- **Accepted direction:** D-004
- **Review methods:** Independent design critique and implementation-stage accessibility review

## Overall judgment

**Proceed to human prototype review, with manual accessibility verification still required before customer research.**

The implementation expresses the accepted Scenario Paths value mechanism as interactive software rather than Product Lab process content. The central allocation, balancing, consequence, comparison, revision, reset, assumption, and conversation-note behaviors exist. No unresolved blocker was found through source inspection, deterministic model tests, lint, typecheck, production build, or route smoke checks.

This review does not claim WCAG conformance or customer value. Keyboard-only use, browser zoom/reflow, measured contrast, and representative screen-reader behavior were not exercised with a browser or assistive technology in this environment.

## Strengths to preserve

- The Product Lab coversheet and participant software are separate routes; no process or case-study content appears in the prototype wrapper.
- The fixed plan, required debt floor, fictional household commitments, and balancing decision are visible during allocation rather than hidden in disclosures.
- The software refuses to select the source of reallocated money. The participant explicitly chooses one source or confirms a disclosed split across both.
- Comparison aligns allocations and modeled outcomes on the same horizon, supplements visual magnitude with textual values, and states both sides of each tradeoff.
- Path labels remain descriptive rather than evaluative; no score, recommendation, green success state, or “best” path appears.
- Product-specific allocation, comparison, and conversation patterns remain app-local; only the shared button primitive is reused.

## Findings resolved during review

| Severity | Finding and consequence                                                                                                                                    | Resolution                                                                                                                                      |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Major    | The initial narrow-screen comparison required horizontal scrolling, conflicting with the approved stacked state and risking loss of like-for-like context. | Comparison rows now reflow into a labeled two-column Path A/Path B layout without a horizontal-only task.                                       |
| Major    | The visual comparison headings were hidden from assistive technology, so table cells lacked explicit Path A and Path B relationships.                      | The comparison exposes row and column roles and programmatic Path A/Path B headers; narrow cells also retain visible path labels.               |
| Major    | Revising one saved path could make it identical to the other, leaving a meaningless comparison.                                                            | Revision cannot be applied while both allocations match, and the reason is presented as status text.                                            |
| Moderate | A valid direct-entry change could require capacity from both other priorities but offer no completion route.                                               | The balancing step now offers an explicit, itemized split across both sources when neither can absorb the change alone.                         |
| Moderate | The conversation-note step had no perceivable completion state, making the end of the journey ambiguous.                                                   | A completed-note action requires an observation and question, updates the note heading, announces completion, and focuses the prepared summary. |
| Moderate | Changing stages could leave keyboard and screen-reader focus on an element removed from the document.                                                      | Stage transitions now move focus to the new journey heading without moving focus on initial load.                                               |
| Moderate | Invalid numeric drafts were described in text but did not expose invalid state programmatically.                                                           | Inputs now use `aria-invalid` and include the error in `aria-describedby` only while the error exists.                                          |

## Accessibility review

### Covered through implementation inspection

- semantic header, navigation, main, sections, footer, lists, labels, native inputs, checkboxes, buttons, text area, and dialogs;
- visible focus styling and native keyboard-operable controls;
- input ranges, text errors, preserved last-valid allocation, undo, revision cancellation, and confirmed reset;
- live status for allocation, path, comparison, and note transitions;
- text equivalents for all modeled visual comparisons and no color-only meaning;
- responsive reflow rules, reduced-motion handling, and no timed behavior;
- fictional-data and non-advice boundaries before, during, and after the core task.

### Still requires manual verification

- complete keyboard-only journey in current Chrome, Safari, or Firefox;
- native dialog focus containment, close behavior, and focus return;
- 200% and 400% zoom/reflow with long tradeoff language;
- VoiceOver/Safari or NVDA/Firefox reading order, table navigation, status verbosity, and number-input announcements;
- measured text, focus, control, and graphical contrast;
- touch target behavior and direct numeric entry on a narrow mobile viewport.

These checks are research-readiness requirements, not optional polish. Any critical barrier found must be resolved or explicitly accepted by the human owner in the decision log.

## Residual product and validation risks

- Conditional language and fictional bookends may still be interpreted as implicit advice or universal guidance.
- Rounded deterministic calculations may carry more authority than their educational purpose warrants.
- The three-priority fictional model may be too simple to feel credible to representative participants.
- The balancing interaction may improve comprehension or may feel slower than an automatic allocator; the study should observe rather than assume the answer.
- The coversheet is for Lab orientation only and must not be included in participant tasks or recordings as part of the product experience.

## D-005 review request

The human owner should launch both routes, complete the central journey, and decide whether to:

- accept the prototype for manual accessibility verification and research preparation;
- request targeted implementation revisions;
- reopen D-004 because the software expression changes the accepted product direction;
- pause before investing in participant preparation.

Package requested changes using `docs/requesting-targeted-revisions.md`, with this project as `apps/household-financial-tradeoffs`, the affected route and state, trace to R-001 through R-014 or D-004, preserved strengths, and an observable acceptance check for each item.
