---
layout: ../layouts/Prose.astro
title: "About | Givi Kesanashvili"
description: "Givi Kesanashvili works on production AI platforms and developer tooling in Georgia."
---

# About

I'm Givi Kesanashvili, a principal platform engineer and AI architect in Tbilisi, Georgia.
I taught myself to program and started working professionally in 2014.
My first applications used HTML and JavaScript. I moved into PHP and then
.NET, and today I work across application code, cloud infrastructure and
delivery systems.

I like owning an application long enough to see where its
design breaks down in production. A recurring support question
can turn into a change in application code, a new trace, or a
check that every team can run before release.

## Why I keep these notes

I enjoy taking something that works and finding out
whether I can make it better. Writing forces me to
explain what I changed, why I thought it would help
and what evidence would make me change my mind.

I want each note to stand on its own. The [engineering
guide](/engineering-harness/) is where I keep my
current thinking. The [notes](/blog/) show individual
decisions, including the limits of the examples.
The [projects](/projects/) are where you can try
the ideas and question the implementation.

## What I work on

I build multi-tenant AI applications in .NET and TypeScript.
On Azure I set up Foundry resources, projects and tools, then
connect document ingestion and hybrid search to the application.
On AWS I work with Bedrock AgentCore and maintain a registry
for agents, MCP servers, tools, skills and plugins.

I also own the delivery path. That includes Terraform modules,
Kubernetes workloads, GitHub Actions runners and release rules.
On one platform, automating deployments helped us move from
monthly releases to daily ones. A deployment that used to take
three to five hours now takes about 15 to 20 minutes.

One of my favorite design questions is what happens when a request
succeeds but the work fails. An API can accept a document immediately.
The user still needs to know when it becomes searchable, who can find it
and what happens if indexing fails.

## How I work with teams

I test an idea in a small implementation, walk through the trade-offs
with the people who will run it and help teams adopt it. When we agree
on a rule, I look for a way to test it. That is the thinking behind
[Engineering Harness](/engineering-harness/).

I also mentor engineers and have conducted more than 1,000 technical
interviews. I like hearing how someone changed their mind after seeing
a system run.

## What I am exploring

How much of an agent session belongs to a particular issue when
the developer changes tasks halfway through? My [Agent Usage
prototype](/projects/#agent-usage) lets me test the accounting
against synthetic examples without collecting anyone’s prompts.

## Contact

[GitHub](https://github.com/GiviKDev) ·
[LinkedIn](https://www.linkedin.com/in/givikesanashvili/)
