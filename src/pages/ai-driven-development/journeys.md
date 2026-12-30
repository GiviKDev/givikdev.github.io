---
layout: ../../layouts/Prose.astro
title: "Journey Verification - Engineering Harness"
description: "Design journeys, walk the system, evaluate against criteria."
---

[← Engineering Harness](/ai-driven-development/)

# Journey Verification

The core verification mechanism. AI exercises the system as a real user, then the trace tells you what actually happened.

## What a Journey Is

A journey is the arc a real actor travels to reach user-meaningful value. One actor, one outcome, a sequence of steps. Not a test, not a spec, but a complete user arc verified against the running system.

## The Walk Cycle

1. **Design** - write the journey: actor, goal, steps, evaluation criteria.
2. **Pre-walk** - check tool inventory, inspect schemas, verify preconditions.
3. **Walk** - AI calls the surface step by step. After each call, analyze the trace.
4. **Evaluate** - check against criteria: technical, security, business, surface quality.
5. **Fix** - implement approved fixes.
6. **Re-walk** - verify the fix. Repeat until zero violations.

## Black Box vs White Box

**Black box:** AI sees only the callable surface, public docs, and traces. No source code. Tests what a real client experiences.

**White box:** AI sees everything: source, docs, tests, config. Used after black box walks for root-cause analysis and implementation.

The same system needs both perspectives. Mixing them produces biased results.

## Evaluation Criteria

Human-defined criteria with binary outcomes. Violated or not. No subjective AI scoring. The criterion says the DB query budget is 5. If the trace shows 14, that's a violation. No interpretation required.

Criteria are organized by scope: technical, security, business, surface quality.

---

- [Journey Design: full documentation →](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/journey-design.md)
- [Walk Procedure: pre-walk, walk, report, fix →](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/walk-procedure.md)
- [Evaluation Criteria: scoped, binary, actionable →](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/evaluation-criteria.md)
- [Black Box vs White Box: two evaluation modes →](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/black-white-box.md)
