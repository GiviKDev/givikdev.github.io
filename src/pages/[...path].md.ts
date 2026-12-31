import { library, references, url, label, type Page } from "../library";

export async function getStaticPaths() {
  const { pages } = await library();
  return pages.map(page => ({ params: { path: page.id }, props: { page } }));
}

export async function GET({ props, site }: { props: { page: Page }; site: URL }) {
  const { page } = props;
  const { related, children } = await library();
  const { title, description, updated, published } = page.data;
  const lines = [
    "# " + title,
    label(page) + " · " + (published ? "Published " + published + " · " : "") + "Updated " + updated,
    "[Read online](" + new URL(url(page), site) + ")",
    description, page.body?.trim()
  ];
  for (const link of [...children(page.id), ...related(page)]) {
    lines.push("[" + link.data.title + "](" + new URL(url(link), site) + ")");
  }
  const items = references(page);
  if (items.length) lines.push("## Sources and further reading");
  for (const { title, author, url, note, difference } of items) {
    lines.push("[" + author + " · " + title + "](" + url + ")", note);
    if (difference) lines.push("**Where I differ** " + difference);
  }
  return new Response(lines.join("\n\n") + "\n", { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
