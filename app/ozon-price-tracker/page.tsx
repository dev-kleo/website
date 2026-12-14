import type { Metadata } from "next";
import { structuredData } from "../academic-seo";
import { profile } from "../site-config";
import { en, ru } from "./copy";
import { Landing, priceTrackerSchema } from "./Landing";

export const metadata: Metadata = {
  other: structuredData(priceTrackerSchema(en)),
  title: en.title,
  description: en.description,
  alternates: { canonical: en.path, languages: { en: en.path, ru: ru.path, "x-default": en.path } },
  openGraph: { type: "website", locale: "en_US", alternateLocale: ["ru_RU"], siteName: profile.brand, title: en.title, description: en.description, url: en.path, images: [{ url: "/og-v2.png", width: 1731, height: 909, alt: "DeyIntelligence — Abhishek Dey, Software Engineer and AI Researcher" }] },
  twitter: { card: "summary_large_image", title: en.title, description: en.description, images: ["/og-v2.png"] },
};

export default function OzonPriceTrackerPage() {
  return <Landing c={en} />;
}
