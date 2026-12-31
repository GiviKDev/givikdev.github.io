---
title: "Why I built Engineering Harness"
description: "A passing CI run leaves a question unanswered. What happens to the next merge if that check fails?"
published: "2026-05-12"
updated: "2026-12-31"
differences:
  openai: "When a team has agreed that a test protects a release, I prefer to make it a required check. A cheap follow-up fix can correct a mistake in the code. It cannot tell me whether the repository ever enforced the agreement."
sources: ["adobe","openai","long"]
links: ["projects/engineering-harness"]
---

I wanted a simple way to tell whether the release rules a
team had agreed on still applied to its repository. Reading
the workflow file only answered half of that question.

A test can run on every pull request. The hosting platform
decides whether a failed run blocks a merge. When a repository
setting changes, the workflow diff can be empty.

## Make the rule testable

In the [example repository](https://github.com/GiviKDev/engineering-harness/tree/main/harness),
the common baseline requires a build, a dependency check and
production approval. The search team adds a tenant isolation
test, a second review and a staging environment.

Now imagine somebody relaxes the review count and removes
the tenant isolation check from the branch rules. The
[offline checker](/standards/repository-as-code/) compares the combined
policy with a snapshot of the host settings. It lists missing
requirements and preserves stricter local rules.

A snapshot can age. Before relying on it for a release,
check the repository, target branch and collection time.

## Follow the result into production

A second question matters just as much. Did the user get the
result they expected? An upload endpoint can accept a document
while a worker silently fails to index it.

I define the expected search result first, test with two
tenants, then look for evidence of ingestion, indexing and
retrieval. A missing worker span means I need more evidence.
The document could be missing, the worker could be delayed,
or the trace could be incomplete.

The [journey verification guide](/standards/testing/journey-verification/)
explains how to keep the user’s result and the trace evidence
separate. The [project repository](https://github.com/GiviKDev/engineering-harness)
contains the policy checker and the verification plugin.
