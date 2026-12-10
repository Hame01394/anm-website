
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Photo = {
  id: string | number;
  imageUrl: string;
  caption: string | null;
  altText: string | null;
};

type Event = {
  id: string | number;
  title: string;
  slug: string;
  category: string | null;
  event_date: string | null;
  location: string | null;
  description: string | null;
  featured_image_url: string | null;
  photos: Photo[];
};

type Video = {
  id: string | number;
  title: string;
  slug: string;
  category: string | null;
  vimeo_url: string;
  description: string | null;
  thumbnail_url: string | null;
  video_date: string | null;
};

type Coverage = {
  id: string | number;
  title: string;
  slug: string;
  publisher: string;
  article_url: string;
  category: string | null;
  author: string | null;
  publication_date: string | null;
  description: string | null;
  image_url: string | null;
};

type MediaData = {
  success: boolean;
  events: Event[];
  videos: Video[];
  coverage: Coverage[];
};

type Tab = "events" | "videos" | "coverage";

function formatDate(value: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getVimeoEmbedUrl(value: string) {
  const match = value.match(/(?:vimeo\.com\/(?:video\/)?)(\d+)/);

  if (!match) return null;

  return `https://player.vimeo.com/video/${match[1]}`;
}

function getDisplayImageUrl(value: string | null) {
  if (!value) return "";

  if (value.includes("drive.google.com")) {
    const match =
      value.match(/[?&]id=([^&]+)/) ||
      value.match(/\/d\/([^/]+)/);

    if (match?.[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1600`;
    }
  }

  return value;
}

export default function MediaLibraryPage() {
  const [data, setData] = useState<MediaData>({
    success: false,
    events: [],
    videos: [],
    coverage: [],
  });

  const [activeTab, setActiveTab] = useState<Tab>("events");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMedia() {
      try {
        setLoading(true);

        const response = await fetch("/api/media-library", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load media.");
        }

        const result = await response.json();

        if (!cancelled) {
          setData({
            success: true,
            events: Array.isArray(result.events) ? result.events : [],
            videos: Array.isArray(result.videos) ? result.videos : [],
            coverage: Array.isArray(result.coverage)
              ? result.coverage
              : [],
          });
        }
      } catch {
        if (!cancelled) {
          setError(
            "The Media Library could not be loaded. Please try again later."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMedia();

    return () => {
      cancelled = true;
    };
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: "events", label: "Events & Activities" },
    { id: "videos", label: "Videos & Interviews" },
    { id: "coverage", label: "Media Coverage" },
  ];

  return (
    <main className="min-h-screen bg-[#f8f5ed] text-[#142b45]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142b45] text-white">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute -right-32 -top-40 h-[550px] w-[550px] rounded-full border border-[#c9a45c]" />
          <div className="absolute -right-16 -top-24 h-[420px] w-[420px] rounded-full border border-[#c9a45c]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-white/70">
            <Link href="/" className="transition hover:text-[#c9a45c]">
              Home
            </Link>
            <span>/</span>
            <Link href="/media" className="transition hover:text-[#c9a45c]">
              Newsroom
            </Link>
            <span>/</span>
            <span className="text-[#c9a45c]">Media Library</span>
          </div>

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#c9a45c]">
            Aga’azian National Movement
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Media Library
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Explore photographs, videos, interviews and independent media
            coverage documenting the activities, engagement and public work
            of the Aga’azian National Movement.
          </p>

          <div className="mt-10 flex flex-wrap gap-8 border-t border-white/15 pt-7">
            <div>
              <p className="text-3xl font-bold text-[#c9a45c]">
                {data.events.length}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/65">
                Events
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-[#c9a45c]">
                {data.videos.length}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/65">
                Videos
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-[#c9a45c]">
                {data.coverage.length}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/65">
                Publications
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#b18d45]">
            Explore our collection
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Documenting Our Work
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#142b45]/70">
            Browse our public collection of events, audiovisual material and
            external publications.
          </p>
        </div>

        {/* TABS */}
        <div className="mb-12 flex flex-wrap border-b border-[#142b45]/15">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-5 py-4 text-sm font-bold transition md:px-8 ${
                activeTab === tab.id
                  ? "border-[#c9a45c] text-[#142b45]"
                  : "border-transparent text-[#142b45]/50 hover:text-[#142b45]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="py-20 text-center text-[#142b45]/60">
            Loading Media Library...
          </div>
        )}

        {!loading && error && (
          <div className="border border-red-200 bg-red-50 p-6 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* EVENTS */}
            {activeTab === "events" && (
              <div>
                {data.events.length === 0 ? (
                  <EmptyState message="No published events or photographs are available yet." />
                ) : (
                  <div className="space-y-16">
                    {data.events.map((event) => {
                      const photos =
                        event.photos?.length > 0
                          ? event.photos
                          : event.featured_image_url
                            ? [
                                {
                                  id: event.id,
                                  imageUrl: event.featured_image_url,
                                  caption: null,
                                  altText: event.title,
                                },
                              ]
                            : [];

                      return (
                        <article
                          key={event.id}
                          className="border-b border-[#142b45]/15 pb-14"
                        >
                          <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                            <div>
                              {event.category && (
                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#b18d45]">
                                  {event.category}
                                </p>
                              )}

                              <h3 className="text-2xl font-bold md:text-3xl">
                                {event.title}
                              </h3>

                              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#142b45]/60">
                                {event.event_date && (
                                  <span>{formatDate(event.event_date)}</span>
                                )}

                                {event.location && (
                                  <span>{event.location}</span>
                                )}
                              </div>
                            </div>

                            <p className="text-sm text-[#142b45]/50">
                              {photos.length}{" "}
                              {photos.length === 1 ? "photograph" : "photographs"}
                            </p>
                          </div>

                          {event.description && (
                            <p className="mb-7 max-w-3xl leading-7 text-[#142b45]/70">
                              {event.description}
                            </p>
                          )}

                          {photos.length > 0 && (
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                              {photos.map((photo) => (
                                <button
                                  key={photo.id}
                                  type="button"
                                  onClick={() => setSelectedPhoto(photo)}
                                  className="group relative aspect-[4/3] overflow-hidden bg-[#142b45]/10 text-left"
                                >
                                  <img
                                    src={getDisplayImageUrl(photo.imageUrl)}
                                    alt={photo.altText || event.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                  />

                                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/65 via-transparent to-transparent p-5 opacity-0 transition group-hover:opacity-100">
                                    <span className="text-sm font-semibold text-white">
                                      {photo.caption || "View photograph"}
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* VIDEOS */}
            {activeTab === "videos" && (
              <div>
                {data.videos.length === 0 ? (
                  <EmptyState message="No published videos or interviews are available yet." />
                ) : (
                  <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                    {data.videos.map((video) => {
                      const embedUrl = getVimeoEmbedUrl(video.vimeo_url);

                      return (
                        <article key={video.id} className="min-w-0">
                          {embedUrl ? (
                            <div className="relative aspect-video overflow-hidden bg-[#142b45]">
                              <iframe
                                src={embedUrl}
                                title={video.title}
                                className="absolute inset-0 h-full w-full"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                              />
                            </div>
                          ) : (
                            <div className="flex aspect-video items-center justify-center bg-[#142b45] p-6 text-center text-white/70">
                              Vimeo video URL is unavailable or invalid.
                            </div>
                          )}

                          {video.category && (
                            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#b18d45]">
                              {video.category}
                            </p>
                          )}

                          <h3 className="mt-2 text-xl font-bold">
                            {video.title}
                          </h3>

                          {video.video_date && (
                            <p className="mt-2 text-sm text-[#142b45]/50">
                              {formatDate(video.video_date)}
                            </p>
                          )}

                          {video.description && (
                            <p className="mt-4 leading-7 text-[#142b45]/70">
                              {video.description}
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* MEDIA COVERAGE */}
            {activeTab === "coverage" && (
              <div>
                {data.coverage.length === 0 ? (
                  <EmptyState message="No external media coverage has been published yet." />
                ) : (
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                    {data.coverage.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col border border-[#142b45]/15 bg-white"
                      >
                        {item.image_url && (
                          <div className="aspect-[16/9] overflow-hidden bg-[#142b45]/10">
                            <img
                              src={getDisplayImageUrl(item.image_url)}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}

                        <div className="flex flex-1 flex-col p-7">
                          {item.category && (
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b18d45]">
                              {item.category}
                            </p>
                          )}

                          <h3 className="mt-3 text-xl font-bold leading-snug">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-sm font-semibold text-[#142b45]/70">
                            {item.publisher}
                          </p>

                          {item.publication_date && (
                            <p className="mt-2 text-xs text-[#142b45]/50">
                              {formatDate(item.publication_date)}
                            </p>
                          )}

                          {item.author && (
                            <p className="mt-2 text-xs text-[#142b45]/50">
                              By {item.author}
                            </p>
                          )}

                          {item.description && (
                            <p className="mt-5 flex-1 leading-7 text-[#142b45]/70">
                              {item.description}
                            </p>
                          )}

                          <a
                            href={item.article_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex items-center gap-3 border-b border-[#c9a45c] pb-2 text-sm font-bold text-[#142b45] transition hover:text-[#b18d45]"
                          >
                            Read Original Article
                            <span aria-hidden="true">→</span>
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* NEWSROOM LINK */}
      <section className="bg-[#142b45] px-6 py-16 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
          Aga’azian National Movement
        </p>

        <h2 className="mt-4 text-2xl font-bold md:text-3xl">
          Stay Informed
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
          Explore our newsroom for statements, publications, analysis and
          updates from the movement.
        </p>

        <Link
          href="/media"
          className="mt-8 inline-flex items-center gap-3 border border-[#c9a45c] px-7 py-4 text-sm font-bold text-[#c9a45c] transition hover:bg-[#c9a45c] hover:text-[#142b45]"
        >
          Visit the Newsroom
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      {/* PHOTO LIGHTBOX */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="absolute right-5 top-5 z-10 text-4xl text-white transition hover:text-[#c9a45c]"
            aria-label="Close photograph"
          >
            ×
          </button>

          <div
            className="max-h-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={getDisplayImageUrl(selectedPhoto.imageUrl)}
              alt={selectedPhoto.altText || "ANM event photograph"}
              className="max-h-[82vh] max-w-full object-contain"
            />

            {selectedPhoto.caption && (
              <p className="mt-4 text-center text-sm text-white/80">
                {selectedPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="border border-[#142b45]/15 bg-white px-6 py-16 text-center">
      <p className="text-lg font-semibold">{message}</p>
      <p className="mt-3 text-sm text-[#142b45]/50">
        Please check back for future updates.
      </p>
    </div>
  );
}
