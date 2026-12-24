# ADR 0001 — Configuration-driven presentation

Status — Accepted

## Context

Different households need different views, controls and layouts while sharing the same dashboard engine.

## Decision

Define a versioned declarative schema. Accept YAML as an authoring format and validate the parsed data before rendering. Configuration selects registered card and layout types, supplies content and binds entities. Validate unknown types, duplicate IDs, dangling references and unsupported schema versions. Report errors with field paths. Config selects supported behavior through data and carries no executable scripts or arbitrary markup.

## Alternatives and consequences

Hard-coded pages require source changes for each home. Arbitrary plugins inside configuration offer more flexibility and increase the testing and trust burden. A bounded registry needs documented extension points and a migration path when the schema changes. Test two distinct configurations against the same build.
