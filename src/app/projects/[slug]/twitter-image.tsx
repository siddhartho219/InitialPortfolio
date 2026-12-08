// Without this, project pages would inherit the site-wide twitter-image.
import { projects } from "@/data/projects";
import { OG_CONTENT_TYPE, OG_SIZE, projectOgImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Siddartho Sarker Bipro";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectTwitterImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return new Response("Not found", { status: 404 });
  return projectOgImage(project.title, project.outcome ?? project.description);
}
