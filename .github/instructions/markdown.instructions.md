---
applyTo: '**/*.md'
description: 'Markdown formatting rules'
---

# Markdown Rules

## Formatting

- Line length: soft-wrap at 60 characters for prose.
  Tables and code blocks may exceed this.
- Use `#` for H1 (document title, one per file).
  Use `##` for sections, `###` for subsections.
  Avoid H4+. If you need H4, the content needs
  restructuring.
- Use `-` for bullet lists. Use `1.` for ordered
  lists. Indent nested lists with two spaces.
- Use fenced code blocks with language identifiers
  (```csharp, ```json). Use ```text or no language
  for pseudocode.

## Punctuation

- No emdash. Use comma, hyphen, period, or
  rewrite the sentence.
- No curly quotes. Straight quotes only.

## Links

- Use relative paths for internal links.
- Link to specific files, not folders.
- No bare URLs. Always wrap in link syntax.

## Structure

- No trailing whitespace.
- Files end with a single newline.
- Separate sections with a single blank line.

## Blog post frontmatter

Required fields for posts in `src/content/blog/`:

```yaml
---
title: "Post title"
description: "One sentence summary"
pubDate: YYYY-MM-DD
---
```

Optional: `updatedDate`, `draft`.
