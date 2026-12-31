---
title: "Six layers"
description: "Six questions that reveal what a developer or coding agent needs to check a change."
updated: "2026-12-31"
differences:
  adobe: "I separate the interface an agent can call from the journey a user can complete. An API can be easy to call and still leave the user unable to check the outcome."
sources: ["adobe","openai"]
links: ["standards/observability","standards/testing"]
---

When an agent repeats a mistake, I look for what
was missing from its working environment. I use
these six layers to decide where to intervene.
A team can start with whichever question it
cannot answer.

## 0. Code

Can I change one module without guessing which
others will break? Give each module a contract
and a test command. If only the indexing worker
can write to the index, check that boundary in
the code and in the deployed identity.

## 1. Observability

Can I follow an upload across the queue? Carry a
correlation ID from the API to the worker and
surface the final job state. An absent span
leaves a gap to investigate.

## 2. Documentation

Where would I look for the reason behind the
design? Keep the entry point brief. Link to the
ownership decision and the failure case it covers.
Update those links as the implementation moves.

## 3. Agent instructions

Which context belongs with this change? Put
indexing instructions near the worker. Point to
the relevant test command and expected result.
An agent can miss an instruction. Use a check
for requirements the team depends on.

## 4. Callable surface

Can a client complete the task through a supported
interface? If the API returns a job ID but offers
no way to check its status, an agent with database
access might hide that design flaw. Try the public
API first with ordinary client permissions.

## 5. Journey verification

Did the document become searchable for the person
who uploaded it? Can a second tenant see its title?
Write down both expectations before running the
journey. Use a trace to explain an unexpected result
and repeat the journey after the fix.

[See how the layers fit into the broader engineering harness](https://github.com/GiviKDev/engineering-harness/blob/main/docs/harness.md)
