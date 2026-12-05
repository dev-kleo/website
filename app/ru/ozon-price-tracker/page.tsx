import type { Metadata } from "next";
import { structuredData } from "../../academic-seo";
import { profile } from "../../site-config";
import { en, ru } from "../../ozon-price-tracker/copy";
import { DocumentLanguage } from "./DocumentLanguage";
import { Landing, priceTrackerSchema } from "../../ozon-price-tracker/Landing";

export const metadata: Metadata = {
  other: structuredData(priceTrackerSchema(ru)),
  title: ru.title,
  description: ru.description,
  alternates: { canonical: ru.path, languages: { en: en.path, ru: ru.path, "x-default": en.path } },
  openGraph: { type: "website", locale: "ru_RU", alternateLocale: ["en_US"], siteName: profile.brand, title: ru.title, description: ru.description, url: ru.path, images: [{ url: "/og-v2.png", width: 1731, height: 909, alt: "DeyIntelligence — Abhishek Dey, Independent Researcher and Software Developer" }] },
  twitter: { card: "summary_large_image", title: ru.title, description: ru.description, images: ["/og-v2.png"] },
};

export default function OzonPriceTrackerRuPage() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang = 'ru';" }} />
    <DocumentLanguage />
    <Landing c={ru} />
  </>;
}
