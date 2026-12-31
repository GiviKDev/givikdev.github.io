---
title: Reading production traces
description: Which decisions can I still make when the telemetry or the system changes?
updated: "2026-12-31"
links: [standards/observability]
sources: [sampling, propagation]
---

When changing tracing systems, I started by asking which investigations
I needed to repeat. Could I still follow one request through retrieval,
a tool call and a retry? What would I lose if I only kept the final model call?

The second entry works through a smaller question with synthetic data.
Five metadata reads look wasteful. Before changing them, I want to see
which ones actually delay the answer and whether the replacement
preserves the same access checks.
