import type { MetadataRoute } from "next";
import { listCourses, listLearningPaths } from "@/lib/lms-service";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || "http://localhost:3005";
  const staticRoutes = [
    "",
    "/courses",
    "/full-courses",
    "/tips-tricks",
    "/playground",
    "/learning-paths",
    "/categories",
    "/practice",
    "/projects",
    "/resources",
    "/about",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const courses = listCourses({ pageSize: 100 }).items.map((c) => ({
    url: `${baseUrl}/courses/${c.slug}`,
    lastModified: new Date(),
  }));

  const paths = listLearningPaths().map((p) => ({
    url: `${baseUrl}/learning-paths/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...courses, ...paths];
}
