# DeyIntelligence Website

Personal website and portfolio for Abhishek Dey, built with
[vinext](https://github.com/cloudflare/vinext), Next.js, and optional
Cloudflare D1 + Drizzle support.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This starter does not use `wrangler.jsonc`.

## Included Shape

- edit site code under `app/`
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `db/schema.ts` starts intentionally empty
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

OpenAI workspace sites can read the current user's email from
`oai-authenticated-user-email`.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: build the static Next.js export
- `npm test`: run the production build
- `npm run db:generate`: generate Drizzle migrations after schema changes

## Cloudflare Pages

The production website is configured as a static Next.js export for Cloudflare
Pages. Connect the GitHub repository in **Workers & Pages** and use:

- Framework preset: `Next.js (Static HTML Export)`
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: repository root
- Production branch: `main`
- Node.js version: `22.13.0` (pinned in `.nvmrc`)

No application environment variables are required. `NEXT_PUBLIC_SITE_URL` is an
optional build-time override and should be `https://deyintelligence.com` if set.

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)

## Adding a publication

Add a record to `app/publications-data.ts` with a stable slug, title, authors,
summary, and research categories. Once a version is public, add its full
abstract, publication date, venue, DOI, and verified preprint, PDF and code
links as available. BibTeX is generated from the record unless you provide an
override. The publications index, paper pages, and sitemap use this
list.

For Google Scholar, put an authorized PDF in `public/publications/` and set
`pdfUrl` to `/publications/<filename>.pdf`. The paper page includes
`citation_pdf_url` when the PDF is in the same URL directory. Add the source
and license information when republishing a PDF.

Edit the academic profiles and research topics in `app/researcher.ts`.
Run `npm run build` followed by `node tests/rendered-html.test.mjs` to
audit the exported pages.

## Production crawler access

The export generates `out/robots.txt` and `out/sitemap.xml`. For
`deyintelligence.com`, disable Cloudflare’s managed `robots.txt` if it inserts
crawler blocks, and check the zone’s AI Crawl Control and security rules for
the six explicitly allowed crawlers. Verify the public `/robots.txt` and
crawler responses after deploying.

## Crawler text files

`public/llms.txt` is the editorial source for the concise index. The production
build refreshes its project, publication, and article links from the same
records used by the site. It also generates `out/llms-full.txt` from the
researcher profile, project and publication records, and the exported article
bodies. Add new entries to the existing data modules and publish as usual.
Both text files are deployed as UTF-8 static assets.
