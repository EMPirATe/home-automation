# Dashboard architecture

Status — Proposed

The public project provides a reusable dashboard engine. A versioned configuration defines views, card types, ordering, layout, labels, theme tokens and entity bindings. Optional private assets supply content such as a house model. A second household can use the same engine by supplying its own configuration.

The current baseline is the JavaScript custom card and offline preview in `dashboard/`. The diagrams show the proposed target. The first migration should preserve the existing light, fan and switch behavior and the offline preview.

## Architecture views

[Mermaid C4 views](c4.md) cover system context, containers, dashboard components and deployment.

## Decisions

- [ADR 0001 — Configuration-driven presentation](adr/0001-configuration-driven-presentation.md)
- [ADR 0002 — Public engine and private deployment](adr/0002-public-engine-private-deployment.md)
- [ADR 0003 — React dashboard inside Home Assistant](adr/0003-react-dashboard-inside-home-assistant.md)
- [ADR 0004 — Optional 3D house view](adr/0004-optional-3d-house-view.md)

## From design to delivery

1. Use a GitHub ticket to capture the outcome and acceptance criteria. Keep its implementation plan in `docs/plans/active/` and link the relevant ADRs.
2. Review the proposed decisions before changing the scaffold. Record acceptance in each ADR and preserve superseded decisions with a link to their replacements.
3. Implement in small reviewed changes. Start with failing tests for config validation, rendering from two different fixtures, and Home Assistant adapter behavior.
4. Verify the public demo build contains only sample content. Then validate deployment with approved entities and measure startup, touch responsiveness and 3D performance on the Pi before enabling the 3D view.
5. Record test evidence and rollback instructions in the implementation plan. Move verified plans to `docs/plans/completed/`.

The [live integration plan](../plans/active/home-assistant-dashboard-integration.md) tracks validation against Home Assistant. Framework migration needs its own implementation plan after the architecture review.
