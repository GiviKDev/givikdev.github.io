import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://givikdev.github.io",
  // Static redirect pages keep existing bookmarks and incoming links working.
  redirects: {
    "/blog": "/journeys/",
    "/engineering-harness": "/standards/engineering-harness/",
    "/engineering-harness/principles": "/standards/engineering-harness/principles/",
    "/engineering-harness/layers": "/standards/engineering-harness/layers/",
    "/engineering-harness/comparison": "/standards/testing/",
    "/engineering-harness/journeys": "/standards/testing/journey-verification/",
    "/engineering-harness/observability": "/standards/observability/",
    "/engineering-harness/release": "/standards/delivery/",
    "/engineering-harness/adoption": "/standards/repository-as-code/adoption/",
    "/engineering-harness/repository-as-code": "/standards/repository-as-code/",
    "/engineering-harness/open-problems": "/standards/engineering-harness/open-problems/",
    "/engineering-harness/glossary": "/standards/engineering-harness/glossary/",
    "/engineering-harness/reading": "/standards/engineering-harness/reading/",
    "/blog/engineering-harness": "/journeys/engineering-harness/why-i-built-it/",
    "/blog/ai-driven-development": "/journeys/engineering-harness/how-i-develop-with-ai/",
    "/blog/your-ai-agent-passed-all-tests": "/journeys/engineering-harness/checking-the-outcome/",
    "/blog/agent-trace-migration": "/journeys/observability/migrating-traces/",
    "/blog/batching-rag-metadata": "/journeys/observability/batching-metadata/",
    "/blog/agent-usage-by-issue": "/journeys/ai-engineering-economics/work-attribution/",
    "/blog/introducing-ai-driven-development": "/journeys/engineering-harness/why-i-built-it/",
    "/ai-driven-development": "/standards/engineering-harness/",
    "/ai-driven-development/principles": "/standards/engineering-harness/principles/",
    "/ai-driven-development/layers": "/standards/engineering-harness/layers/",
    "/ai-driven-development/comparison": "/standards/testing/",
    "/ai-driven-development/journeys": "/standards/testing/journey-verification/",
    "/ai-driven-development/observability": "/standards/observability/",
    "/ai-driven-development/release": "/standards/delivery/",
    "/ai-driven-development/adoption": "/standards/repository-as-code/adoption/",
    "/ai-driven-development/repository-as-code": "/standards/repository-as-code/",
    "/ai-driven-development/open-problems": "/standards/engineering-harness/open-problems/",
    "/ai-driven-development/glossary": "/standards/engineering-harness/glossary/",
    "/ai-driven-development/reading": "/standards/engineering-harness/reading/"
  },
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
