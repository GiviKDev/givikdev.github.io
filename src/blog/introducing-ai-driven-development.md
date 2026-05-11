---
title: "Introducing AI-Driven Development"
description: "A quality methodology for AI-assisted software development. Six layers from code to journey verification."
pubDate: 2026-05-12
---

AI generates code faster than anyone can verify it. Tests pass, endpoints return 200, but nobody walks the user journey end to end. The system evolves faster than anyone's mental model of it.

**AI-Driven Development** is a methodology that addresses this gap. Six layers, adopted incrementally, each motivated by the failure of the previous one:

| Layer | What | Why |
|-------|------|-----|
| 0 | Code | Consistent patterns, enforceable standards |
| 1 | Observability | See what happens inside during development |
| 2 | Documentation | Brief, alive, structured for humans and AI |
| 3 | AI Instructions | Enforce conventions automatically |
| 4 | Callable Surface | AI exercises the real system as a client |
| 5 | Journey Verification | End-to-end proof through traces and criteria |

The key insight: distributed traces (OpenTelemetry) are the verification oracle. When AI calls your API, the trace shows exactly what happened. How many DB queries, which consumers fired, what errors occurred. Compare against human-defined criteria. Binary pass/fail. No subjective scoring.

This is not a framework, not a library, not tied to any specific protocol. It's a way of working.

Read the full methodology in the [AI-Driven Development](/ai-driven-development/) section, or dive into the [source documentation](https://github.com/GiviKDev/ai-driven-development).
