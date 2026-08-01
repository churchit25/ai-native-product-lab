# Agent System

The Product Lab uses four operational agents:

- **Product Strategist** combines problem framing, customer evidence, scope, outcomes, and measurement options.
- **Experience Designer** shapes the application experience and interaction-state model.
- **Prototype Builder** combines bounded implementation with technical tradeoff management.
- **Experience Reviewer** independently reviews coherence, usability, state coverage, accessibility, and release risk.

Their discoverable profiles live in `.github/agents/`. Agents stay thin: they establish context, select tools and skills, coordinate work, and manage handoffs. Detailed craft methods belong in `.agents/skills/`.

The previous seven roles remain useful as perspectives, but separate operational agents for strategy, evidence, UX, architecture, build, quality, and measurement created unnecessary handoffs for the size of this lab. The four-agent model preserves those responsibilities without treating every perspective as a separate worker.

Agents prepare options and recommendations. Humans retain final decision authority.
