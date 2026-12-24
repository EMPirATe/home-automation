# ADR 0004 — Optional 3D house view

Status — Proposed

## Context

A future dashboard view will show a house model on a Raspberry Pi 5 touchscreen.

## Decision

Add a configuration-selected 3D view after the core dashboard works. Evaluate Three.js with React Three Fiber and GLB assets. Keep the renderer and model off the initial dashboard loading path. Use stable IDs to associate selectable model elements with configured rooms. Provide standard room controls when 3D is disabled, unavailable or still loading.

## Alternatives and consequences

An always-on scene adds work to every startup. A static floor plan reduces rendering cost and remains useful as a fallback. Benchmark a representative model on the actual Pi before setting limits for geometry, textures, load time and interaction responsiveness. Public tests use synthetic geometry. Private models follow the deployment boundary in [ADR 0002](0002-public-engine-private-deployment.md).
