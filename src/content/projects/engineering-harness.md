---
title: "Engineering Harness"
description: "How can teams share engineering standards while choosing their own tools?"
updated: "2026-12-31"
links: ["standards/engineering-harness","standards/repository-as-code","journeys/engineering-harness"]
---

Engineering practices · CC BY 4.0

## Problem

A team can copy a workflow and still leave merging unprotected.
The workflow may run on every pull request without being required.

## Approach

Version the minimum checks, let each repository add its own
constraints and compare the result with effective settings.
Test runtime behavior separately by following a user journey.

## Current implementation

An offline checker compares repository settings with a shared
baseline and a team's additions. The journey verification plugin
guides an agent through explicit checks of application behavior.

## Code and documentation

- [Repository](https://github.com/GiviKDev/engineering-harness)
- [Policy example](https://github.com/GiviKDev/engineering-harness/tree/main/harness)
- [Plugin](https://github.com/GiviKDev/engineering-harness/tree/main/plugins/journey-verification)
- [Verification spec](https://github.com/GiviKDev/engineering-harness/tree/main/docs/methods/journey-verification)
- [Roadmap and limits](https://github.com/GiviKDev/engineering-harness/blob/main/docs/practices/017-roadmap.md)
