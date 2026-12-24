# Home Automation Repository Guide

This repository contains the Home Assistant dashboard project for a Raspberry Pi 5 touchscreen. Read this file before changing files, and read [docs/plan_anatomy.md](docs/plan_anatomy.md) before planning or implementing a new workstream.

## Working agreement

1. Create or update a written plan before implementation.
2. Put the plan in `docs/` and link it from the relevant GitHub issue.
3. Wait for explicit approval when the plan changes the live Home Assistant instance, calls device services, exposes data, or changes the repository's public behavior.
4. Keep live Home Assistant configuration, credentials, tokens, private URLs, household names, and device identifiers out of this public repository.
5. Use a feature branch and pull request for changes. `main` is protected.
6. Run the relevant tests before committing. Use signed commits and keep commits focused.

## Repository layout

- `dashboard/` contains the custom card, sample dashboard YAML, preview, and tests.
- `docs/` contains plans, design notes, and operational documentation.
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

When a new workstream needs planning, add a Markdown plan under `docs/`, include scope, assumptions, approval gates, acceptance criteria, and rollback or recovery notes, then link it from `AGENTS.md` or the relevant issue.
