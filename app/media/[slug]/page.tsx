
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pool } from "@/lib/auth";
import ArticleRichTextPreview from "@/app/components/admin/ArticleRichTextPreview";
import ArticleShare from "@/app/components/ArticleShare";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

type Article = {
  id: string;
  category: string;
  locale: string;
  title: string;
  subtitle: string | null;
  slug: string;
  body: Record<string, unknown>;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string | null;
  featuredImageUrl: string | null;
};

const categoryLabels: Record<string, string> = {
  "latest-news": "Latest News",
  "analysis-commentary": "Policy Papers",
  "press-releases": "Press Releases",
  "speeches-statements": "Speeches & Statements",
  "videos-interviews": "Videos & Interviews",
  "publications-reports": "Publications & Reports",
};

async function getArticle(slug: string): Promise<Article | null> {
  const result = await pool.query(
    `
      SELECT
        a.id,
        a.category_id AS category,
        a.published_at AS "publishedAt",
        a.featured_image_url AS "featuredImageUrl",
        t.locale,
        t.title,
        t.subtitle,
        t.slug,
        t.body,
        t.seo_title AS "seoTitle",
        t.seo_description AS "seoDescription"
      FROM newsroom_articles a
      JOIN newsroom_translations t
        ON t.article_id = a.id
      WHERE a.status = 'published'
        AND t.slug = $1
      LIMIT 1
    `,
    [slug]
  );

  return result.rows[0] ?? null;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return { title: "Article Not Found | ANM Media" };
  }

  const isPressRelease = article.category === "press-releases";
  const socialImageUrl = isPressRelease
  ? `https://www.agazianmovement.com/media/${encodeURIComponent(article.slug)}/opengraph-image`
  : article.featuredImageUrl;
  return {
    title: article.seoTitle || article.title,
    description:
      article.seoDescription ||
      article.subtitle ||
      article.title,
    alternates: {
      canonical: `/media/${encodeURIComponent(article.slug)}`,
    },
    openGraph: {
  title: article.seoTitle || article.title,
  description:
    article.seoDescription ||
    article.subtitle ||
    article.title,
  type: "article",
  images: socialImageUrl ? [{ url: socialImageUrl }] : [],
},
twitter: {
  card: "summary_large_image",
  title: article.seoTitle || article.title,
  description:
    article.seoDescription ||
    article.subtitle ||
    article.title,
  images: socialImageUrl ? [socialImageUrl] : [],
},
  };
}

function formatDate(value: string | null) {
  if (!value) return "";

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
}

/*
 * Removes repeated document headings from the beginning
 * and repeated organisation signatures from the end
 * of press release content.
 */
function getNodeText(node: unknown): string {
  if (!node || typeof node !== "object") return "";

  const item = node as {
    text?: string;
    content?: unknown[];
  };

  return [
    item.text || "",
    ...(item.content || []).map(getNodeText),
  ].join("");
}

function cleanPressReleaseBody(
  body: Record<string, unknown>,
  title: string,
  publishedAt: string | null
): Record<string, unknown> {
  const content = body.content;

  if (!Array.isArray(content)) return body;

  const normalise = (value: string) =>
    value.replace(/\s+/g, " ").trim().toLocaleUpperCase();

  const removableHeadings = new Set([
    normalise(title),
    "PRESS RELEASE",
    "AGA'AZIAN NATIONAL MOVEMENT",
    "AGA’AZIAN NATIONAL MOVEMENT",
    "AGA'AZIAN NATIONAL MOVEMENT (ANM)",
    "AGA’AZIAN NATIONAL MOVEMENT (ANM)",
    "ANM",
    "STRONG INSTITUTIONS · PROSPERITY · CULTURAL RENAISSANCE",
  ]);

  const formattedDate = normalise(formatDate(publishedAt));

  if (formattedDate) {
    removableHeadings.add(formattedDate);
  }

  const cleaned = [...content];

  while (cleaned.length > 0) {
    const first = cleaned[0] as {
      type?: string;
      content?: unknown[];
    };

    if (first.type !== "paragraph") break;

    const text = normalise(getNodeText(first));

    if (!removableHeadings.has(text)) break;

    cleaned.shift();
  }

  const removableEndings = new Set([
    "AGA'AZIAN NATIONAL MOVEMENT",
    "AGA’AZIAN NATIONAL MOVEMENT",
    "AGA'AZIAN NATIONAL MOVEMENT (ANM)",
    "AGA’AZIAN NATIONAL MOVEMENT (ANM)",
    "STRONG INSTITUTIONS · PROSPERITY · CULTURAL RENAISSANCE",
  ]);

  while (cleaned.length > 0) {
    const last = cleaned[cleaned.length - 1] as {
      type?: string;
      content?: unknown[];
    };

    if (last.type !== "paragraph") break;

    const text = normalise(getNodeText(last));

    if (!removableEndings.has(text)) break;

    cleaned.pop();
  }

  return {
    ...body,
    content: cleaned,
  };
}

export default async function MediaArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  const category =
    categoryLabels[article.category] || "ANM Media";

  const isPressRelease =
    article.category === "press-releases";

  const articleBody = isPressRelease
    ? cleanPressReleaseBody(
        article.body,
        article.title,
        article.publishedAt
      )
    : article.body;

  return (
    <main className="min-h-screen bg-[#f8f5ed]">

      {isPressRelease ? (
        <>
          {/* OFFICIAL PRESS RELEASE HEADER */}
          <header className="border-b-4 border-[#c9a45c] bg-[#142b45] text-white">
            <div className="mx-auto max-w-5xl px-6 py-8 md:py-12">

              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/media"
                  className="text-sm font-semibold text-white/80 hover:text-[#c9a45c]"
                >
                  ← Back to Media
                </Link>

                <Link
                  href="/media-library"
                  className="text-sm font-semibold text-[#a98438] hover:text-[#142b45]"
                >
                  Explore Media Library →
                </Link>
              </div>

              <div className="mt-10 flex flex-col items-center gap-4 border-b-2 border-[#c9a45c] pb-8 text-center sm:flex-row sm:text-left">
                <img
                  src="/images/menorah.png.png"
                  alt="Aga'azian National Movement emblem"
                  className="h-20 w-20 shrink-0 object-contain"
                />

                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-white md:text-base">
                    AGA'AZIAN NATIONAL MOVEMENT
                  </p>

                  <h2 className="mt-2 text-xl font-extrabold uppercase tracking-[0.14em] text-[#a98438]">
                    PRESS RELEASE
                  </h2>
                </div>
              </div>

              <div className="pt-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a98438]">
                  Official Statement
                </p>

                <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
                  {article.title}
                </h1>

                {article.subtitle && (
                  <p className="mt-6 max-w-4xl text-lg leading-8 text-white/80">
                    {article.subtitle}
                  </p>
                )}

                <p className="mt-7 border-t border-white/20 pt-5 text-sm font-semibold text-white/65">
                  Published {formatDate(article.publishedAt)}
                </p>
              </div>
            </div>
          </header>

          {/* PRESS RELEASE CONTENT */}
          <article className="mx-auto max-w-5xl px-6 py-10 md:py-14">
            {article.featuredImageUrl && (
  <figure className="mb-10 overflow-hidden">
    <img
      src={article.featuredImageUrl}
      alt={article.title}
      className="mx-auto block h-auto max-h-[600px] w-full object-contain"
      loading="eager"
      fetchPriority="high"
    />
  </figure>
)}
            <ArticleShare title={article.title} />

            <div className="anm-public-article mt-10 max-w-4xl text-[#26384b]">
              <ArticleRichTextPreview value={articleBody} />
            </div>

            <div className="mt-12 border-t-2 border-[#c9a45c] pt-7">
              <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#142b45]">
                AGA'AZIAN NATIONAL MOVEMENT (ANM)
              </p>

              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a98438]">
                Strong Institutions · Prosperity · Cultural Renaissance
              </p>
            </div>

            <div className="mt-10">
              <ArticleShare title={article.title} />
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[#d9d4c8] pt-8">
              <Link
                href="/media"
                className="text-sm font-bold text-[#142b45] hover:text-[#a98438]"
              >
                ← Return to ANM Media
              </Link>

              <Link
                href="/media-library"
                className="text-sm font-bold text-[#a98438] hover:text-[#142b45]"
              >
                Browse Media Library →
              </Link>
            </div>
          </article>
        </>
      ) : (
        <>
          {/* EXISTING NON-PRESS-RELEASE ARTICLE DESIGN */}
          <header className="bg-[#142b45] px-6 py-16 text-white md:py-24">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/media"
                  className="text-sm font-semibold text-[#d5b46b] hover:text-white"
                >
                  ← Back to Media
                </Link>

                <Link
                  href="/media-library"
                  className="text-sm font-semibold text-white/75 hover:text-[#c9a45c]"
                >
                  Explore Media Library →
                </Link>
              </div>

              <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-[#c9a45c]">
                {category}
              </p>

              <h1 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">
                {article.title}
              </h1>

              {article.subtitle && (
                <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">
                  {article.subtitle}
                </p>
              )}

              <div className="mt-8 border-t border-white/20 pt-5 text-xs text-white/60">
                Published {formatDate(article.publishedAt)}
              </div>
            </div>
          </header>

          <article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
            <div className="border-b border-[#d9d4c8] pb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a98438]">
                Aga'azian National Movement
              </p>
            </div>

            {article.featuredImageUrl && (
              <figure className="mt-10 overflow-hidden">
                <img
                  src={article.featuredImageUrl}
                  alt={article.title}
                  className="block h-auto max-h-[600px] w-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </figure>
            )}

            <div className="mt-10">
              <ArticleShare title={article.title} />
            </div>

            <div className="anm-public-article mt-10">
              <ArticleRichTextPreview value={article.body} />
            </div>

            <div className="mt-10">
              <ArticleShare title={article.title} />
            </div>

            <div className="mt-16 border-t border-[#d9d4c8] pt-8">
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/media"
                  className="text-sm font-bold text-[#142b45] hover:text-[#a98438]"
                >
                  ← Return to ANM Media
                </Link>

                <Link
                  href="/media-library"
                  className="text-sm font-bold text-[#a98438] hover:text-[#142b45]"
                >
                  Browse Media Library →
                </Link>
              </div>
            </div>
          </article>
        </>
      )}
    </main>
  );
}
