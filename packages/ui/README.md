# @product-lab/ui

Small, source-based web primitive seed for Product Lab projects.

## Role

- owns only demonstrated, reusable shadcn/ui-style primitives
- starts with a button, semantic theme variables, and the `cn` utility
- keeps implementation generic and source-readable
- avoids app-specific themes, content, or workflow logic

## Foundations

- component architecture: shadcn/ui patterns
- styling: Tailwind CSS plus CSS variables
- variants: class-variance-authority
- theming: neutral semantic variables in `styles.css`, overridden by each app

## Usage

```tsx
import { Button } from "@product-lab/ui";
```

```css
@import "@product-lab/ui/styles.css";
@import "tailwindcss";
```

## Ownership rules

- Apps may consume shared primitives from `@product-lab/ui` when the behavior is genuinely reusable.
- Product journeys, navigation models, domain components, composition, content, and visual expression stay local to each app.
- A missing product-specific capability belongs in the app first. Promote it here only after reuse is demonstrated.
- Shared primitives provide accessible behavior and neutral semantic styling; they do not define a Product Lab product aesthetic.

Add a primitive through the public shadcn source pattern only when current product work needs it. Keep composed journeys, shells, navigation, data views, and domain components inside the product app until repeated use proves a stable lower-level boundary. Do not add a private registry.
