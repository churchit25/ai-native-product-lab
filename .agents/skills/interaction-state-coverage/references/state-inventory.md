# State inventory

Apply only relevant categories, but explicitly decide whether each category is applicable.

## Lifecycle

- first use, empty, default, populated, partial, complete, archived
- loading, skeleton, queued, processing, streaming, refreshing
- success, saved, submitted, exported, canceled
- warning, degraded, stale, unavailable, error, partial failure

## Input and validation

- untouched, focused, entered, changed, dirty, valid, invalid
- required missing, format error, conflict, duplicate, server rejection
- disabled, read-only, conditional, prefilled, autosaved
- preserve, reset, undo, retry, abandon, resume

## Data and results

- no data yet, no matching results, filtered empty, deleted data
- incomplete, ambiguous, low confidence, stale, externally changed
- pagination boundaries, large data, delayed data, partial data

## Access and environment

- signed out, expired session, unauthorized, insufficient permission
- offline, reconnecting, timeout, rate limited, service unavailable
- concurrent edit, version conflict, duplicate submission
- desktop, narrow viewport, zoom, touch, keyboard, reduced motion

## Consequential actions

- confirmation, consequence explanation, destructive boundary
- cancel, undo, retry safety, idempotency, irreversible completion
- focus placement and announcement after modal, navigation, or dynamic update

## AI or recommendation behavior

- generating, low confidence, insufficient evidence, conflicting evidence
- source or rationale available, user correction, override, rejection
- recommendation clearly separated from human decision
