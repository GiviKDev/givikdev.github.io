---
title: "What should survive an agent tracing migration?"
description: "A practical test for moving from self-hosted Langfuse to managed observability. Start with a tool call that fails, retries and succeeds."
pubDate: 2026-12-30
related:
  label: "Five reads for five search results"
  href: "/blog/batching-rag-metadata/"
---

I built a highly available Langfuse deployment on AWS. Keeping ClickHouse
available was the hardest part. After moving the deployment to Kubernetes,
I led a migration to Amazon Bedrock AgentCore Observability.

The decision I would revisit first on a similar project is how much
infrastructure the team wants to operate for tracing. A managed backend
can reduce that work. The cost of switching depends on how much of the
team's debugging process depends on the old backend.

## Start with a request that looks healthy

Here is a synthetic test I use to explain the problem. An agent tries a
tool, gets a timeout, retries and returns an answer. The caller sees a
successful response. A support engineer wants to know why it took so long.

| Event | Start | Duration | Result |
| --- | ---: | ---: | --- |
| Request | 0 ms | 3,400 ms | Success |
| Model decides to call a tool | 0 ms | 300 ms | Tool selected |
| First attempt | 300 ms | 2,000 ms | Timeout |
| Second attempt | 2,500 ms | 400 ms | Success |
| Model writes the answer | 2,900 ms | 500 ms | Complete |

The first attempt accounts for most of the latency. There is also a
200 ms gap. In this example it is retry backoff. Without an event or an
attribute to explain it, an engineer has to guess.

## What I would check before switching

1. Start with the request ID available to support. Find both attempts
   without searching the prompt text.
2. Check the parent and child relationships. The request succeeded,
   one attempt failed and the tool ran twice. Each statement should
   remain true when you aggregate the traces.
3. Repeat with two synthetic tenants. Verify who can read each trace.
   Keep raw prompts, responses and credentials out of the fixture.
4. Compare a small, known set of test requests with sampling disabled
   for the fixture. Check the production sampling rules separately.
5. Have someone on call find the slow attempt using only the new
   backend and the runbook. Record what they had to ask the author.

I would keep the old read path available through the agreed retention
window. If a support ticket arrives after the switch, its request may
still belong to the previous system.

[More on observability in Engineering Harness](/engineering-harness/observability/)
