"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ProjectCard from "./ProjectCard";
import { projects, type Project } from "@/lib/projects";
import { useLanguage } from "@/lib/useLanguage";

export default function ProjectDetail({ project }: { project: Project }) {
  const { language, t } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [imageAspectRatios, setImageAspectRatios] = useState<
    Record<string, number>
  >({});
  const [visibleOtherProjects, setVisibleOtherProjects] = useState(2);
  const [lightboxSlideDirection, setLightboxSlideDirection] = useState<
    "next" | "previous" | null
  >(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const images = project.media.filter((media) => media.type === "image");
  const videos = project.media.filter((media) => media.type !== "image");
  const visibleImages = images.length > 3 ? images.slice(0, 4) : images;
  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  const moveImage = useCallback(
    (direction: number) => {
      if (images.length < 2) {
        return;
      }

      const currentIndex = activeImageIndex ?? 0;
      const nextIndex =
        (currentIndex + direction + images.length) % images.length;
      setLightboxSlideDirection(direction > 0 ? "next" : "previous");
      setActiveImageIndex(nextIndex);
    },
    [activeImageIndex, images.length]
  );

  const openImage = (index: number) => {
    setLightboxSlideDirection(null);
    setActiveImageIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxSlideDirection(null);
    setActiveImageIndex(null);
  }, []);

  useEffect(() => {
    closeLightbox();
    setActiveSlideIndex(0);
    setVisibleOtherProjects(2);
    carouselRef.current?.scrollTo({ left: 0 });
  }, [closeLightbox, project.slug]);

  useEffect(() => {
    if (activeImageIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveImage(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveImage(-1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex, closeLightbox, images.length, moveImage]);

  const currentImageIndex = activeImageIndex ?? 0;
  const lightboxImage =
    activeImageIndex === null ? undefined : images[activeImageIndex];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-32 pb-24 dark:bg-[#121212]">
        <article className="mx-auto max-w-7xl px-6 sm:px-12">
          <section className="mx-auto mb-12 max-w-6xl space-y-8">
            {videos.map((media) => (
              <div
                key={media.type === "youtube" ? media.videoId : media.src}
                className="relative aspect-video overflow-hidden rounded-2xl bg-black"
              >
                {media.type === "youtube" ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(media.videoId)}`}
                    title={media.alt[language]}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <video
                    src={media.src}
                    poster={media.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                    aria-label={media.alt[language]}
                  />
                )}
              </div>
            ))}

            {visibleImages.length > 0 && (
              <div>
                <div
                  ref={carouselRef}
                  onScroll={(event) => {
                    const carousel = event.currentTarget;
                    const slides =
                      carousel.querySelectorAll<HTMLElement>("[data-slide]");
                    let nearestIndex = 0;
                    let nearestDistance = Number.POSITIVE_INFINITY;

                    slides.forEach((slide, index) => {
                      const distance = Math.abs(
                        slide.offsetLeft - carousel.scrollLeft
                      );
                      if (distance < nearestDistance) {
                        nearestDistance = distance;
                        nearestIndex = index;
                      }
                    });

                    setActiveSlideIndex(nearestIndex);
                  }}
                  className="relative flex snap-x snap-mandatory gap-3 touch-pan-x overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden"
                >
                  {images.map((image, index) => (
                    <button
                      key={image.src}
                      data-slide
                      type="button"
                      onClick={() => openImage(index)}
                      aria-label={`${image.alt[language]} — ${t.projects.openImage}`}
                      style={{ aspectRatio: imageAspectRatios[image.src] ?? 4 / 3 }}
                      className="relative w-[calc(100%-0.75rem)] flex-none snap-start self-start overflow-hidden rounded-2xl bg-black text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt[language]}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 639px) 100vw, 0px"
                        onLoad={(event) => {
                          const { naturalWidth, naturalHeight } =
                            event.currentTarget;
                          if (naturalWidth > 0 && naturalHeight > 0) {
                            const aspectRatio = naturalWidth / naturalHeight;
                            setImageAspectRatios((ratios) =>
                              ratios[image.src] === aspectRatio
                                ? ratios
                                : { ...ratios, [image.src]: aspectRatio }
                            );
                          }
                        }}
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>

                {images.length > 1 && (
                  <div className="mt-4 flex flex-col items-center gap-2 sm:hidden">
                    <div className="flex items-center justify-center gap-2">
                      {images.map((image, index) => (
                        <button
                          key={image.src}
                          type="button"
                          onClick={() => {
                            const carousel = carouselRef.current;
                            const slide =
                              carousel?.querySelectorAll<HTMLElement>(
                                "[data-slide]"
                              )[index];
                            if (carousel && slide) {
                              carousel.scrollTo({
                                left: slide.offsetLeft,
                                behavior: "smooth",
                              });
                            }
                          }}
                          aria-label={`${index + 1} / ${images.length}`}
                          aria-current={
                            activeSlideIndex === index ? "true" : undefined
                          }
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            activeSlideIndex === index
                              ? "w-4 bg-gray-900 dark:bg-white"
                              : "w-1.5 bg-gray-400 dark:bg-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {activeSlideIndex + 1} / {images.length}
                    </span>
                  </div>
                )}

                <div
                  className={`hidden grid-cols-1 gap-3 sm:grid sm:grid-cols-2 ${
                    images.length === 3
                      ? "sm:grid-rows-[12rem_12rem]"
                      : images.length > 3
                        ? "sm:grid-rows-[9rem_9rem_9rem]"
                        : ""
                  }`}
                >
                  {visibleImages.map((image, index) => {
                    const isOverflowPreview = images.length > 3 && index === 3;
                    const layoutClass =
                      images.length === 1
                        ? "aspect-video"
                        : images.length === 2
                          ? "aspect-[4/3]"
                          : index === 0
                            ? images.length > 3
                              ? "h-56 sm:row-span-3 sm:h-full"
                              : "h-56 sm:row-span-2 sm:h-full"
                            : "h-56 sm:h-auto";

                    return (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => openImage(index)}
                        aria-label={
                          isOverflowPreview
                            ? t.projects.viewMorePhotos
                            : `${image.alt[language]} — ${t.projects.openImage}`
                        }
                        className={`relative block w-full overflow-hidden rounded-2xl bg-black text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${layoutClass}`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt[language]}
                          fill
                          priority={index === 0}
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 576px"
                          className={`object-cover ${isOverflowPreview ? "blur-sm" : ""}`}
                        />
                        {isOverflowPreview && (
                          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/45 text-white">
                            <svg
                              className="h-10 w-10"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <circle cx="5" cy="12" r="1.8" />
                              <circle cx="12" cy="12" r="1.8" />
                              <circle cx="19" cy="12" r="1.8" />
                            </svg>
                            <span className="text-sm font-semibold">
                              +{images.length - 3}
                            </span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          <div className="mx-auto max-w-6xl">
            <header className="mb-12">
              <h1 className="mb-5 text-5xl font-bold text-gray-900 dark:text-white sm:text-6xl">
                {project.title[language]}
              </h1>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag.en}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-750 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    {tag[language]}
                  </span>
                ))}
              </div>
              <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">
                {project.date[language]}
              </p>
              <p className="whitespace-pre-line text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                {project.description[language]}
              </p>
            </header>

            {project.links.length > 0 && (
              <section className="mb-16">
                <h2 className="mb-5 text-2xl font-bold text-gray-900 dark:text-white">
                  {t.projects.projectLinks}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#191919] px-5 py-3 font-semibold text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-[#191919]"
                    >
                      {link.label[language]}
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 17L17 7M7 7h10v10"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          {otherProjects.length > 0 && (
            <section className="mt-16 border-t border-gray-200 pt-16 dark:border-gray-800">
              <h2 className="mb-10 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                {t.projects.otherProjects}
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {otherProjects.slice(0, visibleOtherProjects).map((otherProject) => (
                  <ProjectCard key={otherProject.slug} project={otherProject} />
                ))}
              </div>
              {visibleOtherProjects < otherProjects.length && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleOtherProjects((count) =>
                        Math.min(count + 2, otherProjects.length)
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#191919] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-[#191919]"
                  >
                    {t.projects.showMore}
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="m6 9 6 6 6-6"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </section>
          )}
        </article>
      </main>
      <Footer />

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt[language]}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/10 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            autoFocus
            onClick={closeLightbox}
            aria-label={t.projects.closeImage}
            className="absolute right-4 top-4 z-20 flex h-12 w-12 cursor-pointer items-center justify-center text-white transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-8 sm:top-8"
          >
            <svg
              className="h-8 w-8 drop-shadow-md"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M6 6l12 12M18 6 6 18"
                strokeLinecap="round"
                strokeWidth={2}
              />
            </svg>
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => moveImage(-1)}
                aria-label={t.projects.previousImage}
                  className="absolute left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-white transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:h-14 sm:w-14"
              >
                <svg
                  className="h-10 w-10 drop-shadow-md"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="m15 18-6-6 6-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => moveImage(1)}
                aria-label={t.projects.nextImage}
                  className="absolute right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-white transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:h-14 sm:w-14"
              >
                <svg
                  className="h-10 w-10 drop-shadow-md"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="m9 18 6-6-6-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </button>
            </>
          )}
          <div className="relative h-full w-full max-w-6xl">
            <Image
              key={lightboxImage.src}
              src={lightboxImage.src}
              alt={lightboxImage.alt[language]}
              fill
              sizes="100vw"
              className={`object-contain ${
                lightboxSlideDirection === "next"
                  ? "animate-lightbox-slide-next"
                  : lightboxSlideDirection === "previous"
                    ? "animate-lightbox-slide-previous"
                    : ""
              }`}
            />
          </div>
          {images.length > 1 && (
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/80 px-3 py-1 text-sm text-white">
              {currentImageIndex + 1} / {images.length}
            </span>
          )}
        </div>
      )}
    </>
  );
}
