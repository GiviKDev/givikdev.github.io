---
title: "Five queries, three allowed. Which one would I remove?"
description: "The public registration example passes every user step and still fails one check. The query count alone cannot tell me what to fix."
published: "2026-12-31"
updated: "2026-12-31"
links: [projects/engineering-harness, journeys/engineering-harness/checking-the-outcome]
sources: [registrationWalk, evals]
---

In the [sample registration report](https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/plugins/journey-verification/journeys/user-registration.md#sample-walk-report),
a user registers, receives an email, verifies the address,
signs in and reads the profile. All five steps succeed.
Registration takes 320 ms, inside the sample's 500 ms limit.

The report still says **FAIL**. The registration step made
five database calls against a budget of three.

These are illustrative numbers. The interesting part is
what happens if I ask an agent to get the count down to three.

## What the count hides

The sample lists a duplicate check, a user insert, a
verification token insert, a second read of the user and
an audit record. I would start with the second read.
Can the insert return the fields the caller needs?
Does the read pick up a value computed later?

Suppose the insert can return everything and I remove the
read. I am down to **four**. I still fail the check.

The audit write also costs a call. Removing it could turn
the report green and leave me unable to explain who created
an account. I would keep the audit record and ask where
the budget of three came from. A budget should survive
that question before it gets to block a merge.

## What I actually published

On 11 May 2026 I added a [journey walker and four agent skills](https://github.com/GiviKDev/engineering-harness/commit/d681302a0acefa77d28ef296a5643e5bcbfbaba9).
One skill helps design a journey, one walks it, one
evaluates the criteria and one analyzes traces.

The [trace analysis skill](https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/plugins/journey-verification/skills/analyze-trace/SKILL.md)
accepts span data or a trace ID when a backend is connected.
It warns that a repeated read can be intentional. The
[walker](https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/plugins/journey-verification/agents/journey-walker.agent.md)
keeps unexpected findings separate from failed criteria.

I also wrote a [specification for a trace analyzer](https://github.com/GiviKDev/engineering-harness/commit/1649a47d2fcf25914dccb8c8b69b4b1adc138b86).
It describes how a tool could fetch a trace, calculate
measurements and compare two runs. The published skills
give an agent a procedure. The specification still needs
an implementation I can run independently in CI.

I also left automated log analysis out of the first
[analyzer design](https://github.com/GiviKDev/engineering-harness/blob/aa67263cf4601b3919719fed2a69eb41be9c107c/docs/methods/trace-analyzer/README.md#L369-L378).
An agent could consult logs to explain a trace. Deciding
whether the logs themselves were useful was still manual.
