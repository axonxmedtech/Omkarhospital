import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";
import heroImage from "@/assets/images/hospital-front.jpg";
import aboutImage from "@/assets/images/caring-hands.jpg";
import roomImage from "@/assets/images/examination-room.jpg";

/** Pages with the photos on them, so they can show up in image search too. */
const pageImages: Record<string, string[]> = {
  "/": [heroImage.src, aboutImage.src],
  "/about": [roomImage.src, heroImage.src],
  "/services": services.map((s) => s.image.src),
};

const priority: Record<string, number> = {
  "/": 1,
  "/services": 0.9,
  "/contact": 0.9,
  "/doctors": 0.8,
  "/about": 0.7,
};

/** Bump when page content changes, so search engines know to re-crawl. */
const lastModified = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.nav.map(({ href }) => ({
    url: absoluteUrl(href),
    lastModified,
    changeFrequency: href === "/" ? "weekly" : "monthly",
    priority: priority[href] ?? 0.7,
    images: (pageImages[href] ?? []).map((src) => absoluteUrl(src)),
  }));
}
