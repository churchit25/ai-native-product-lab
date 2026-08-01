# Repository Structure

## Apps

`apps/` contains product-facing applications and internal support surfaces.

Each product app keeps its local truth under `apps/{product-name}/product/`, typically organized into `briefs/`, `evidence/`, `decisions/`, `design/`, `validation/`, and `measurement/`.

## Packages

`packages/` contains reusable logic, UI, rules, prompts, configuration, and the shared product operating system layers such as agents, skills, decisions, evidence, validation, and measurement.

## Templates

`templates/` preserves copyable starter material for new repos and app setups.

## Docs

`docs/` explains the Product Lab operating model, client value, migration path, MCP guidance, and product-starting workflows.

## Registry

`registry/` is reserved for reusable components, blocks, and rules that should be easy to discover and copy.
