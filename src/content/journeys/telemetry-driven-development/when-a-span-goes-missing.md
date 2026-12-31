---
title: "When a missing span looks like an improvement"
description: "How I would test a telemetry quality gate before trusting it to block a change."
published: "2026-12-31"
updated: "2026-12-31"
links: [standards/observability, standards/engineering-harness]
sources: [traceQuality, sampling, propagation, verificationRoadmap]
differences:
  traceQuality: "I originally proposed grading a whole trace for quality. I would start smaller now. For each check I want to state which evidence it needs and when it must return an inconclusive result. A trace can explain a retry and still be useless for counting database calls."
---

My [first observability guide](https://github.com/GiviKDev/engineering-harness/blob/49a3d4294344c665420cf5a96e0d6654828f8baf/docs/004-observability.md)
described a trace as the full execution path of a request.
I was too confident about what I could infer from it.

[A week later](https://github.com/GiviKDev/engineering-harness/commit/c5faafb41dee7e646d2420332ed153d539e2d992)
I extended the idea beyond agent walkthroughs. I wanted to
inspect meaningful operations during ordinary development,
including smoke checks and automated tests. That makes a
blind spot in the instrumentation considerably more expensive.
Every run can repeat the same misleading result.

One line in that first guide treated an errored child span
inside a successful request as a broken consumer. A retry
can produce that shape too. Today I would check the final
state of the work before deciding whether anything broke.

## The first experiment I want to run

Take the [registration example](/journeys/telemetry-driven-development/five-queries/)
and keep the budget at three for this experiment. In an
isolated fixture, count database commands independently at
the database boundary. Use a fresh request for each run,
exclude setup queries and check the account and audit record
after each run. Here a command means one database call,
including writes.

Here are my predictions. I haven't run this experiment yet.

| Controlled change | Commands counted independently | Database spans visible | Expected verdict |
| --- | --- | --- | --- |
| Keep the original behavior | 5 | 5 | Over budget |
| Suppress two spans only | 5 | 3 | Over budget, incomplete trace |
| Reduce the actual work while preserving behavior | 3 | 3 | Within budget |
| Remove the independent count and hide two spans | Unknown | 3 | Insufficient evidence |

In the second run I can still fail the budget because I
have an independent count. In the last run the agent sees
three spans. The count alone cannot distinguish a real
improvement from a gap in the recording.

## What should block a change?

I would let a reproducible violation of an agreed requirement
block the change. If correlation is itself required and the
worker loses it, that is a failure of instrumentation.
It tells me nothing conclusive about whether the worker
finished its job.

For a surprising retry or a suspicious second read, I want
the agent to show me the evidence and suggest the smallest
experiment that could disprove its explanation. If an error
log lacks the context needed to run that experiment, improving
the log may be the first useful change.

## What remains open

I still need to connect the analyzer to a read-only telemetry
source, automate the controlled runs in CI and decide how
to handle an inconclusive required check. I also need to
know how often a warning sends an engineer looking for a
problem that isn't there.

The test I care about most is simple. If I can make a
regression disappear by turning off instrumentation, I
don't trust the gate.
