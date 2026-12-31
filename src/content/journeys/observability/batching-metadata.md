---
title: "Five reads for five search results"
description: "A worked RAG trace shows where 240 ms went, how to batch metadata reads and which tenant checks have to survive the change."
published: "2026-12-31"
updated: "2026-12-31"
sources: ["sampling"]
links: ["standards/testing"]
---

Suppose a retrieval-augmented generation (RAG) application
returns the right answer, with all five citations, in 900 ms.
I want to see what happened between search and generation
before I start tuning the model.

The numbers in this example are synthetic. The chart on the
[web page](/journeys/observability/batching-metadata/#trace-title)
compares the original and batched reads.

## Read the trace

| Operation | Original | Batched |
| --- | ---: | ---: |
| Search the tenant index | 120 ms | 120 ms |
| Load citation metadata | 5 × 60 ms | 1 × 60 ms |
| Generate an answer | 480 ms | 480 ms |
| Total | 900 ms | 660 ms |

In this example the reads are sequential, all are on the
critical path, and each round trip takes 60 ms. If they ran
concurrently, adding their durations would overstate the
potential saving. A real batch can also take longer than
a single lookup.

## Find the loop

Imagine a handler that loads the source title for each hit.
A lookup inside the loop is an easy detail to miss in review.

```csharp
foreach (var hit in hits)
{
    var title = await sources.GetVisibleTitleAsync(
        tenantId, caller, hit.SourceId, ct);
    if (title is not null)
        citations.Add(new Citation(hit.SourceId, title));
}
```

I would fetch the visible titles in one operation and assemble
the citations in the original search order. The example assumes
a bounded result set and a visibility check inside the query.

```csharp
var ids = hits.Select(h => h.SourceId).Distinct().ToArray();
var titles = await sources.GetVisibleTitlesAsync(
    tenantId, caller, ids, ct);

foreach (var hit in hits)
{
    if (titles.TryGetValue(hit.SourceId, out var title))
        citations.Add(new Citation(hit.SourceId, title));
}
```

The store must apply both tenant and caller permissions in the
query. Retrieval must also exclude unauthorized document text
before any content reaches the model. Filtering citations alone
would leave a data leak.

## What I would test

- Give two tenants the same source ID and different titles.
  Each caller must see only the title from their tenant.
- Revoke access after search. Verify the restricted source
  cannot reach the prompt, answer or citations.
- Return multiple chunks from the same source in a mixed order.
  Compare the citation sequence before and after the change.
- Run a representative workload. Compare the number of database
  calls, tail latency and error rates with the original handler.

A trace told me where to look. The tests establish what the
change must preserve. A production measurement tells me whether
the improvement was worth shipping.
