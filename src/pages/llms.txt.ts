import { library, sections, url, sectionOf, type Section } from "../library";

export async function GET({ site }: { site: URL }) {
  const { pages } = await library();
  const lines = [
    "# Givi Kesanashvili",
    "",
    "> Standards record current practice. Journeys document exploration. Dated entries can reflect older views. Projects describe implementations.",
    "",
    "[Content index](" + new URL("/content-index.json", site) + ")",
  ];
  for (const section of Object.keys(sections) as Section[]) {
    lines.push("", "## " + sections[section].title, "");
    for (const page of pages.filter(p => sectionOf(p) === section)) {
      lines.push("- [" + page.data.title + "](" + new URL(url(page).slice(0,-1) + ".md", site) + ") " + page.data.description);
    }
  }
  return new Response(lines.join("\n") + "\n");
}
