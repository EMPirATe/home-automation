# ADR 0002 — Public engine and private deployment

Status — Accepted

## Context

The engine should be reusable in public while personal layouts, models and entity mappings remain private.

## Decision

Use sibling checkouts. The public engine exposes an explicit local configuration path and ships synthetic examples. A private deployment can pin a public release and supply its own configuration and assets through that path. Validate both inputs locally. Build the public engine independently and assemble private deployment content locally. Public CI uses fixture content. Keep credentials in the runtime environment or Home Assistant.

## Alternatives and consequences

A private submodule couples public checkout to a particular deployment. Runtime access to private GitHub introduces credentials and an external dependency. Local assembly makes version pairing explicit and requires deployment instructions. Keep the previous engine and config pair for rollback. A browser can read every asset it loads. Verify asset access before deployment, especially for files served through Home Assistant's static resource path. Sensitive models need authenticated hosting or another access-controlled delivery path.
