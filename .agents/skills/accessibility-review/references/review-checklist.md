# Accessibility review checklist

Use the latest applicable project standard. W3C encourages use of the latest WCAG 2 version; the Product Lab default is WCAG 2.2 unless project, legal, or platform requirements specify otherwise.

Authoritative references:

- [W3C WCAG overview and current standards](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Keyboard interface practices](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)

## Perceivable

- Semantic headings, regions, lists, tables, and reading order
- Text alternatives and accessible names for meaningful non-text content
- Text and non-text contrast; information not conveyed by color alone
- Zoom, text resize, reflow, orientation, spacing, and responsive behavior
- Captions, transcripts, and media alternatives when applicable

## Operable

- Complete keyboard access with logical, visible focus
- No keyboard trap; predictable focus placement after dynamic changes
- Adequate target size and alternatives to complex gestures
- Pause, stop, extend, or avoid time limits and motion where required
- Established keyboard models for composite widgets

## Understandable

- Clear labels, instructions, required indicators, and consequences
- Errors identified in text with correction guidance and preserved input
- Consistent navigation and naming
- Confirmation or recovery for consequential submissions and destructive actions

## Robust and compatible

- Prefer native elements and semantics
- Ensure roles, accessible names, values, states, and relationships are exposed
- Announce status and error updates without disruptive focus changes
- Test representative browser, device, and assistive-technology combinations

## Evidence discipline

Record:

- tasks and states tested
- tools, browsers, inputs, and assistive technologies used
- automated versus manual coverage
- findings not verified and why
- project-specific exceptions or accepted risks
