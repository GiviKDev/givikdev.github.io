---
title: Engineering Harness
description: How I make a change testable by the next engineer or agent.
updated: "2026-12-31"
sources: [openai, long, adobe, rethink]
differences:
  openai: "I prefer to require a tenant isolation check before merging. I can fix a typo after release. I cannot take back a document someone has already seen. That difference in recovery cost drives my choice."
  adobe: "My six layers follow a change from code to a user-visible outcome. I keep observability and journey verification separate because a trace can explain a successful request even when the user still cannot find the document."
links: [standards/testing, standards/repository-as-code, standards/observability, standards/delivery, journeys/engineering-harness]
---

A developer uploads a file and gets a job ID. An agent runs the
test, sees a successful response and marks the issue complete.
The indexing worker could have been offline the entire time.

I treat the process that accepted that change as software I maintain.
The test, the fixture, the identity that ran it and the rule that
accepted its result each carry an assumption. I want to know which
one let the failure through.

## What I expect from a repository

1. A short entry point tells a contributor where the decision lives
   and which command exercises it.
2. The same check can run locally and in CI with equivalent inputs.
3. Anyone reviewing the change can tell what a failure prevents.
4. An engineer can deliberately break the behavior in an isolated
   fixture and see the check fail for the right reason.

For the upload, I would search for a fresh document as its owner,
then search from another workspace. If both searches return nothing,
the isolation check alone is worthless.

## When I reconsider a rule

I need a reason to keep a check as well as a reason to add it.
If a dependency starts enforcing the same property, I try removing
the redundant check in a fixture and replaying the original failure.
I also check which repositories still depend on its result before
retiring the job.
