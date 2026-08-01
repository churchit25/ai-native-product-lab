# Product Lab architecture migrations

This directory holds migrations for existing projects when the canonical Product Lab architecture changes. A template change that affects generated projects must either add a migration here or document why existing projects require no change.

Use `{from}-to-{to}/` for each version transition. Include migration instructions, compatibility and rollback notes, and an idempotent command plus tests when the transformation is mechanical. Do not mechanically rewrite customer evidence, product decisions, research findings, or other project truth requiring human interpretation.
