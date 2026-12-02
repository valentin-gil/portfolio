"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectMedia } from "@/lib/projects";
import { useLanguage } from "@/lib/useLanguage";

interface ProjectCardProps {
  project: Project;
}

function MediaPreview({
  media,
  title,
  language,
}: {
  media: ProjectMedia;
  title: string;
  language: "fr" | "en";
}) {
  const [youtubeThumbnailIndex, setYoutubeThumbnailIndex] = useState(0);
  const [youtubeThumbnailFailed, setYoutubeThumbnailFailed] = useState(false);
  const youtubeThumbnailSources =
    media.type === "youtube"
      ? [
          ...(media.poster ? [media.poster] : []),
          ...["maxresdefault", "sddefault", "hqdefault"].map(
            (quality) =>
              `https://img.youtube.com/vi/${encodeURIComponent(media.videoId)}/${quality}.jpg`
          ),
        ]
      : [];

  if (media.type === "youtube") {
    if (youtubeThumbnailFailed) {
      return (
        <div className="flex h-full items-center justify-center bg-gray-200 text-xl font-bold text-gray-500 dark:bg-[#222] dark:text-gray-400">
          {title}
        </div>
      );
    }

    return (
      <Image
        src={youtubeThumbnailSources[youtubeThumbnailIndex]}
        alt={media.alt[language] || title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
        onError={() => {
          if (youtubeThumbnailIndex < youtubeThumbnailSources.length - 1) {
            setYoutubeThumbnailIndex((index) => index + 1);
          } else {
            setYoutubeThumbnailFailed(true);
          }
        }}
        onLoad={(event) => {
          if (
            !media.poster &&
            event.currentTarget.naturalWidth < 300 &&
            youtubeThumbnailIndex < youtubeThumbnailSources.length - 1
          ) {
            setYoutubeThumbnailIndex((index) => index + 1);
          }
        }}
        className="object-cover"
      />
    );
  }

  if (media.type === "video") {
    return (
      <video
        src={media.src}
        poster={media.poster}
        className="w-full h-full object-cover"
        muted
        playsInline
        preload="metadata"
        aria-label={media.alt[language]}
      />
    );
  }

  return (
    <Image
      src={media.src}
      alt={media.alt[language] || title}
      fill
      sizes="(max-width: 768px) 50vw, 25vw"
      className="object-cover"
    />
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { t, language } = useLanguage();
  const title = project.title[language];
  const media = project.media.slice(0, 3);

  const renderMedia = () => {
    if (media.length === 1) {
      return (
        <div className="relative h-full bg-gray-900">
          <MediaPreview media={media[0]} title={title} language={language} />
        </div>
      );
    }

    if (media.length === 2) {
      return (
        <div className="grid h-full grid-cols-2 gap-2">
          <div className="relative h-full">
            <MediaPreview media={media[0]} title={title} language={language} />
          </div>
          <div className="relative h-full">
            <MediaPreview media={media[1]} title={title} language={language} />
          </div>
        </div>
      );
    }

    if (media.length >= 3) {
      return (
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
          <div className="relative row-span-2 h-full">
            <MediaPreview media={media[0]} title={title} language={language} />
          </div>
          <div className="relative h-full">
            <MediaPreview media={media[1]} title={title} language={language} />
          </div>
          <div className="relative h-full">
            <MediaPreview media={media[2]} title={title} language={language} />
          </div>
        </div>
      );
    }

    return (
      <div className="flex h-full items-center justify-center bg-gray-200 text-2xl font-bold text-gray-500 dark:bg-[#222] dark:text-gray-400">
        {title}
      </div>
    );
  };

  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group flex min-h-[25.5rem] cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:bg-gray-50 hover:shadow-md sm:min-h-[25.5rem] md:min-h-[25.5rem] md:max-lg:min-h-[25.5rem] dark:bg-[#1a1a1a] dark:hover:bg-[#222222]"
    >
      <div className="group relative h-52 shrink-0 overflow-hidden transition-[height] duration-300 ease-out group-hover:h-56">
        {renderMedia()}
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="text-white text-center">
            <span className="text-xl font-bold flex items-center gap-2">
              {t.projects.viewDetails}
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold text-[#191919] dark:text-white mb-2 translate-y-[-1px]">
          {title}
        </h3>
        <p className="mb-4 line-clamp-2 whitespace-pre-line text-base leading-relaxed text-gray-700 dark:text-gray-300">
          {project.cardDescription?.[language] ?? project.description[language]}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {project.date[language]}
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag.en}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-750 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {tag[language]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
