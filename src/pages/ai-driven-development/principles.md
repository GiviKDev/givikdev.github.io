---
layout: ../../layouts/Prose.astro
title: "Principles - Engineering Harness"
description: "Design principles for documentation, instructions, and verification in AI-assisted projects."
---

[← Engineering Harness](/ai-driven-development/)

# Principles

## From guidance to a required check

Suppose a team wants to use `Guid.CreateVersion7()`
for new identifiers. Write down why the choice matters
and which components it applies to. An instruction
helps a developer or agent choose the right API.

An analyzer can detect calls to `Guid.NewGuid()`.
Run it locally for quick feedback and in CI for every
relevant change. To verify enforcement, open a test
pull request with the forbidden call. Check both that
the job fails and that the failure blocks merging.

## Check what actually ran

A successful upload says the service accepted a file.
It tells you little about whether the indexing worker
finished. Search for the document, check the worker
trace and record any missing evidence. A sampled trace
can leave part of the journey unverified.

[Read the full principles →](https://github.com/GiviKDev/engineering-harness/blob/main/docs/practices/002-principles.md)
