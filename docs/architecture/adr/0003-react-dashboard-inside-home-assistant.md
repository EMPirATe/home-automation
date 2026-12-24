# ADR 0003 — React dashboard inside Home Assistant

Status — Accepted

## Context

The dashboard needs reusable touch components and an integration path for state and actions.

## Decision

Use React and TypeScript for the renderer, Tailwind for styling and Vite for the preview and build. Embed the production renderer in a Home Assistant custom element. The wrapper manages mount and cleanup and passes Home Assistant context to an adapter. Scope styles to the card and resolve assets relative to the deployed resource. Keep a simulated adapter for development and test state changes, unavailable entities and command errors before live testing.

## Alternatives and consequences

The existing vanilla custom element has fewer dependencies. A standalone application introduces a separate authentication and hosting design. The embedded build reuses the signed-in session and adds bundle size and custom-element lifecycle requirements. Verify style isolation and the packaged build in Home Assistant before replacing the sample card.
