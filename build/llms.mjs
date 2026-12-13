import { readFile, writeFile } from "node:fs/promises";
import { createDocument } from "@mixmark-io/domino";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";
import { projects } from "../app/projects-data.ts";
import { LINK_LABELS, paperPath, publications, publicationsPath } from "../app/publications-data.ts";
import { researcher, researcherBackground, researcherBio } from "../app/researcher.ts";
import { articlesPath, experience } from "../app/site-config.ts";
import { articlePath, blogPosts } from "../app/writing-data.ts";

const output = new URL("../out/", import.meta.url);
const domain = researcher.domain;
const absolute = (path) => new URL(path, domain).href;
const link = (label, path) => `[${label}](${absolute(path)})`;
const bulletLink = (label, path, summary) => `- ${link(label, path)}${summary ? `: ${summary}` : ""}`;
const productPath = (product) => product.href ?? `/projects/${product.slug}`;

// Keep the supplied descriptions for the featured entries. List new records
// under their matching headings, using the same canonical paths as the site.
function addIndexEntries(source, heading, entries) {
  const links = entries
    .filter(({ path }) => !source.includes(`](${absolute(path)})`))
    .map(({ title, path, summary }) => bulletLink(title, path, summary));
  if (!links.length) return source;

  const start = source.indexOf(`\n## ${heading}\n`);
  if (start === -1) throw new Error(`Missing llms.txt section: ${heading}`);
  const next = source.indexOf("\n## ", start + 1);
  const end = next === -1 ? source.length : next;
  return `${source.slice(0, end).trimEnd()}\n\n${links.join("\n")}\n${source.slice(end)}`;
}

const template = await readFile(new URL("../public/llms.txt", import.meta.url), "utf8");
const indexSections = [
  ["Software Products", projects.map((product) => ({
    title: product.name, path: productPath(product), summary: product.summary,
  }))],
  ["Research and Publications", publications.map((paper) => ({
    title: paper.title, path: paperPath(paper.slug), summary: `${paper.status}. ${paper.summary}`,
  }))],
  ["Articles and Guides", blogPosts.map((post) => ({
    title: post.title, path: articlePath(post), summary: post.summary,
  }))],
];
const overview = indexSections.reduce(
  (source, [heading, entries]) => addIndexEntries(source, heading, entries),
  template.replaceAll("\r\n", "\n"),
);

const markdown = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });
markdown.use(gfm);
markdown.remove(["script", "style"]);
markdown.addRule("articleHeadings", {
  filter: ["h2", "h3", "h4", "h5", "h6"],
  replacement(content, node) {
    const level = Math.min(6, Number(node.nodeName.slice(1)) + 2);
    return `\n\n${"#".repeat(level)} ${content}\n\n`;
  },
});

async function renderArticle(post) {
  const path = articlePath(post);
  const html = await readFile(new URL(`.${path}.html`, output), "utf8");
  const article = createDocument(html).querySelector("main article");
  if (!article) throw new Error(`Missing exported article body: ${path}`);
  const author = article.querySelector(".article-byline a")?.textContent.trim() || researcher.name;

  for (const child of Array.from(article.children)) {
    if (child.matches("header, .back-link")) article.removeChild(child);
  }
  for (const element of Array.from(article.querySelectorAll("a[href], img[src]"))) {
    const attribute = element.tagName === "IMG" ? "src" : "href";
    element.setAttribute(attribute, new URL(element.getAttribute(attribute), absolute(path)).href);
  }

  return [
    `### ${link(post.title, path)}`,
    `${author} · ${post.publishedAt} · ${post.topic}`,
    markdown.turndown(article),
  ].join("\n\n");
}

function renderProduct(product) {
  // The product page documents the migration formats and their limitations.
  const migration = product.slug === "openhighlights"
    ? "OpenHighlights is DeyIntelligence’s local-first alternative to Web Highlights (WebHighlights). It previews imports from compatible Web Highlights HTML exports and backup JSON. Supported passages, notes, tags and saved-page text are kept locally when the source includes them. Imported entries can stay searchable when their original page anchors are unavailable. Export options include Markdown, HTML and complete JSON backups. The extension requires no account or cloud sync. Chrome permissions and device storage limits apply. Selectable PDF text can be annotated, and scanned image-only PDFs require separate OCR."
    : "";
  return [
    `### ${link(product.name, productPath(product))}`,
    product.summary,
    product.solution,
    product.architecture,
    migration,
    `- Status: ${product.status}. ${product.currentStatus}`,
    `- Capabilities: ${product.capabilities.join("; ")}.`,
    `- Technologies: ${product.technologies.join(", ")}.`,
    product.links?.live && bulletLink("Product download or access", product.links.live),
    product.links?.source && bulletLink("Source code", product.links.source),
  ].filter(Boolean).join("\n\n");
}

function renderPaper(paper) {
  const status = [paper.status, paper.venue, paper.statusNote].filter(Boolean).join(" · ");
  const links = Object.entries(paper.links)
    .filter(([, url]) => url)
    .map(([key, url]) => link(LINK_LABELS[key], url));
  return [
    `### ${link(paper.title, paperPath(paper.slug))}`,
    `${paper.authors.join(", ")} · ${paper.datePublished ?? paper.dateOnline ?? paper.year} · ${status}`,
    paper.summary,
    paper.methods.length && `Methods: ${paper.methods.join(", ")}.`,
    links.length && links.join(" · "),
  ].filter(Boolean).join("\n\n");
}

const articleTexts = await Promise.all(blogPosts.map(renderArticle));
const full = [
  "# DeyIntelligence — Full site reference",
  "> DeyIntelligence is the independent research and software portfolio of Abhishek Dey, also known as Cleo and Дей Абхишек. He is an AI engineer and economics researcher based in Chelyabinsk, Russia.",
  `${link("Official website", "/")} · ${link("Concise site index", "/llms.txt")}`,
  "## Academic biography",
  link("Canonical profile for Abhishek Dey", researcher.canonicalProfileUrl),
  researcherBio,
  researcherBackground,
  ...experience.map(({ title, paragraphs }) => `### ${title}\n\n${paragraphs.join("\n\n")}`),
  `${link("Research overview", "/research")} · ${link("Contact", "/#contact")}`,
  `Email: ${researcher.email}`,
  [
    link("ORCID", researcher.profiles.orcid),
    link("Google Scholar", researcher.profiles.scholar),
    link("OSF", researcher.profiles.osf),
    link("GitHub", researcher.profiles.github),
    link("LinkedIn", researcher.profiles.linkedin),
  ].join(" · "),
  "## Software products",
  `${link("All projects", "/projects")} · ${link("Ozon Price Tracker in Russian", "/ru/ozon-price-tracker")}`,
  ...projects.toSorted((a, b) => Number(b.slug === "openhighlights") - Number(a.slug === "openhighlights")).map(renderProduct),
  "## Research publications and preprints",
  link("Canonical bibliography", publicationsPath),
  ...publications.map(renderPaper),
  "## Original articles",
  link("Canonical article index", articlesPath),
  ...articleTexts,
].join("\n\n");

await Promise.all([
  writeFile(new URL("llms.txt", output), `${overview.trimEnd()}\n`, "utf8"),
  writeFile(new URL("llms-full.txt", output), `${full.trimEnd()}\n`, "utf8"),
]);
