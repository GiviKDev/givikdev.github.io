---
title: "The upload passed. Can the user find the document?"
description: "How to test a background indexing job, enforce tenant isolation and diagnose a missing result after an API returns success."
pubDate: 2026-05-12
updatedDate: 2026-12-31
related:
  label: "Why I built Engineering Harness"
  href: "/blog/engineering-harness/"
---

An agent adds a document upload endpoint. The test sends a
file, receives HTTP 202 and checks that the job ID exists.
The test passes. The user comes back ten minutes later and
search still cannot find the document.

The test covers exactly what it says. What I need next is a
test that crosses the boundary between the API, the worker
and the index.

## Define the result before inspecting the trace

I create two synthetic tenants. I give both users access
to search but only the first one access to a document
containing a unique phrase.

1. Upload the file as the first user and record the job ID.
2. Poll for a terminal job state with a fixed deadline.
   On failure, preserve the last state and correlation ID.
3. Search for the phrase as the first user and check the
   source ID. Use a bounded retry if indexing is eventually
   consistent.
4. Repeat as the second user. Inspect the raw search results
   as well as the generated answer and citations.
5. Delete the document and confirm that it stops appearing
   within the agreed deletion window.

The positive test matters. A broken index that returns
nothing for either tenant would pass a negative test alone.

## Decide where to look

| Observation | First question |
| --- | --- |
| The worker never picked up the job | Was the message published, routed and acknowledged? |
| The job succeeded but the index is empty | Which index and tenant did the worker write to? |
| The document is indexed but search misses it | Which caller permissions and query filters were applied? |
| Search returned the document but the answer omitted it | What survived reranking and context assembly? |

I keep the user assertion separate from the trace. A passing
trace cannot establish what the UI displayed. A missing span
might mean that tracing failed, even when the product worked.

The [Engineering Harness guide](/engineering-harness/) shows how
to capture that distinction in a repeatable check.
