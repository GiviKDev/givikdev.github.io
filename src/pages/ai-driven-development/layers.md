---
layout: ../../layouts/Prose.astro
title: "The Six Layers - AI-Driven Development"
description: "How each layer earns its place through the failure of the previous one."
---

[← AI-Driven Development](/ai-driven-development/)

# The Six Layers

Each layer is earned by the failure of the previous one. Adopt them in order. Skip none.

## 0 - Code

Working code with consistent patterns. Coding standards, naming conventions, project structure, build rules that fail on violations. The foundation.

## 1 - Observability

Development-time tracing, structured logging, and metrics. Not production monitoring. You need to see what happens when you exercise the system during development. OpenTelemetry traces become the verification oracle.

## 2 - Documentation

Architecture docs, module specs, design decisions. Brief, structured, alive. One concept per file. When the system changes, the doc is updated, not appended with history.

## 3 - AI Instructions

Files that are automatically loaded when AI works with matching file types. The instruction discovers the AI, not the other way around. Architecture, conventions, quality rules, workflow. All enforceable, not advisory.

## 4 - Callable Surface

Your product's API: REST, gRPC, MCP, CLI. Whatever surface your clients use. AI can call it as a real user would. If AI can't complete a workflow through the surface, something is wrong: a tool is missing, a schema is wrong, or the workflow design is bad.

## 5 - Journey Verification

End-to-end arcs from the user's perspective. Write a journey, walk the system through the callable surface, analyze the distributed trace, evaluate against human-defined criteria. Binary pass/fail, no subjective scoring.

---

[Read the full narrative →](https://github.com/GiviKDev/ai-driven-development/blob/main/docs/003-layers.md) The day-by-day evolution of each layer, told through a real project.
