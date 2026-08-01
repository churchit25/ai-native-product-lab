# Evidence Model

## Inputs, sources, signals, and interpretation

The human-provided customer, problem articulation, and initial hypothesis are initiation inputs. They are necessary to begin discovery but are not automatically customer evidence.

Evidence can originate in interviews, observations, analytics, support records, links, PDFs, spreadsheets, images, transcripts, exports, or other artifacts. Keep four layers distinct:

1. **Source artifact:** the file, link, dataset, session, or publication.
2. **Attributable signal:** what was directly observed, reported, or measured.
3. **Interpretation:** what the team thinks that signal may mean.
4. **Decision or assumption update:** what a human decides to change, retain, or investigate.

Each project keeps its canonical source register and signal inventory in `product/evidence/evidence-log.md`. Non-sensitive, legally retainable artifacts may live in `product/evidence/sources/`. Governed cloud documents, large data, licensed material, or sensitive research should remain in their source system and be referenced by a stable URL or identifier with access conditions. Do not commit secrets, credentials, unnecessary personal data, or restricted content.

Evidence should trace to the problem articulation, proposed customer job (`J-*`), critical job tasks (`CT-*`), intended outcomes (`O-*`), or contradictions. The existence of a source artifact does not establish a claim.

The Product Lab uses evidence and outcome traceability to prevent teams from building against weak or ambiguous problem framing.

## Shared model elements

- evidence type
- evidence strength
- insight signal
- assumption map
- evidence-to-outcomes map
- scope guardrail
- deviation alert

Each generated project receives an evidence log and assumptions register under `product/`. The `problem-opportunity-framing` skill provides the reusable method; project evidence remains local truth rather than a runtime package.
