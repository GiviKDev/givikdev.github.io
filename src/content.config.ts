import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { sources, type SourceId } from "./sources";

const source = z.enum(Object.keys(sources) as [SourceId, ...SourceId[]]);
const day = z.iso.date();

const library = defineCollection({
  loader: glob({ base: "./src/content", pattern: "{standards,journeys,projects}/**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    updated: day,
    published: day.optional(),
    draft: z.boolean().default(false),
    links: z.array(reference("library")).default([]),
    sources: z.array(source).default([]),
    differences: z.partialRecord(source, z.string().trim().min(1)).default({}),
  }).strict().superRefine((page, ctx) => {
    for (const key of Object.keys(page.differences)) {
      if (!page.sources.includes(key as SourceId)) {
        ctx.addIssue({ code: "custom", message: "Missing source for comparison: " + key });
      }
    }
    if (page.published && page.updated < page.published) {
      ctx.addIssue({ code: "custom", message: "Update predates publication" });
    }
  }),
});

export const collections = { library };
