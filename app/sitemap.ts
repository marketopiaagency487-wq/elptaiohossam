import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projectList } from "@/lib/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return projectList.map((p) => ({ url: `${site.url}${p.path === "/" ? "" : p.path}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: p.path === "/" ? 1 : 0.9 }));
}
