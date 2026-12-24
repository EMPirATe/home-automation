# Home Automation Repository Guide

This repository contains the Home Assistant dashboard project for a Raspberry Pi 5 touchscreen. Read this file before changing files, and read [docs/principles.md](docs/principles.md) and [docs/plan_anatomy.md](docs/plan_anatomy.md) before planning or implementing a new workstream.

## Working agreement

1. Treat GitHub issues as tickets. Every ticket must have a clear goal, scope, acceptance criteria, and status.
2. Create or update a written plan before implementation.
3. Store active plans in `docs/plans/active/` and completed plans in `docs/plans/completed/`. A plan moves to completed only after its acceptance criteria pass.
4. Wait for explicit approval when the plan changes the live Home Assistant instance, calls device services, exposes data, or changes the repository's public behavior.
5. Keep live Home Assistant configuration, credentials, tokens, private URLs, household names, and device identifiers out of this public repository.
6. Use a feature branch and pull request for changes. `main` is protected.
7. Run the relevant tests before committing. Use signed commits and keep commits focused.

## Repository layout

- `dashboard/` contains the custom card, sample dashboard YAML, preview, and tests.
- `docs/plans/active/` contains plans for approved or in-progress work.
- `docs/plans/completed/` contains verified plans retained as project history.
- `docs/architecture/` contains system architecture and integration decisions.
- `docs/principles.md` defines the engineering principles for this repository.
- `README.md` contains setup and usage information for humans.
- `.gitignore` excludes secrets, local Home Assistant state, logs, databases, and generated files.

## Home Assistant boundaries

- Treat the live Home Assistant instance as a separate environment.
- Begin integration work with read-only discovery.
- Use only explicitly approved test entities for service-call testing.
- Never put credentials or long-lived tokens in source files, issues, commits, or logs.
- Do not change the live dashboard, install resources, or call device services until the approved plan authorizes that phase.

## Validation

For dashboard changes, run:

```text
node --test dashboard/panel.test.cjs
```

Check the diff, commit on a feature branch, push it, and open a pull request. Merge only after the required review and checks pass.

## Documentation rule

When a new workstream needs planning, add a Markdown plan under `docs/plans/active/`, include scope, assumptions, approval gates, acceptance criteria, and rollback or recovery notes, then link it from `AGENTS.md` or the relevant issue. Move it to `docs/plans/completed/` after verification and update links.

Review the [architecture overview and decision records](docs/architecture/README.md) when planning changes to the dashboard design or deployment.
