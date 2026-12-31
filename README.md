# Givi Kesanashvili | Engineering blog and projects

Personal engineering site and blog of Givi Kesanashvili.
It contains technical writing and public projects on AI architecture,
platform engineering, and AI-native software delivery. Built with
[Astro](https://astro.build/), styled with
[Tailwind CSS](https://tailwindcss.com/), deployed
to [GitHub Pages](https://givikdev.github.io).

## AI-driven development

Start with [How I develop software with AI](src/blog/ai-driven-development.md).
The [blog](https://givikdev.github.io/blog/) features
this essay alongside the latest articles. Set
`related.label` and `related.href` in a post's
frontmatter to suggest a next read.

## Engineering Harness guide

[Engineering Harness](https://givikdev.github.io/engineering-harness/)
connects the design decisions, repository policy and
runtime verification behind these projects. Start with
[working principles](src/pages/engineering-harness/principles.md),
then try the [repository comparison](src/pages/engineering-harness/repository-as-code.md).

The [guide index](src/guide.ts) controls the overview,
sidebar and chapter order. Each slug maps to a Markdown
page in `src/pages/engineering-harness/`.

## Read the articles

- [Five reads for five search results](src/blog/batching-rag-metadata.md)
- [How many tokens went into this pull request?](src/blog/agent-usage-by-issue.md)
- [What should survive an agent tracing migration?](src/blog/agent-trace-migration.md)
- [Why I built Engineering Harness](src/blog/engineering-harness.md)
- [The upload passed. Can the user find the document?](src/blog/your-ai-agent-passed-all-tests.md)

## Open source

- [Engineering Harness](https://github.com/GiviKDev/engineering-harness) checks repository policy and guides journey verification.
- [GiviKDev.OAuth](https://github.com/GiviKDev/oauth) connects MCP clients to enterprise identity providers.
- [Agent Usage](https://github.com/GiviKDev/agent-usage) explores attribution of model calls to work items using synthetic data.

## Development

Install [mise](https://mise.jdx.dev/) and review
`mise.toml` before trusting the checkout. The setup
task installs locked dependencies and uses prek to
install the pre-commit and commit message hooks.

```sh
mise trust
mise install
mise run setup
mise run dev
```

## Quality

Run all hooks and generate the static site in `dist/`.
Use `mise run preview` to inspect the result.

```sh
mise run check
```
