# Plan Anatomy

This document defines the shape of plans for the home automation project. Plans are written before implementation so the intended scope, safety boundaries, and completion conditions are visible to the user and to future agents. Store active plans in `docs/plans/active/` and move verified plans to `docs/plans/completed/`.

## 1. Context

Explain the user outcome and the current state. Include links to related GitHub issues and repository files. Keep private Home Assistant details out of this public repository.

## 2. Goal and non-goals

State the result the work should produce. List nearby work that is intentionally excluded so implementation does not expand silently.

## 3. Discovery

List read-only checks that must happen before implementation. Typical checks include:

- repository files and current Git status
- Home Assistant version and resource mode
- entity domains and availability
- Raspberry Pi display size and browser environment
- existing tests and supported commands

Discovery must not install files, modify dashboards, or call device services unless the approved plan explicitly includes that action.

## 4. Design

Describe the proposed file changes, data flow, user interaction, and Home Assistant integration points. Identify assumptions and compatibility risks. Prefer the smallest change that satisfies the goal.

## 5. Approval gates

Mark each action that needs approval. At minimum, require approval before:

- changing live Home Assistant configuration
- registering or replacing dashboard resources
- calling a device service against a real entity
- transmitting private data to a public service or repository
- making an irreversible or difficult-to-reverse change

## 6. Implementation steps

Use ordered, checkable steps. Each step should name the files, commands, or UI location involved and state whether it is local, GitHub-side, or Home Assistant-side.

## 7. Verification

Define observable checks for each acceptance criterion. Include automated tests where practical and a manual test for the touchscreen. Record failures and recovery behavior.

## 8. Acceptance criteria

Use concrete statements that can be marked complete. Criteria should cover normal operation, unavailable entities, failed service calls, responsive layout, and persistence across reloads when relevant.

## 9. Recovery and rollback

Explain how to undo the change safely. Include the Git commit or pull request to revert, the Home Assistant resource or dashboard entry to remove, and any browser cache or resource reload step.

## 10. Handoff

Summarize changed files, tests run, remaining risks, and the next approved action. Link the merged pull request and any live Home Assistant steps that still require the user.

## Plan status

Use one of these labels in the plan heading:

- `Draft` — being prepared
- `Awaiting approval` — ready for user review
- `Approved` — implementation may begin within the listed scope
- `In progress` — approved implementation underway
- `Verified` — acceptance criteria passed
- `Blocked` — a specific dependency or decision is missing
