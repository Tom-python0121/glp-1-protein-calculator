import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE = "https://panvane.com";

// Keep in step with the pages in `src/app` and the canonical URL of each page.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] =
    [
      { path: "", priority: 1, changeFrequency: "monthly" },
      { path: "/glp-1-protein-calculator", priority: 1, changeFrequency: "monthly" },
      { path: "/how-it-works", priority: 0.7, changeFrequency: "yearly" },
      { path: "/about", priority: 0.5, changeFrequency: "yearly" },
      { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
      { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
      { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
      { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
    ];

  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE}${path}`,
    priority,
    changeFrequency,
  }));
}
