---
title: "Verifying a user journey"
description: "Test document visibility through a client and investigate the worker separately."
updated: "2026-12-31"
sources: ["evals","long"]
links: ["journeys/engineering-harness/checking-the-outcome"]
---

An upload returned HTTP 202. I know the service
accepted the request. I still need to check what
the user can do with the document.

## Start with a client and two synthetic tenants

1. Give Alice and Ben access to separate tenants.
   Create a document with a unique phrase and
   upload it as Alice. Record the job ID.
2. Wait for completion with a fixed deadline. Keep
   the last observed status if the deadline expires.
3. As Alice, search for the phrase. Check the
   document ID and the citation in the answer.
4. As Ben, run the same query. Inspect the raw
   results, titles, snippets and citations. Even a
   title can disclose information.
5. Delete the fixture and check both accounts
   after the agreed deletion interval.

I record the client result before I look inside.
Knowing the worker will retry can make me excuse a
timeout the user had no way to understand.

## Then inspect the execution

Connect the upload, queue message, indexing worker
and search request using correlation IDs. If the
client succeeded but the worker span is missing,
record the client check as passed and the internal
check as unverified. If Ben saw the title, the
isolation check failed regardless of the trace.

An agent can repeat the steps and gather evidence.
I set the deadline and access rules with the team
before the run. After a fix I repeat the original
journey and move the smallest reproducible failure
into an automated regression test.

[Walk through the upload example](/journeys/engineering-harness/checking-the-outcome/)

## Implementation notes

- [Journey design](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/journey-design.md)
- [Walk procedure](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/walk-procedure.md)
- [Evaluation criteria](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/evaluation-criteria.md)
- [Black box and white box checks](https://github.com/GiviKDev/engineering-harness/blob/main/docs/methods/journey-verification/black-white-box.md)
