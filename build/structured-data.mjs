// Next's metadata API emits meta elements. Convert the structured-data payload
// in the static HTML head without changing the React page's hydrated body.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const output = new URL("../out/", import.meta.url);
// The shared Next layout defaults to English. Write the Russian language into
// the exported documents so it is available before client-side navigation.
const russianPages = new Set(["ru/ozon-price-tracker.html", "flappy-bird/privacy/ru.html"]);
for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".html")) continue;

  const path = join(entry.parentPath, entry.name);
  const html = await readFile(path, "utf8");
  const page = relative(fileURLToPath(output), path).split(sep).join("/");
  const document = russianPages.has(page) ? html.replace('<html lang="en"', '<html lang="ru"') : html;
  const result = document.replace(/<head>[\s\S]*?<\/head>/i, (head) =>
    head.replace(/<meta name="deyintelligence-jsonld" content="([A-Za-z0-9+/=]+)"\s*\/?>/g, (_, encoded) => {
      const json = Buffer.from(encoded, "base64").toString("utf8");
      JSON.parse(json);
      return `<script type="application/ld+json">${json}</script>`;
    }),
  );
  if (result !== html) await writeFile(path, result);
}
