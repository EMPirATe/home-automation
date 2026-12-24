# Engineering Principles

These principles apply to every change in this repository.

## Plan before implementation

Every workstream begins with a ticket and a repository plan. The plan states the goal, non-goals, discovery work, approval gates, implementation steps, verification, and recovery path.

## Test-driven development

Write or update a failing automated test for behavior before implementing that behavior. Make the smallest change that makes the test pass, then refactor while keeping the tests green. Tests should cover normal operation, unavailable entities, failures, and safety-sensitive boundaries where relevant.

## Small, reviewable changes

Use focused feature branches and pull requests. Keep commits cohesive, describe the user outcome, and avoid mixing unrelated refactors with functional work.

## Explicit approval for live effects

Read-only discovery comes first. Changes to Home Assistant, calls to device services, credential handling, data transmission, and irreversible actions require an explicit approval gate in the plan.

## Safe handling of private data

Never commit credentials, long-lived tokens, private URLs, household names, device identifiers, logs containing sensitive data, or local Home Assistant state. The public repository contains reusable source and documentation, not private deployment details.

## Accessibility and touch usability

Dashboard controls must have clear labels, visible states, keyboard focus, safe disabled states, and touch targets suitable for the Raspberry Pi display. Unavailable devices must fail safely.

## Reproducible verification

Document the commands and manual steps used to verify a change. A result is complete only when its acceptance criteria pass and the evidence is recorded in the ticket or plan.

## Reversible operations

Prefer changes that can be reverted through Git or a documented Home Assistant rollback. Keep live configuration changes isolated and explain how to restore the prior state.
