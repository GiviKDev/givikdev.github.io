import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://givikdev.github.io",
  // Static redirect pages keep existing bookmarks and incoming links working.
  redirects: {
    "/blog/introducing-ai-driven-development": "/blog/engineering-harness",
    ...Object.fromEntries(
      ["", "/adoption", "/comparison", "/glossary", "/journeys", "/layers",
        "/observability", "/open-problems", "/principles"].map((path) => [
        "/ai-driven-development" + path, "/engineering-harness" + path,
      ])
    ),
  },
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
