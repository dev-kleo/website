import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/", import.meta.url);
const domain = "https://deyintelligence.com";
const person = `${domain}/abhishek-dey#person`;
const organization = `${domain}/#organization`;
const read = (file) => readFile(new URL(file, output), "utf8");

function metadata(html) {
  const head = html.match(/<head>(.*?)<\/head>/s)?.[1];
  assert.ok(head);
  const metas = new Map(
    Array.from(head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"\s*\/?>/g),
      ([, name, content]) => [name, content]),
  );
  for (const tag of ["og:title", "og:description", "og:url", "og:type", "twitter:card", "twitter:title", "twitter:description"]) {
    assert.ok(metas.get(tag), `Missing ${tag}`);
  }
  assert.ok(head.includes(`<link rel="canonical" href="${metas.get("og:url")}"`));
  return metas;
}

function readSchema(html) {
  const script = html.split("</head>")[0].match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(script);
  return JSON.parse(script[1]);
}

test("homepage and researcher profile share the canonical academic identity", async () => {
  for (const file of ["index.html", "abhishek-dey.html"]) {
    const html = await read(file);
    metadata(html);
    const schema = readSchema(html);
    const byId = Object.fromEntries(schema["@graph"].map((item) => [item["@id"], item]));
    assert.equal(byId[person].name, "Abhishek Dey");
    assert.deepEqual(byId[person].alternateName, ["Дей Абхишек"]);
    assert.equal(byId[person].affiliation["@id"], organization);
    assert.equal(byId[organization].founder["@id"], person);
    assert.equal(byId[person].sameAs.length, 5);
    if (file === "index.html") {
      for (const path of ["/abhishek-dey", "/publications", "/projects"]) {
        assert.ok(html.includes(`href="${path}"`));
      }
    }
  }
});

test("exported paper pages have canonical metadata, bylines, and crawlable citations", async () => {
  const index = await read("publications.html");
  metadata(index);
  const slugs = [...new Set(Array.from(index.matchAll(/href="\/publications\/([a-z0-9-]+)"/g), ([, slug]) => slug))];
  assert.ok(slugs.length > 0);
  const sitemap = await read("sitemap.xml");
  for (const path of ["/", "/abhishek-dey", "/publications", ...slugs.map((slug) => `/publications/${slug}`)]) {
    assert.ok(sitemap.includes(`<loc>${domain}${path}</loc>`));
  }

  for (const slug of slugs) {
    const html = await read(`publications/${slug}.html`);
    const meta = metadata(html);
    assert.ok(meta.get("citation_title"));
    assert.equal(meta.get("citation_author"), "Abhishek Dey");
    const schema = readSchema(html);
    assert.equal(schema["@type"], "ScholarlyArticle");
    assert.equal(schema.author["@id"], person);
    assert.equal(schema.publisher["@id"], organization);
    assert.ok(html.includes("Copy BibTeX"));
    const citationDate = meta.get("citation_publication_date") ?? meta.get("citation_online_date") ?? "";
    const lastModified = sitemap.match(new RegExp(`<loc>${domain}/publications/${slug}</loc>\\s*<lastmod>([^<]+)</lastmod>`))?.[1];
    assert.match(lastModified ?? "", /^\d{4}-\d{2}-\d{2}$/, slug);
    if (schema.datePublished) assert.equal(lastModified, schema.datePublished);
    assert.match(citationDate, /^\d{4}(?:\/\d{2}\/\d{2})?$/);
    if (schema.datePublished) {
      assert.equal(meta.get("citation_publication_date"), schema.datePublished.replaceAll("-", "/"));
    }
    const doi = meta.get("citation_doi");
    if (doi) {
      assert.match(doi, /^10\.\d{4,9}\/\S+$/);
      assert.equal(schema.identifier.value, `https://doi.org/${doi}`);
      assert.ok(schema.sameAs.includes(schema.identifier.value));
    }
    const bibtex = html.match(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/)?.[1];
    assert.ok(bibtex);
    assert.ok(bibtex.startsWith(`@${schema.datePublished ? "misc" : "unpublished"}{${slug},`));
    assert.ok(bibtex.includes("author = {Abhishek Dey}"));
    assert.ok(bibtex.includes(`year = {${citationDate.slice(0, 4)}}`));
    assert.ok(!doi || bibtex.includes(`doi = {${doi}}`));
    for (const acronym of schema.headline.match(/\b(?:AI|RAG|LLMs?)\b/g) ?? []) {
      assert.ok(bibtex.includes(`{${acronym}}`));
    }
    const pdf = meta.get("citation_pdf_url");
    if (pdf) {
      assert.equal(new URL(".", pdf).href, `${domain}/publications/`);
      const bytes = await readFile(new URL(new URL(pdf).pathname.slice(1), output));
      assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    }
  }
  const robots = await read("robots.txt");
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${domain}/sitemap.xml`));
});

test("publications view links to the paper pages and real external sources", async () => {
  const html = await read("publications.html");
  metadata(html);
  assert.ok(html.includes('href="/publications/rag-assistants-higher-education"'));
  assert.doesNotMatch(html, /href="(?:|https:\/\/example\.(?:com|org|net)[^"]*)"/);
});

test("the sitemap covers canonical pages with complete metadata and semantic HTML", async () => {
  const sitemap = await read("sitemap.xml");
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url);
  assert.equal(new Set(urls).size, urls.length);
  const lastModifiedByUrl = new Map(
    Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g),
      ([, url, lastModified]) => [url, lastModified]),
  );
  for (const path of ["/", "/research", "/abhishek-dey", "/projects", "/openhighlights",
    "/ozon-price-tracker", "/ru/ozon-price-tracker", "/uniassist", "/save-image-as", "/flappy-bird"]) {
    assert.match(lastModifiedByUrl.get(domain + path) ?? "", /^\d{4}-\d{2}-\d{2}$/, path);
  }
  for (const path of ["/save-image-as/privacy", "/flappy-bird/privacy", "/flappy-bird/privacy/ru"]) {
    assert.ok(!urls.includes(domain + path), path);
    assert.ok(await read(`${path.slice(1)}.html`));
  }
  for (const path of ["/", "/research", "/projects", "/abhishek-dey", "/publications"]) {
    assert.ok(urls.includes(domain + path));
  }

  const titles = new Set();
  for (const url of urls) {
    const { origin, pathname } = new URL(url);
    assert.equal(origin, domain);
    const html = await read(pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`);
    const meta = metadata(html);
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title && !titles.has(title), url);
    titles.add(title);
    assert.equal(meta.get("og:url"), url);
    assert.match(meta.get("description").replace(/&(?:#x[0-9a-f]+|#\d+|[a-z]+);/gi, "x"), /^.{140,160}$/u, url);
    assert.ok(meta.get("og:image") && meta.get("twitter:image"), url);
    assert.doesNotMatch(meta.get("robots") ?? "", /noindex|nofollow/i);
    assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, url);
    assert.equal([...html.matchAll(/<main(?:\s|>)/g)].length, 1, url);
    for (const [img] of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(img, /\balt="[^"]*"/, url);
    }
  }
});

test("crawler allowances and app structured data are exported", async () => {
  const robots = await read("robots.txt");
  for (const bot of ["Googlebot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"]) {
    assert.ok(robots.includes(`User-Agent: ${bot}\n`));
  }
  assert.doesNotMatch(robots, /^Disallow:\s*\/$/m);

  const homepage = readSchema(await read("index.html"));
  const identity = homepage["@graph"].find((item) => item["@id"] === person);
  assert.equal(identity.jobTitle, "Independent Researcher and Software Developer");
  assert.equal(identity.email, "hello.deyabhishek@gmail.com");

  for (const file of ["projects", "openhighlights", "save-image-as", "ozon-price-tracker", "ru/ozon-price-tracker", "flappy-bird", "uniassist"]) {
    const schema = readSchema(await read(`${file}.html`));
    const nodes = schema["@graph"] ?? [schema];
    assert.ok(nodes.some((node) => [node["@type"]].flat().includes("SoftwareApplication")), file);
    if (!["flappy-bird", "uniassist"].includes(file)) {
      assert.ok(nodes.some((node) => node["@type"] === "FAQPage"), file);
    }
  }
});
