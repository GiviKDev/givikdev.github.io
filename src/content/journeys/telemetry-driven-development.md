---
title: "Telemetry-Driven Development"
description: "The tests passed. What should an agent still look for in Aspire before I accept the change?"
updated: "2026-12-31"
links: [standards/observability, standards/testing/journey-verification, projects/engineering-harness, journeys/observability]
sources: [aspireMcp, traceDesign, verificationRoadmap]
differences:
  traceDesign: "My original design recommended Jaeger as the default for portability. For a .NET application already running under Aspire, I would start with the dashboard the developer already uses. I want to find out which checks I can trust before building another service."
---

Suppose an agent changes a query and the trace now shows
three database calls instead of five. The tests still pass.
Did the agent remove two calls, or did I lose two spans?

That question brings together two things I used to work on
separately. I wanted agents to find problems in running code.
I also wanted them to tell me when the logs and traces were
too poor to support a conclusion.

## Where the work stands

I added structured logging and database tracing, used Aspire
while testing workflows, and wrote instructions for an agent
to inspect each step. I later published the verification
skills and a sample report in Engineering Harness.

I still want a quality gate I can run on a pull request.
It needs to distinguish a broken feature, a working feature
that exceeds an agreed budget, and a run that recorded too
little to judge. The last case is the one I would test first.

The entries below look back at work I did in 2026. The
registration example uses synthetic data from a public
sample. The final entry describes an experiment I still
want to run.
