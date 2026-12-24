import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/data/portfolio";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => "/projects/" + p.slug)].map((path) => ({
    url: new URL(path, site).href,
  }));
}
