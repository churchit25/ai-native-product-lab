# Operating Model

## Core rule

Human-provided problem articulation and evidence inform the customer job. The accepted job and outcomes constrain scope. Agents apply role-based critique. Skills provide reusable methods. Human-validated decisions govern what gets built.

## Product Lab rhythm

Problem input + source artifacts + signals -> opportunity and JTBD framing -> evidence review -> human acceptance -> solution options -> smallest useful build -> job and solution validation -> learning loop

## Separation of concerns

- Shared system logic lives in `packages/`.
- Product truth lives in `apps/{product-name}/product/`.
- Templates live in `templates/`.
- Legacy template-era material is preserved for reuse and reference.

Within the shared system:

- `.github/agents` defines the four operational coordination roles.
- `.agents/skills` defines the complete reusable product lifecycle: opportunity framing, prototype strategy, experience design, state coverage, critique, accessibility review, and validation learning.
- App-level product artifacts preserve evidence, assumptions, human tradeoff calls, validation plans, and learning.
- App-level `product/evidence/sources/` directories may preserve non-sensitive local source artifacts; the evidence log remains the canonical interpreted register and may also reference governed external sources.
- `templates/product-app` defines their canonical starting structure without turning Markdown templates into runtime packages.
