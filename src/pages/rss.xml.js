import rss from "@astrojs/rss";
import { library, url } from "../library";

export async function GET(context) {
  const { pages } = await library();
  const entries = pages.filter(p => p.data.published)
    .sort((a, b) => b.data.published.localeCompare(a.data.published));
  return rss({
    title: "GiviKDev | Engineering Journeys",
    description: "Experiments and decisions in software engineering.",
    site: context.site,
    items: entries.map(page => ({
      title: page.data.title,
      pubDate: new Date(page.data.published),
      description: page.data.description,
      link: url(page),
    })),
  });
}
