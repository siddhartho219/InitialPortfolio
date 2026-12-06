import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getPublishedBlogPosts } from "@/lib/getBlogs";

export const revalidate = 300;

function parseLastModified(value?: string): Date {
  if (!value) return new Date();
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://siddartho.vercel.app";
  const posts = (await getPublishedBlogPosts()) ?? [];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: parseLastModified(post.publishedDate),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
    },
    ...projectRoutes,
    ...blogRoutes,
  ];
}
