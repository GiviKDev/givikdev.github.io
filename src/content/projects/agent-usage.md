---
title: "Agent Usage"
description: "How many model calls belong to one GitHub issue when a developer switches tasks mid-session?"
updated: "2026-12-31"
links: ["journeys/ai-engineering-economics"]
---

TypeScript · Offline prototype · Apache 2.0

The prototype matches observed calls to work items by session and turn.
Shared calls stay separate. Pull request links never multiply the total.

## Try it in VS Code

Open the repository, review the mise configuration and follow the setup instructions.
Run the demo task with the included synthetic data.

`mise run demo`

Move the second turn from issue 57 to issue 42 in
`examples/links.json`. Issue 42 moves from 2,000 to
2,500 input tokens. The total stays at 3,270. One output count
is missing, so the report labels the output total as partial.

This example reads local files. It cannot see your Copilot conversations
or infer your provider bill.

## Code and documentation

- [Repository](https://github.com/GiviKDev/agent-usage)
- [VS Code setup](https://github.com/GiviKDev/agent-usage#try-it-in-vs-code)
- [Architecture](https://github.com/GiviKDev/agent-usage/blob/main/docs/architecture.md)
