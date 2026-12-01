import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/skills", "/projects", "/blog", "/contact"];
  return [...pages.map((path) => ({ url: `${site.url}${path}/`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })), ...projects.map(({ slug }) => ({ url: `${site.url}/projects/${slug}/`, changeFrequency: "monthly" as const, priority: 0.6 }))];
}
