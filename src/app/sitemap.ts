import type { MetadataRoute } from "next";
import { knowledgeRevisionOn, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const lastModified = new Date(`${knowledgeRevisionOn}T00:00:00Z`);

const routes: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/understand", priority: 0.9, changeFrequency: "monthly" },
  { path: "/regime", priority: 0.9, changeFrequency: "monthly" },
  { path: "/documents", priority: 0.8, changeFrequency: "monthly" },
  { path: "/prepare", priority: 0.8, changeFrequency: "monthly" },
  { path: "/rules", priority: 0.8, changeFrequency: "monthly" },
  { path: "/itr", priority: 0.7, changeFrequency: "monthly" },
  { path: "/reconcile", priority: 0.7, changeFrequency: "monthly" },
  { path: "/my-situation", priority: 0.6, changeFrequency: "monthly" },
  { path: "/sources", priority: 0.5, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "/" : `${route.path}/`}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
