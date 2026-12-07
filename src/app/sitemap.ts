import type { MetadataRoute } from "next";
import { services, projects } from "@/data/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cla.deardale.web.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/tentang", "/layanan", "/portfolio", "/proses-kerja", "/kontak"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${base}/layanan/${s.slug}`,
    lastModified: new Date(),
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${base}/portfolio/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}