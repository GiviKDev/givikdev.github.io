# givikdev.github.io

Personal engineering site and blog of Givi Kesanashvili.
It contains technical writing and public projects on AI architecture,
platform engineering, and AI-native software delivery. Built with
[Astro](https://astro.build/), styled with
[Tailwind CSS](https://tailwindcss.com/), deployed
to [GitHub Pages](https://givikdev.github.io).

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
