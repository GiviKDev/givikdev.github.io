import { getCollection, type CollectionEntry } from "astro:content";
import { sources } from "./sources";

export const sections = {
  standards: { title: "Engineering Standards", intro: "The practices I use today, what they protect and when I reconsider them." },
  journeys: { title: "Engineering Journeys", intro: "Questions I keep coming back to. Each journey follows an idea over time, even if I never settle on an answer." },
  projects: { title: "Open-source projects", intro: "Implementations you can inspect, run and challenge." }
};

export type Section = keyof typeof sections;
export type Page = CollectionEntry<"library">;
export const sectionOf = (page: Page) => page.id.split("/")[0] as Section;
export const url = (page: Page) => "/" + page.id + "/";
export const parentId = (page: Page) => page.id.split("/").slice(0,-1).join("/");
export const label = (page: Page) => ({
  journeys: page.data.published ? "Entry" : "Journey",
  standards: parentId(page).includes("/") ? "Chapter" : "Standard",
  projects: "Project"
})[sectionOf(page)];
export const date = (day: string) => new Date(day).toLocaleDateString("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
});
export function references(page: Page) {
  return page.data.sources.map(id => ({
    ...sources[id], difference: page.data.differences[id]
  }));
}

export async function library() {
  const pages = (await getCollection("library", ({ data }) => !data.draft))
    .sort((a,b) => a.id.localeCompare(b.id));
  const byId = new Map(pages.map(page => [page.id, page]));
  const connections = new Map(pages.map(page => [page.id, new Set<Page>()]));
  for (const page of pages) {
    const parent = parentId(page);
    if (parent.includes("/") && !byId.has(parent)) throw Error("Missing parent: " + parent);
    if ((sectionOf(page) === "journeys" && parent.includes("/")) !== !!page.data.published) {
      throw Error("Only dated journey entries should have a published date: " + page.id);
    }
    for (const link of page.data.links) {
      const other = byId.get(link.id);
      if (!other || other === page) throw Error("Invalid link from " + page.id + " to " + link.id);
      connections.get(page.id)!.add(other);
      connections.get(other.id)!.add(page);
    }
  }
  const related = (page: Page) => [...connections.get(page.id)!];
  const children = (id: string) => pages.filter(p => parentId(p) === id)
    .sort((a,b) => (a.data.published ?? "").localeCompare(b.data.published ?? ""));
  const recent = [...pages].sort((a,b) => b.data.updated.localeCompare(a.data.updated)
    || Number(!!b.data.published) - Number(!!a.data.published));
  return { pages, byId, related, children, recent };
}
