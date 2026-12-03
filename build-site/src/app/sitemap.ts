import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = process.env.NEXT_PUBLIC_BUILD_SITE_URL ?? "https://build.ecommercesolutions.co.ke";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/packages", "/portfolio", "/book"];
  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
