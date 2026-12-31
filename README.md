# Givi Kesanashvili | Engineering standards and journeys

[The site](https://givikdev.github.io/) is built with Astro 6,
Markdown and Tailwind CSS. GitHub Pages serves static output.

## Where to write

- [Standards](src/content/standards) explain current engineering practice.
  Keep the URL stable. Record why a decision changed in the commit and
  update the page date. Subpages belong in a directory beside the parent.
- [Journeys](src/content/journeys) introduce open questions. An exploration
  can stay open. Dated entries sit under the journey they belong to.
- [Projects](src/content/projects) explain what someone can run today.
- [About](src/pages/about.md) is a standalone page.

Keep private notes outside this public repository. The draft flag only
controls generated output. It cannot hide a commit.

## Sources and disagreements

Register a source once in [sources.ts](src/sources.ts). Attribute its
claims and explain what it contributes. Add the source ID to relevant
pages. A difference belongs to the specific page and source.
Explain the alternative, the reason for choosing it and where the
trade-off might change. A preference alone cannot establish superiority.

For a working example see the [Engineering Harness standard](src/content/standards/engineering-harness.md).

```yaml
---
title: "When should a check block a merge?"
description: "What can happen before a correction reaches users?"
updated: "2026-12-31"
sources: [openai]
differences:
  openai: "I require the isolation test before merging because a later fix cannot undo a disclosure."
links: [projects/engineering-harness]
---
```

Add a quoted ISO date in `published` for a journey entry. The build
orders entries by that date. For each link use the target path relative
to `src/content` without its extension. Reverse links are automatic.

[The schema](src/content.config.ts) checks metadata. Generated pages
include annotated sources, optional comparisons and related reading.
The same data feeds Markdown exports, `/content-index.json` and
`/llms.txt`. The RSS feed contains dated entries.

## Development

Review the mise configuration before trusting the checkout.

```sh
mise trust
mise run setup
mise run dev
```

Run `mise run check` for hooks and the production build.
The build runs [static output checks](scripts/check-site.mjs) for
internal links, anchors, redirects, references and data exports.
Run `mise run preview` to inspect the result.
