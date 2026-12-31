---
title: "How I develop software with AI"
description: "A coding agent writes a passing test. Switch off the worker that indexes documents and the test still passes. What should change before the next task?"
published: "2026-12-31"
updated: "2026-12-31"
sources: ["long","openai","evals"]
links: ["standards/engineering-harness"]
---

If something works, that's a reason to ask whether
it could work better.

Suppose I ask a coding agent to add document upload.
It writes an endpoint, a background job and a test.
The endpoint returns HTTP 202 and a job ID.
The test passes.

Now I switch off the indexing worker in the test
environment. The test still passes.

I could ask the agent to write a better test.
But what would the next agent find in the repository
to tell it what "better" means?

## Start with what the user can do

My original request left out the most important
part. A user uploads a document because they want
to find it later. The test checked that the API
accepted the work. It did that job perfectly.

Here's how I'd change the request in this example.

> Upload a document with a unique phrase. Once
> indexing finishes, search for that phrase as the
> uploader. Check that the result points to the
> right document. Repeat the search as a user from
> a different tenant. Check the results, the answer
> and the citations for anything from that document.

Both searches matter. An empty index is excellent
at hiding documents from everyone.

I'd ask the agent to [turn that request into a
test](/journeys/engineering-harness/checking-the-outcome/).
With the worker stopped, the test should fail at
the indexing deadline and tell me which job it was
waiting for. With the worker running, I want to see
both searches pass. That gives me a way to challenge
the test the agent just wrote.

## What belongs in the repository?

I use AI to explore alternatives, write code and
review the result. I can do all three in one
conversation. The next person who changes the
indexing worker might never see that conversation.

I want the reason for the two searches next to the
test. I want one command that a developer, a coding
agent and CI can run against the same fixtures.
If I have to explain the setup again every time I
start a session, I look at what the repository is
missing.

There is a cost to turning an instruction into a
check. Waiting for an index to refresh after every
edit would slow down work on the upload form.
I'd keep the fast API test, then run the full
journey before merging changes to indexing,
retrieval or access control. If I couldn't reliably
identify which changes affect those paths, I'd
run the journey on every pull request until I could.

## Can the failure stop a release?

A test can run on every pull request and still
let someone merge a broken change. The workflow
defines the job. The repository's branch rules
determine whether its result is required.

That's why I treat repository settings as part
of the software delivery process. In the
[Repository as Code example](/standards/repository-as-code/),
a team adds a tenant isolation check to a shared
baseline. The checker compares the combined policy
with a snapshot of the repository settings.
A missing rule shows up even if the workflow file
hasn't changed. Before releasing, I'd verify the
rule on the actual target branch.

I call the combination of instructions, tools,
checks and feedback an [engineering
harness](/standards/engineering-harness/). When an agent
repeats a mistake, I try to find which part of
that system allowed it to happen again.

## What would I improve after it works?

Take the [synthetic trace](/journeys/observability/batching-metadata/#trace-title).
Search returns the right answer and all five
citations. It also makes five sequential calls
to read their metadata. In this example, batching
those reads brings the total from 900 ms to 660 ms.

I can ask an agent to [implement the batch
query](/journeys/observability/batching-metadata/). Before I
accept it, I want to know what happens if two
tenants use the same document ID or a user's
access changes between search and retrieval.
The upload test didn't cover either case.

That's what I find interesting about observability.
I started with a question about where the time
went. Following the calls gave me a code change
to try and two more assumptions to test. I'd
keep the change if it preserves access boundaries
and improves latency under a representative load.
