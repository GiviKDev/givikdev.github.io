---
title: AI engineering economics
description: Can I compare the effort I expected for an issue with what it actually took?
updated: "2026-12-31"
links: [standards/observability]
sources: [attributes, usage]
---

I wanted an issue to carry an estimate of developer time and model
usage. After the work, I could compare that estimate with the evidence
from the pull requests. Then I ran into a more basic question.

**How does the editor know I have switched tasks?**

A developer might start from an existing issue, investigate a second
one in the same conversation and open several pull requests. Assigning
everything to the last pull request would give me a precise answer to
the wrong question.

## Where I am now

I can test a correction to the assignment without changing the recorded
usage. The example uses synthetic data. I still need a way to assess
how much of the actual work I missed. And I want to know whether
collecting that detail would change a planning decision at all.
