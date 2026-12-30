---
layout: ../../layouts/Prose.astro
title: "Sources and influences | Engineering Harness"
description: "Where the guide draws on Adobe, OpenAI, GitHub, Eclipse OtterDog and OpenGitOps."
---

# Sources and influences

I use different references for three questions.
The answers depend on whether I am designing a
repository, operating a group of repositories or
checking the result in a running application.

## What should an agent find in a repository?

[Adobe's five control layers](https://opensource.adobe.com/ai-repo-harness-guide/03-Five-Control-Layers/)
separate guidance, feedback, context, permissions
and lifecycle controls. I use that distinction
when reviewing a new tool. A skill can explain
when to use it. The service must still decide
whether the caller can perform the operation.

[OpenAI's account of harness engineering](https://openai.com/index/harness-engineering/)
describes giving agents access to an isolated
application and its telemetry. The part I would
borrow first is the short entry point that helps
an agent find deeper context. The next step is
making the result observable from the same
environment where the change was made.

My [six layers](/engineering-harness/layers/) cover
a different question. Can a contributor follow a
change all the way to a user-visible result?

## How do rules reach existing repositories?

[GitHub's ruleset documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
explains how protections combine. A repository
with a local requirement for two approvals can
keep it when a shared rule requires one.

[Eclipse OtterDog](https://github.com/eclipse-csi/otterdog)
is a working example of managing GitHub
organizations through configuration as code.
Start there for a larger implementation. My
[offline example](/engineering-harness/repository-as-code/)
isolates the comparison so you can inspect it
without organization access.

## What happens after a change is applied?

[OpenGitOps](https://opengitops.dev/) describes
continuous reconciliation of actual and declared
state. My policy checker reads a snapshot. A live
system also needs to observe future changes,
decide who can apply corrections and verify the
result. The same reasoning applies to a release.
I check the [running artifact](/engineering-harness/release/)
after deployment.
