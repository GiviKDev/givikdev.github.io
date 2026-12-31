// Verify the actual static files, including the exports consumed outside the UI.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

const read = path => readFileSync(join("dist", path), "utf8");
const origin = "https://givikdev.github.io";
const pages = JSON.parse(read("content-index.json"));
const llms = read("llms.txt");
const rss = read("rss.xml");
const html = new Map();
for (const file of readdirSync("dist", { recursive: true })) {
  const path = file.split(sep).join("/");
  if (path.endsWith("index.html")) html.set("/" + path.slice(0, -10), read(path));
}

let links = 0, redirects = 0, comparisons = 0;
for (const [path, body] of html) {
  assert(!body.includes("\uFFFD"), "Bad encoding in " + path);
  const redirect = body.includes('http-equiv="refresh"');
  if (redirect) redirects++;
  else assert.equal(body.match(/<h1\b/g)?.length, 1, path);
  for (const [, href] of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const link = new URL(href, origin + path);
    if (link.origin !== origin) continue;
    if (link.pathname === "/rss.xml") {
      assert(rss.includes("<rss"));
      continue;
    }
    const target = link.pathname.replace(/\/?$/, "/");
    const dest = html.get(target);
    const context = path + " -> " + href;
    assert(dest, "Missing page: " + context);
    assert(!dest.includes('http-equiv="refresh"'), "Indirect link: " + context);
    if (link.hash) assert(dest.includes('id="' + decodeURIComponent(link.hash.slice(1)) + '"'), context);
    links++;
  }
}

for (const page of pages) {
  const body = html.get(page.url);
  const md = read(page.markdown);
  assert(body && llms.includes(origin + page.markdown + ")"), page.id);
  if (page.published) assert(rss.includes(origin + page.url), page.id);
  for (const related of page.related) {
    assert(pages.find(p => p.url === related)?.related.includes(page.url), page.id);
    assert(body.includes('href="' + related + '"'), page.id);
  }
  for (const source of page.sources) {
    assert(body.includes('href="' + source.url + '"') && md.includes(source.url), page.id);
    if (source.difference) {
      comparisons++;
      assert(md.includes(source.difference) && body.includes("Where I differ"), page.id);
    }
  }
}

const harness = pages.find(p => p.id === "standards/engineering-harness");
for (const author of ["OpenAI", "Anthropic", "Adobe"]) {
  assert(harness.sources.some(source => source.author === author), "Missing source: " + author);
}
assert(harness.sources.some(s => s.difference), "Missing comparison on Engineering Harness");
assert(html.has("/blog/") && html.has("/engineering-harness/"));
for (const id of ["agent-usage", "engineering-harness", "oauth", "ai-driven-development"]) {
  assert(html.get("/projects/").includes('id="' + id + '"'), "Missing bookmark: " + id);
}
console.log({ pages: html.size - redirects, redirects, links, exports: pages.length, comparisons });
