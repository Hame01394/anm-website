
import { NextResponse } from "next/server";
import { pool } from "@/lib/auth";


const validCategories = [
  "latest-news",
  "analysis-commentary",
  "press-releases",
  "speeches-statements",
  "videos-interviews",
  "publications-reports",
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const requestedCategory = searchParams.get("category");
    const category =
      requestedCategory && validCategories.includes(requestedCategory)
        ? requestedCategory
        : null;

    const page = Math.max(
      1,
      Number.parseInt(searchParams.get("page") || "1", 10) || 1
    );

    const limit = Math.min(
      24,
      Math.max(
        1,
        Number.parseInt(searchParams.get("limit") || "12", 10) || 12
      )
    );

    const offset = (page - 1) * limit;

    const [countResult, articleResult, eventResult, videoResult, coverageResult] =
      await Promise.all([
        pool.query(
          `
            SELECT COUNT(*)::int AS total
            FROM newsroom_articles a
            WHERE a.status = 'published'
              AND ($1::text IS NULL OR a.category_id = $1)
          `,
          [category]
        ),

        pool.query(
          `
            SELECT
              a.id,
              a.category_id AS category,
              a.published_at AS "publishedAt",
              a.featured_image_url AS "featuredImageUrl",
              t.locale,
              t.title,
              t.subtitle,
              t.slug
            FROM newsroom_articles a
            JOIN LATERAL (
              SELECT
                locale,
                title,
                subtitle,
                slug
              FROM newsroom_translations
              WHERE article_id = a.id
              ORDER BY CASE WHEN locale = 'en' THEN 0 ELSE 1 END
              LIMIT 1
            ) t ON TRUE
            WHERE a.status = 'published'
              AND ($1::text IS NULL OR a.category_id = $1)
            ORDER BY
              a.published_at DESC NULLS LAST,
              a.updated_at DESC
            LIMIT $2 OFFSET $3
          `,
          [category, limit, offset]
        ),

        pool.query(`
          SELECT
            e.id,
            e.title,
            e.slug,
            e.category,
            e.event_date,
            e.location,
            e.description,
            e.featured_image_url,
            COALESCE(
              json_agg(
                json_build_object(
                  'id', p.id,
                  'imageUrl', p.image_url,
                  'caption', p.caption,
                  'altText', p.alt_text
                )
                ORDER BY p.sort_order, p.created_at
              ) FILTER (WHERE p.id IS NOT NULL),
              '[]'::json
            ) AS photos
          FROM anm_media_events e
          LEFT JOIN anm_media_event_photos p
            ON p.event_id = e.id
          WHERE e.status = 'published'
          GROUP BY e.id
          ORDER BY e.event_date DESC NULLS LAST, e.created_at DESC
        `),

        pool.query(`
          SELECT
            id,
            title,
            slug,
            category,
            vimeo_url,
            description,
            thumbnail_url,
            video_date
          FROM anm_media_videos
          WHERE status = 'published'
          ORDER BY video_date DESC NULLS LAST, created_at DESC
        `),

        pool.query(`
          SELECT
            id,
            title,
            slug,
            publisher,
            article_url,
            category,
            author,
            publication_date,
            description,
            image_url
          FROM anm_media_coverage
          WHERE status = 'published'
          ORDER BY publication_date DESC NULLS LAST, created_at DESC
        `),
      ]);

    const total = countResult.rows[0]?.total ?? 0;

    return NextResponse.json({
      success: true,

      articles: articleResult.rows,

      events: eventResult.rows,

      videos: videoResult.rows,

      coverage: coverageResult.rows,

      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Public All Media feed error:", error);

    return NextResponse.json(
      { error: "Unable to load All Media." },
      { status: 500 }
    );
  }
}
