
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const categories = [
  { id: "latest-news", title: "Latest News" },
  { id: "analysis-commentary", title: "Policy Papers" },
  { id: "press-releases", title: "Press Releases" },
  { id: "speeches-statements", title: "Speeches & Statements" },
  { id: "videos-interviews", title: "Videos & Interviews" },
  { id: "publications-reports", title: "Publications & Reports" },
];

type Article = {
  id: string;
  category: string;
  locale: string;
  title: string;
  subtitle: string | null;
  slug: string;
  publishedAt: string | null;
  featuredImageUrl: string | null;
};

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

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

function formatDate(value: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/* Supports Google Drive links in both common URL formats. */
function getImageCandidates(value: string | null) {
  if (!value) return [];

  try {
    const parsedUrl = new URL(value);

    if (
      parsedUrl.hostname === "drive.google.com" ||
      parsedUrl.hostname === "www.drive.google.com"
    ) {
      const fileId =
        parsedUrl.searchParams.get("id") ||
        parsedUrl.pathname.match(/\/file\/d\/([^/]+)/)?.[1];

      if (fileId) {
        const id = encodeURIComponent(fileId);

        return [
          `https://drive.google.com/thumbnail?id=${id}&sz=w1600`,
          `https://drive.google.com/uc?export=view&id=${id}`,
          `https://lh3.googleusercontent.com/d/${id}`,
        ];
      }
    }
  } catch {
    return [value];
  }

  return [value];
}

function MediaImage({
  src,
  alt,
  className,
}: {
  src: string | null;
  alt: string;
  className: string;
}) {
  const candidates = getImageCandidates(src);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAttempt(0);
  }, [src]);

  if (!candidates.length || attempt >= candidates.length) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-[#142b45]`}
      >
        <span className="px-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#c9a45c]">
          Aga'azian National Movement
        </span>
      </div>
    );
  }

  return (
    <img
      src={candidates[attempt]}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setAttempt((current) => current + 1)}
      className={className}
    />
  );
}

function getVimeoEmbedUrl(value: string) {
  try {
    const parsed = new URL(value);
    const match = parsed.pathname.match(/(\d+)/);

    if (!match) return null;

    const videoId = match[1];
    const privacyHash = parsed.searchParams.get("h");

    const embedUrl = new URL(
      `https://player.vimeo.com/video/${videoId}`
    );

    if (privacyHash) {
      embedUrl.searchParams.set("h", privacyHash);
    }

    embedUrl.searchParams.set("controls", "1");
    embedUrl.searchParams.set("title", "0");
    embedUrl.searchParams.set("byline", "0");
    embedUrl.searchParams.set("portrait", "0");
    embedUrl.searchParams.set("loop", "1");
    embedUrl.searchParams.set("autopause", "0");
    embedUrl.searchParams.set("dnt", "1");

    return embedUrl.toString();
  } catch {
    return null;
  }
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a98438]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-bold text-[#142b45] md:text-3xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#142b45]/65">
        {description}
      </p>
    </div>
  );
}

function EmptyMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-[#e2ddd2] bg-white px-6 py-8 text-sm text-gray-500">
      {children}
    </div>
  );
}

export default function MediaContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const activeCategory =
    categories.find((item) => item.id === categoryParam) ??
    categories.find(
      (item) =>
        item.title.toLowerCase() ===
        (categoryParam || "").toLowerCase()
    );

  const [articles, setArticles] = useState<Article[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [coverage, setCoverage] = useState<Coverage[]>([]);

  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMedia = useCallback(
    async (page = 1) => {
      setLoading(true);
      setError("");

      try {
        const query = new URLSearchParams({
          page: String(page),
          limit: "12",
        });

        if (activeCategory) {
          query.set("category", activeCategory.id);
        }

        const response = await fetch(`/api/media?${query.toString()}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load media.");
        }

        setArticles(data.articles ?? []);
        setEvents(data.events ?? []);
        setVideos(data.videos ?? []);
        setCoverage(data.coverage ?? []);
        setPagination(data.pagination);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load media."
        );
      } finally {
        setLoading(false);
      }
    },
    [activeCategory]
  );

  useEffect(() => {
    loadMedia(1);
  }, [loadMedia]);

  const isAllMedia = !activeCategory;
  const showVideos =
    isAllMedia || activeCategory?.id === "videos-interviews";

  const totalMedia =
    pagination.total + events.length + videos.length + coverage.length;

  return (
    <main className="min-h-screen bg-[#f8f5ed]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#142b45] px-6 py-24 text-white md:py-32">
        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#c9a45c]">
            Aga'azian National Movement
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Media & Newsroom
          </h1>

          <div className="mt-7 h-1 w-20 bg-[#c9a45c]" />

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            News, analysis, official statements, speeches, interviews,
            photographs and publications from the Aga'azian National Movement.
          </p>

          <div className="mt-8">
            <Link
              href="/media-library"
              className="inline-flex items-center gap-3 border border-[#c9a45c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c9a45c] hover:text-[#142b45]"
            >
              Explore the Media Library
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-7 md:grid-cols-4">
            {[
              { label: "Articles", value: pagination.total },
              { label: "Events", value: events.length },
              { label: "Videos", value: videos.length },
              { label: "Media Coverage", value: coverage.length },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-3xl font-bold text-[#c9a45c]">
                  {item.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/60">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full border border-[#c9a45c]/20" />
        <div className="pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full border border-[#c9a45c]/20" />
      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="border-b border-[#d9d4c8] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-wrap gap-x-7 gap-y-4">
            <Link
              href="/media"
              className={`text-sm font-bold transition ${
                !activeCategory
                  ? "text-[#142b45]"
                  : "text-gray-500 hover:text-[#142b45]"
              }`}
            >
              All Media
            </Link>

            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/media?category=${category.id}`}
                className={`text-sm font-semibold transition ${
                  activeCategory?.id === category.id
                    ? "text-[#a98438]"
                    : "text-gray-500 hover:text-[#142b45]"
                }`}
              >
                {category.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-20 px-6 py-16 md:py-20">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse border border-[#e2ddd2] bg-white"
              >
                <div className="aspect-[16/9] bg-[#eee9df]" />
                <div className="p-7">
                  <div className="h-3 w-28 bg-[#eee9df]" />
                  <div className="mt-6 h-7 w-full bg-[#eee9df]" />
                  <div className="mt-3 h-7 w-3/4 bg-[#eee9df]" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="border border-red-200 bg-white p-8 text-red-700">
            {error}
            <button
              type="button"
              onClick={() => loadMedia(1)}
              className="ml-3 font-bold underline"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            {/* EVENTS AND PHOTOGRAPHS */}
            {isAllMedia && (
              <section>
                <SectionHeading
                  eyebrow="Events & Activities"
                  title="Our Activities in Pictures"
                  description="Photographs documenting the events, activities, engagements and public work of the Aga'azian National Movement."
                />

                {events.length === 0 ? (
                  <EmptyMessage>
                    No published events or photographs are available yet.
                  </EmptyMessage>
                ) : (
                  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {events.map((event) => {
                      const photos = Array.isArray(event.photos)
                        ? event.photos
                        : [];

                      const cover =
                        event.featured_image_url || photos[0]?.imageUrl || null;

                      return (
                        <article
                          key={event.id}
                          className="group overflow-hidden border border-[#e2ddd2] bg-white transition hover:-translate-y-1 hover:border-[#c9a45c] hover:shadow-lg"
                        >
                          <Link
                            href="/media-library"
                            className="block"
                            aria-label={`View ${event.title} in the Media Library`}
                          >
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#142b45]">
                              <MediaImage
                                src={cover}
                                alt={event.title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              />

                              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-12">
                                <span className="text-xs font-bold uppercase tracking-wider text-white">
                                  Event Gallery
                                </span>
                                <span className="text-xs text-white/85">
                                  {photos.length}{" "}
                                  {photos.length === 1 ? "photo" : "photos"}
                                </span>
                              </div>
                            </div>
                          </Link>

                          <div className="h-1 bg-[#c9a45c]" />

                          <div className="p-6">
                            {event.category && (
                              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a98438]">
                                {event.category}
                              </p>
                            )}

                            <h3 className="mt-3 text-xl font-bold leading-snug text-[#142b45]">
                              {event.title}
                            </h3>

                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                              {event.event_date && (
                                <span>{formatDate(event.event_date)}</span>
                              )}
                              {event.location && <span>{event.location}</span>}
                            </div>

                            {event.description && (
                              <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-600">
                                {event.description}
                              </p>
                            )}

                            <Link
                              href="/media-library"
                              className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142b45] transition hover:text-[#a98438]"
                            >
                              Explore Event Photos <span>→</span>
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* NEWSROOM ARTICLES AND PUBLICATIONS */}
            <section>
              <SectionHeading
                eyebrow={activeCategory ? "Media Category" : "Latest Updates"}
                title={activeCategory?.title || "Latest from ANM"}
                description="Official news, policy papers, press releases, speeches, statements and publications from the movement."
              />

              <div className="mb-7 text-sm text-gray-500">
                {pagination.total}{" "}
                {pagination.total === 1 ? "article" : "articles"}
              </div>

              {articles.length === 0 ? (
                <EmptyMessage>
                  No published articles are available in this category yet.
                </EmptyMessage>
              ) : (
                <>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => {
                      const articleCategory =
                        categories.find(
                          (category) => category.id === article.category
                        )?.title || "ANM Media";

                      return (
                        <article
                          key={article.id}
                          className="group flex flex-col overflow-hidden border border-[#e2ddd2] bg-white transition hover:-translate-y-1 hover:border-[#c9a45c] hover:shadow-lg"
                        >
                          <Link
  href={`/media/${encodeURIComponent(article.slug)}`}
  aria-label={`Read ${article.title}`}
  className="block aspect-[16/9] overflow-hidden bg-white"
>
  {article.category === "press-releases" ? (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#142b45] px-5 text-center">
      <img
        src="/images/menorah.png.png"
        alt="Aga'azian National Movement emblem"
        className="h-16 w-16 object-contain sm:h-20 sm:w-20"
      />

      <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-sm">
        AGA'AZIAN NATIONAL MOVEMENT
      </p>

      <div className="mt-3 border-t border-[#c9a45c] pt-3">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#c9a45c]">
          PRESS RELEASE
        </p>
      </div>
    </div>
  ) : (
    <MediaImage
      src={article.featuredImageUrl}
      alt={article.title}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />
  )}
</Link>

                          <div className="h-1 bg-[#c9a45c]" />

                          <div className="flex flex-1 flex-col p-7">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#a98438]">
                                {articleCategory}
                              </span>

                              <span className="text-xs text-gray-400">
                                {formatDate(article.publishedAt)}
                              </span>
                            </div>

                            <h3 className="mt-6 text-xl font-bold leading-snug text-[#142b45] transition group-hover:text-[#9b772f]">
                              {article.title}
                            </h3>

                            {article.subtitle && (
                              <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-600">
                                {article.subtitle}
                              </p>
                            )}

                            <div className="mt-auto pt-8">
                              <Link
                                href={`/media/${encodeURIComponent(article.slug)}`}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142b45] transition group-hover:text-[#a98438]"
                              >
                                Read Article <span>→</span>
                              </Link>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {pagination.totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-5">
                      <button
                        type="button"
                        disabled={pagination.page <= 1}
                        onClick={() => loadMedia(pagination.page - 1)}
                        className="border border-[#142b45] px-5 py-3 text-sm font-bold text-[#142b45] transition hover:bg-[#142b45] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        Previous
                      </button>

                      <span className="text-sm text-gray-600">
                        Page {pagination.page} of {pagination.totalPages}
                      </span>

                      <button
                        type="button"
                        disabled={pagination.page >= pagination.totalPages}
                        onClick={() => loadMedia(pagination.page + 1)}
                        className="border border-[#142b45] px-5 py-3 text-sm font-bold text-[#142b45] transition hover:bg-[#142b45] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* VIDEOS AND INTERVIEWS */}
            {showVideos && isAllMedia && (
              <section>
                <SectionHeading
                  eyebrow="Audiovisual Media"
                  title="Videos & Interviews"
                  description="Watch interviews, speeches, documentaries and audiovisual material from ANM."
                />

                {videos.length === 0 ? (
                  <EmptyMessage>
                    No published videos or interviews are available yet.
                  </EmptyMessage>
                ) : (
                  <div className="grid gap-8 md:grid-cols-2">
                    {videos.map((video) => {
                      const embedUrl = getVimeoEmbedUrl(video.vimeo_url);

                      return (
                        <article
                          key={video.id}
                          className="overflow-hidden border border-[#e2ddd2] bg-white"
                        >
                          {embedUrl ? (
                            <div className="relative aspect-video bg-[#142b45]">
                              <iframe
  src={embedUrl}
  title={video.title}
  className="absolute inset-0 h-full w-full"
  allow="autoplay; fullscreen; picture-in-picture"
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
/>
                            </div>
                          ) : (
                            <MediaImage
                              src={video.thumbnail_url}
                              alt={video.title}
                              className="aspect-video w-full object-cover"
                            />
                          )}

                          <div className="p-6">
                            {video.category && (
                              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a98438]">
                                {video.category}
                              </p>
                            )}

                            <h3 className="mt-3 text-xl font-bold text-[#142b45]">
                              {video.title}
                            </h3>

                            {video.video_date && (
                              <p className="mt-2 text-xs text-gray-500">
                                {formatDate(video.video_date)}
                              </p>
                            )}

                            {video.description && (
                              <p className="mt-4 text-sm leading-7 text-gray-600">
                                {video.description}
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* EXTERNAL MEDIA COVERAGE */}
            {isAllMedia && (
              <section>
                <SectionHeading
                  eyebrow="External Publications"
                  title="ANM in International Media"
                  description="International media coverage, interviews, commentary and publications featuring or authored by the Aga'azian National Movement."
                />

                {coverage.length === 0 ? (
                  <EmptyMessage>
                    No external media coverage has been published yet.
                  </EmptyMessage>
                ) : (
                  <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {coverage.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col overflow-hidden border border-[#e2ddd2] bg-white"
                      >
                        {item.image_url && (
                          <div className="aspect-[16/9] overflow-hidden bg-[#142b45]">
                            <MediaImage
                              src={item.image_url}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}

                        <div className="flex flex-1 flex-col p-6">
                          {item.category && (
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a98438]">
                              {item.category}
                            </p>
                          )}

                          <h3 className="mt-3 text-xl font-bold leading-snug text-[#142b45]">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-sm font-semibold text-[#142b45]/70">
                            {item.publisher}
                          </p>

                          {item.publication_date && (
                            <p className="mt-2 text-xs text-gray-500">
                              {formatDate(item.publication_date)}
                            </p>
                          )}

                          {item.author && (
                            <p className="mt-2 text-xs text-gray-500">
                              By {item.author}
                            </p>
                          )}

                          {item.description && (
                            <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">
                              {item.description}
                            </p>
                          )}

                          <a
                            href={item.article_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex items-center gap-2 border-b border-[#c9a45c] pb-2 text-sm font-bold text-[#142b45] transition hover:text-[#a98438]"
                          >
                            Read Original Article <span>→</span>
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </section>

      {/* FOOTER CTA */}
      <section className="bg-[#142b45] px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#c9a45c]">
            Stay Informed
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Follow the ANM Newsroom
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
            Follow our official communications, policy developments and public
            activities.
          </p>
        </div>
      </section>
    </main>
  );
}
