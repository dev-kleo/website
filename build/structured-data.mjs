// Next's metadata API emits meta elements. Convert the structured-data payload
// in the static HTML head without changing the React page's hydrated body.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = new URL("../out/", import.meta.url);
for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".html")) continue;

  const path = join(entry.parentPath, entry.name);
  const html = await readFile(path, "utf8");
  const result = html.replace(/<head>[\s\S]*?<\/head>/i, (head) =>
    head.replace(/<meta name="deyintelligence-jsonld" content="([A-Za-z0-9+/=]+)"\s*\/?>/g, (_, encoded) => {
      const json = Buffer.from(encoded, "base64").toString("utf8");
      JSON.parse(json);
      return `<script type="application/ld+json">${json}</script>`;
    }),
  );
  if (result !== html) await writeFile(path, result);
}
