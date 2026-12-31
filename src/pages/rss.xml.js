import rss from "@astrojs/rss";
import { publishedPosts } from "../posts";

export async function GET(context) {
  const posts = await publishedPosts();

  return rss({
    title: "GiviKDev",
    description: "Software engineering, AI-assisted development, and open source.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
    })),
  });
}
