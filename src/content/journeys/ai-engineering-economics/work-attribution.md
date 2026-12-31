---
title: "How many tokens went into this pull request?"
description: "One agent session can touch two issues, and one issue can produce several pull requests. A worked example of what can be counted safely."
published: "2026-12-31"
updated: "2026-12-31"
sources: ["usage","attributes"]
links: ["projects/agent-usage"]
---

I want to compare the effort I expected for an issue with what went
into delivering it. The first problem is deciding which work a model
call belongs to. A single conversation can switch tasks and come back
to the first one.

I built an offline prototype with two inputs. One contains synthetic
usage events. The other links turns to work items. Separating the two
lets me correct a link without rewriting the usage record.

## Count each call once

Suppose the first turn of a session uses 1,200 input tokens on one
call and 800 on the next. The second call appears twice in the export.
Those events have the same source, trace ID and span ID, so I count
the call once. A retry with its own span would count separately.

The turn contributes to issue 42 and produces pull requests 87 and 89.
Adding 2,000 input tokens to each pull request would double the total.
I keep the pull requests as links and count usage against the issue.

## Keep ambiguous work visible

Here is the full fictional example, including one call whose output
count is missing.

| Attribution | Calls | Input tokens | Observed output tokens |
| --- | ---: | ---: | ---: |
| Issue 42 | 2 | 2,000 | 400 |
| Issue 57 | 2 | 600 | 125, partial |
| Shared by 42 and 57 | 1 | 600 | 90 |
| Unassigned | 1 | 70 | 10 |
| Total | 6 | 3,270 | 625, partial |

Splitting the shared row equally would give both issues a more precise
number than the evidence supports. Keeping it separate also makes the
limitations of the report easy to see.

## Test the accounting

Move the turn with 500 input tokens from issue 57 to issue 42. The
two issue totals should become 100 and 2,500 respectively. The overall
total must stay at 3,270. Add another link to a pull request and it
should stay there again.

This example measures observed model usage. I still need provider
billing data to reconcile a charge, and engineering time to compare
delivery estimates. A token count alone answers neither question.

## Run the example

Use the [Agent Usage demo](https://github.com/GiviKDev/agent-usage#try-it-in-vs-code)
to try the same inputs locally. The fixture has no credentials
or live model calls.
