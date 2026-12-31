---
title: "What I wanted an agent to look for in Aspire"
description: "How I went from adding missing logs to asking an agent to examine a successful operation."
published: "2026-12-31"
updated: "2026-12-31"
links: [standards/observability]
sources: [aspireMcp, openai]
---

In April 2026 I had an application sending telemetry to
Aspire. I could see requests arriving and responses going
back. If I wanted to know which decision a handler had made,
I often had to open the code and work backwards.

Opening the code tells me which paths were possible.
I wanted to know which one this request took.

## Give the next investigation a starting point

I added structured log events to handlers and middleware,
with stable event IDs. I also added database tracing so I
could see calls underneath a request. Those changes answered
different questions. The database span could show me a
second read. A correlated application event could help me
understand why the handler took that path.

In an early walkthrough, an operation failed with a generic
error. The logs in Aspire showed that an earlier step had
succeeded and the following step had failed. That changed
the fix. Retrying the whole operation risked repeating work
that had already succeeded.

I made changes and ran the workflow again. That gave me a
way to check the fix. It also left me wondering how often
I would have looked at the same evidence if the final
response had been successful.

## Make inspection part of the task

In May I wrote an agent skill for walking a workflow through
its Model Context Protocol (MCP) tools. The agent could use
Aspire to inspect the application while acting as a client.

1. Call one operation through the interface a client uses.
2. Find its trace. Count database calls and look for retries,
   repeated reads and errors in child spans.
3. Read the logs for that trace when a span needs explaining.
4. Try a failure case. Record what a caller could learn from
   the response and what only the operator could see.
5. Report the evidence. I choose which findings to fix.
   After the change, repeat the same steps.

I deliberately left source inspection until after the walk.
If an agent reads a handler to discover a required field,
it can complete the task while hiding a problem in the
interface. I want that failed attempt in the report.

The [walk procedure I published in May](https://github.com/GiviKDev/engineering-harness/blob/49a3d4294344c665420cf5a96e0d6654828f8baf/docs/006-walk-procedure.md#L56-L84)
generalizes this approach beyond Aspire. My early runs
established that I could find issues, fix them and repeat a workflow.
They left a harder question open. Which observations should
be allowed to fail an otherwise successful run?
