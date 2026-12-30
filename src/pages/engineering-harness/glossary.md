---
layout: ../../layouts/Prose.astro
title: "Glossary | Engineering Harness"
description: "Terms for shared standards, repository settings and runtime verification."
---

# Glossary

## Repository and release

**Engineering harness** is the set of tools, rules
and feedback people and agents use to make and
verify a change. A **layer** is one place to look
for missing feedback.

**Baseline** means the minimum rules shared by a
group of repositories. A service can add stronger
requirements.

**Effective rules** are the protections that apply
to a particular branch and actor after combining
local and inherited policies. **Drift** is a
difference between intended and observed settings.

**Digest** identifies the contents of an artifact.
A release can carry that identity across environments
even if its human-readable tags change.

## Verification

A **journey** describes one actor's goal, actions
and expected results. A **walk** is one execution
of that journey. The **callable surface** is the
interface the actor uses, such as an API, CLI
or MCP tool.

A **black box** check uses what the client can
observe. A **white box** investigation brings in
internal state, code and telemetry. Recording
client results first helps limit interpretation bias.

A **trace** groups recorded operations, called
spans, across a request or background task. Missing
spans can limit what the trace proves.

A **walk report** records the result of each
criterion, supporting evidence and unresolved gaps.
An **evaluation criterion** defines what counts as
success. If evidence is missing, mark that check
unverified until you can decide.

[Full project glossary](https://github.com/GiviKDev/engineering-harness/blob/main/docs/practices/015-glossary.md)
