import type { MetadataRoute } from "next";
import { researcher } from "./researcher";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: ["Googlebot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"],
        allow: "/",
      },
    ],
    sitemap: `${researcher.domain}/sitemap.xml`,
  };
}
