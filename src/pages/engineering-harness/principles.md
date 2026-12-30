---
layout: ../../layouts/Prose.astro
title: "Working principles | Engineering Harness"
description: "How I decide which ideas to document, automate, enforce and revisit."
---

# Working principles

I like refactoring software that already works. Before
I change it, I want to know what would convince me
to leave it alone.

Suppose I see five database reads for five citations.
Are they on the critical path? Do they carry different
permissions? If batching them makes no measurable
difference and complicates authorization, I keep the
simpler code. [Here is a case where I would change it](/blog/batching-rag-metadata/).

## Write down the decision a reader cannot infer

A new engineer can find a query in seconds. Finding
out why it filters by tenant *before* ranking may
take a conversation with someone who has left.

I keep a short index at the root and put each decision
near the code it governs. For this query I would write
that unauthorized documents must never compete for
the top results. Filtering afterwards could leave a
user with an empty page even when they have access
to relevant documents.

That explanation gives a reviewer a way to challenge
a proposed optimization. It also tells an agent which
test to look for. When the design changes, update the
current guidance in the same pull request. Keep the
history in Git and the decision record.

## Give people and agents the same tools

I want a new teammate, a coding agent and CI to be
able to ask the same question and get the same
answer. I pin tool versions, name the tasks and make
failures useful. For this site, [mise defines the
commands](https://github.com/GiviKDev/givikdev.github.io/blob/main/mise.toml)
and [prek runs the local checks](https://github.com/GiviKDev/givikdev.github.io/blob/main/.pre-commit-config.yaml).

A short instruction can point to the right command.
A skill can guide a more involved investigation.
If the decision can be expressed as a deterministic
check, I want it to work even when nobody opens an
AI assistant.

## Put each rule where it has authority

Suppose a service uses version 7 UUIDs for new
records. I document why and limit the rule to that
service. A scoped instruction suggests
`Guid.CreateVersion7()`. A C# analyzer flags
`Guid.NewGuid()` at the relevant call sites.
A local hook gives quick feedback. A required CI
check blocks the merge on a violation.

I test that last claim with a deliberately failing
change in a disposable repository. If the check runs
and the merge stays available, the next fix belongs
in the [repository settings](/engineering-harness/repository-as-code/).

## Decide who can make an exception

I start with a small implementation and ask the
people who will operate it where it breaks down.
A rule that every team needs to bypass usually
means I chose the wrong scope. I would rather
narrow the rule than train engineers to ignore it.

[Read the engineering principles in the repository](https://github.com/GiviKDev/engineering-harness/blob/main/docs/practices/002-principles.md)
