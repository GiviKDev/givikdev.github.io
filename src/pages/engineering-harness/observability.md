---
layout: ../../layouts/Prose.astro
title: "Observability | Engineering Harness"
description: "How to use trace evidence to investigate code paths, test fixes and separate a workflow failure from a telemetry gap."
---

[← Engineering Harness](/engineering-harness/)

# Observability

I start with a user action and follow the work it triggered.
A trace helps me decide which part of the code to read next.
It only covers operations the system recorded and retained.

## From a symptom to a test

| Observation | What to check next |
| --- | --- |
| Several similar reads in a row | Check the call site, distinct keys and whether the reads overlap. |
| Failed tool span inside a successful request | Inspect retries and fallbacks. Verify the returned answer is still correct. |
| An upload succeeded but search finds nothing | Inspect the job state, queue delay and index freshness for that tenant. |
| No worker span | Check sampling, context propagation and exporter health before concluding the worker never ran. |

## Change one thing

In this [worked retrieval example](/blog/batching-rag-metadata/),
the handler issues a query for each citation. A batched query
changes the timing. Regression tests must cover permissions
and result ordering before comparing performance.

## Keep the evidence useful

Use opaque correlation IDs to follow a request through
workers and retries. Keep credentials and raw document
contents out of traces. Apply access controls to the
observability backend itself.

When moving between backends, run the same synthetic request
through both. See the [migration checklist](/blog/agent-trace-migration/)
for a retry that disappears in a request-level success metric.

[Observability practices on GitHub](https://github.com/GiviKDev/engineering-harness/blob/main/docs/practices/009-observability.md)
