# Blog - Project Context

Personal blog of Givi Kesanashvili, a software
engineer from Georgia. Built with Astro 6, Tailwind
CSS 4, deployed to GitHub Pages.

Show production decisions, working examples and
open source projects. Use synthetic data in demos.

## Philosophy

If something works, that's not a reason to leave it
alone. That's a reason to ask whether it could work
better. "Don't fix what isn't broken" is how you end
up mass-producing mediocrity with a clear conscience.

Always look for improvements. Question defaults.
Challenge patterns. If the current solution is
genuinely the best one, the challenge will confirm
it. If it's not, you just made it better.

## Project structure

```text
src/
  blog/            # blog post .md files (collection)
  layouts/         # Astro layout components
  pages/           # Astro page routes
    engineering-harness/  # topic section
      index.astro  # landing page (table, cards)
      layers.md    # sub-page (prose)
      ...          # other .md sub-pages
    blog/
      index.astro  # listing (queries collection)
      [id].astro   # post template
    about.md       # standalone page (prose)
    projects.astro # standalone page (card layout)
    index.astro    # home page
  styles/          # global CSS (Tailwind)
  content.config.ts
public/            # static assets (favicon, images)
.github/
  copilot-instructions.md  # this file
  instructions/    # scoped AI instruction files
  workflows/       # GitHub Actions (deploy)
.planning/         # internal docs (gitignored)
```

## Key conventions

- pnpm as package manager
- Tailwind v4 via @tailwindcss/vite plugin (not the
  deprecated @astrojs/tailwind integration)
- @tailwindcss/typography for prose styling
- @astrojs/mdx for content that needs components
- Content collections with Zod schemas for blog posts
- Static output, deployed via withastro/action
- System fonts only, no external font loading
- Standalone pages as flat files (about.md, not
  about/index.astro). Folders only when there are
  child routes.

## Workflow

- Run `mise run check` before every commit.
- Run `mise run build` to verify the site builds.
- Use conventional commits (feat, fix, docs, chore,
  content). Enforced by pre-commit hook.
- Pre-commit hooks run markdownlint, yamllint,
  trailing whitespace, and other checks
  automatically.

## Page types

- `.astro` files for layout-heavy pages and route
  templates
- `.md` files for blog posts (rendered via content
  collections) and prose pages (rendered directly
  from src/pages/)
- Topic section index pages are `.astro` files

## Related repos

- `engineering-harness` contains the policy example and
  verification methods. Keep the published article URLs
  under `/ai-driven-development/` working via the Astro redirects.
- `oauth` - OAuth 2.1 facade for ASP.NET Core.
  Bridges MCP servers with enterprise identity
  providers. Related to the methodology's Layer 4
  (Callable Surface).
