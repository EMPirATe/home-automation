# Plan: Home Assistant Dashboard Integration

Status: In progress  
Related implementation ticket: [#1](https://github.com/EMPirATe/home-automation/issues/1)

## Context

The repository contains a sample custom card and offline preview. The next workstream is to connect the card to a real Home Assistant instance and validate it with approved test entities.

## Goal

Load the custom card in Home Assistant, display real entity state, and verify one safe toggle end to end on the desktop browser and Raspberry Pi touchscreen.

## Non-goals

- Redesign the dashboard.
- Add automations or integrations.
- Commit live Home Assistant configuration or private deployment details.
- Use an entity that has not been explicitly approved for testing.

## Discovery

- Record the Home Assistant version.
- Identify exact entity IDs and domains for two or three safe test controls.
- Confirm dashboard resource mode and `config/www/` availability.
- Confirm the Raspberry Pi touchscreen resolution and browser.
- Review the existing custom-card tests.

## Approval gate

Discovery is read-only. Approval is required before copying files to Home Assistant, registering resources, editing a dashboard, or calling any device service.

## Implementation

1. Copy the approved card file to `config/www/`.
2. Register the card as a JavaScript Module resource.
3. Create or update a dedicated test dashboard from `dashboard/example.yaml`.
4. Substitute only approved test entity IDs.
5. Reload dashboard resources and validate the card.

## Verification

- The custom element loads without console errors.
- Current On, Off, and Unavailable states render correctly.
- A tap calls the expected service and updates Home Assistant state.
- Duplicate taps are prevented while a call is pending.
- Failed calls leave the control usable and show an error.
- The layout remains usable at the touchscreen resolution.

## Recovery

Remove the dashboard resource and test dashboard entry, reload resources, and revert the feature branch if the integration is not usable.

## Handoff

Record changed files, tests, approved entities, manual verification results, and remaining risks in ticket #1. Move this plan to `docs/plans/completed/` only after all acceptance criteria pass.

## Current discovery

The repository scaffold is available on this branch. The live Home Assistant host is reachable from the user’s browser session. Exact entity IDs and the Home Assistant configuration directory are still required for the deployment step. No live resource or entity service call has been made in this workstream.

## Discovery evidence

- The local REST API token works for the dedicated non-admin development user.
- The discovery command found the approved light test set.
- One approved light changed from off to on through the Home Assistant service API and was restored to off.
- Docker served the private configuration through the local development endpoint.
- Home Assistant dashboard installation and browser verification remain pending.

## Local API access

Use a dedicated non-admin Home Assistant user for local discovery. Store its long-lived token in an ignored `.env.local` file. Run `npm run ha:discover` to read candidate states through the REST API. Discovery does not call device services. Use the WebSocket API for the later live adapter after the approved entity set is recorded.

