---
title: Engineering Harness
description: How can I tell when an agent has actually finished the work?
updated: "2026-12-31"
sources: [long, evals, openai]
---

I started with two different failures. A test could pass while the user
still had no document. A test could fail while the repository still let
someone merge the change. Each made me look one step beyond the result
that first seemed convincing.

The question I keep coming back to is how much of that investigation
the next person should have to repeat. I want to leave enough evidence
for someone else to challenge the answer, including the decision to
keep the check itself.
