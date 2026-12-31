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

Standards, journeys and projects live in src/content.
Read the authoring examples in README.md. A journey
can stay open. Label author preferences separately
from source claims and keep private notes out of Git.
Use src/sources.ts for shared references. Include
a page-specific explanation when a practice differs.

## Key conventions

- pnpm as package manager
- Tailwind v4 via @tailwindcss/vite plugin (not the
  deprecated @astrojs/tailwind integration)
- @tailwindcss/typography for prose styling
- @astrojs/mdx for content that needs components
- Content collections with Zod schemas for public content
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
- Markdown content and one standalone About page

## Related repos

- `engineering-harness` contains the policy example and
  verification methods. Keep the published article URLs
  under `/ai-driven-development/` working via the Astro redirects.
- `oauth` - OAuth 2.1 facade for ASP.NET Core.
  Bridges MCP servers with enterprise identity
  providers. Related to the methodology's Layer 4
  (Callable Surface).
