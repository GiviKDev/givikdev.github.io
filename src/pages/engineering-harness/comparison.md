---
layout: ../../layouts/Prose.astro
title: "Choosing a check | Engineering Harness"
description: "When to use a unit test, contract test, repository policy check or an end-to-end journey."
---

[← Engineering Harness](/engineering-harness/)

# Choosing a check

I use the smallest check that can catch a particular failure.
For an assistant that searches private documents, a useful
test plan spans several boundaries.

| Question | Where I would check it |
| --- | --- |
| Does an empty permission list deny access? | A unit test of the authorization rule. |
| Does the query filter before ranking results? | An integration test with a real index and synthetic tenants. |
| Can an existing MCP client still discover the service? | A contract test for the metadata response. |
| Will a failed isolation test block a merge? | A policy check against the effective branch rules. |
| Can a user find the document after upload? | A journey through the API, worker and search surface. |
| Where did the extra time go? | A trace, followed by a controlled measurement. |

## Where the harness fits

TDD can help design the authorization rule. A BDD scenario
can describe the expected result for each tenant. Both can
include integration and end-to-end tests.

The harness connects these checks to delivery. A maintainer
defines which evidence a change needs, how to collect it
and what to do when a result is missing.

[Walk through a document upload](/blog/your-ai-agent-passed-all-tests/)
