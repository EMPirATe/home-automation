# Configuration-driven dashboard scaffold

Status — Verified

## Goal and scope

Implement the [proposed architecture](../../architecture/README.md) as a testable React scaffold. Keep live deployment under the [integration plan](home-assistant-dashboard-integration.md). The 3D view is a future workstream.

## Implementation and verification

1. Add failing tests for schema validation and configuration-driven rendering.
2. Implement the schema, renderer, preview adapter and Home Assistant wrapper.
3. Build the preview and a single custom-card module. Verify that alternate configuration changes the rendered views and controls.
4. Define the sibling-repository workflow and verify the public build uses sample content.

## Recovery

Revert the scaffold changes to return to the original sample. The legacy card retains its own entry point. No live deployment is required for scaffold acceptance.

## Evidence

Three scaffold tests and two legacy tests passed. TypeScript and both production builds passed. A local HTTP check verified that the dev server serves configuration from the private checkout. Live testing and 3D delivery are separate workstreams.
