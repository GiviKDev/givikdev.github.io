import { library, url, label, references } from "../library";

export async function GET() {
  const { pages, related, children } = await library();
  return Response.json(pages.map(page => ({
    id: page.id,
    type: label(page),
    title: page.data.title,
    description: page.data.description,
    published: page.data.published,
    updated: page.data.updated,
    url: url(page),
    markdown: "/" + page.id + ".md",
    children: children(page.id).map(url),
    related: related(page).map(url),
    sources: references(page)
  })));
}
