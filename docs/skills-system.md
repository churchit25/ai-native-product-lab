# Skills System

The Product Lab treats skills as reusable methods that agents can invoke across product builds.

## Core model

- **Agents** are role-based perspectives.
- **Skills** are structured methods.
- **Deciders** make final tradeoff calls.
- **Evidence** constrains scope.
- **Decision logs** record human validation.
- **Product apps** are where the actual builds happen.

## Why skills exist

Skills help teams avoid building generic software faster. They keep product and design work tied to customer needs, differentiated end-user experience, usability, accessibility, validation, and measurable learning.

They are intentionally practical rather than generic reviewer content. Each skill should help a team do product work, not just critique it from a distance.

## How agents and skills work together

Agents keep their role-based perspectives. They do not disappear or get replaced.

Instead, an agent invokes the skill or set of skills that best fits the task:

- The **Product Strategist** applies strategy, customer-evidence, and measurement perspectives and invokes relevant framing or learning skills.
- The **Experience Designer** applies the UX-systems perspective and invokes experience-design and state-coverage skills.
- The **Prototype Builder** applies build and technical-architecture perspectives while implementing approved direction.
- The **Experience Reviewer** applies the quality perspective and invokes critique and accessibility skills independently.

## How deciders fit

Skills prepare structured outputs. Agents interpret and critique those outputs. Human deciders still make the final tradeoff calls, especially when scope, complexity, evidence quality, or learning risk are in tension.

## Canonical location

Native Agent Skills live in `.agents/skills/` so compatible coding partners can discover them from the repository root while working in nested apps.

The seven canonical skills cover the Product Lab lifecycle without duplicating role instructions or project truth:

- `problem-opportunity-framing` for evidence-backed needs, jobs, and opportunity boundaries;
- `prototype-strategy` for differentiated direction and prototype-expression choices;
- `application-experience-design` for the selected journey and interaction model;
- `interaction-state-coverage` for complete behavior and recovery states;
- `design-critique` for independent product-experience review;
- `accessibility-review` for accessibility barriers and readiness;
- `validation-learning` for validation design, decision rules, findings, and next learning.

Detailed project inputs and outputs remain under each app's `product/` directory. The former `packages/skills` registry was retired after its unique guidance was consolidated into these native skills.

## Skill documentation standard

Every Product Lab Agent Skill should:

- use a lowercase hyphenated directory name that matches its `SKILL.md` frontmatter `name`
- explain its trigger clearly in the frontmatter `description`
- own a distinct unit of work, output, or review responsibility
- keep core instructions concise and use progressive disclosure for detailed references
- avoid project-specific truth and duplicated agent instructions
- include scripts or assets only when they materially improve repeatability
