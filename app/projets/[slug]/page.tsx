import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/app/components/ProjectDetail";
import { projects } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  const title = `${project.title.fr} - Valentin Gil`;
  const description = [
    project.description.fr,
    `Date : ${project.date.fr}`,
    `Catégorie : ${project.category.fr}`,
    `Tags : ${project.tags.join(", ")}`,
  ].join(" · ");
  const video = project.media.find((media) => media.type !== "image");
  const image =
    (video?.type === "video" || video?.type === "youtube"
      ? video.poster
      : undefined) ??
    (video?.type === "youtube"
      ? `https://img.youtube.com/vi/${encodeURIComponent(video.videoId)}/hqdefault.jpg`
      : undefined) ??
    project.media.find((media) => media.type === "image")?.src ??
    "/thumbnail.png";
  const videoUrl =
    video?.type === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.videoId)}`
      : video?.type === "video"
        ? video.src
        : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/projets/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/projets/${project.slug}`,
      siteName: "Valentin Gil - Communication visuelle & création de contenu",
      locale: "fr_FR",
      type: "article",
      images: [
        {
          url: image,
          alt: project.media.find((media) => media.type !== "youtube")?.alt.fr ??
            project.title.fr,
        },
      ],
      tags: project.tags,
      ...(videoUrl
        ? {
            videos: [
              {
                url: videoUrl,
                ...(video?.type === "youtube"
                  ? { type: "text/html" }
                  : video?.type === "video" &&
                      /\.mp4(?:$|\?)/i.test(video.src)
                    ? { type: "video/mp4" }
                    : {}),
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: image,
          alt: project.media.find((media) => media.type !== "youtube")?.alt.fr ??
            project.title.fr,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
