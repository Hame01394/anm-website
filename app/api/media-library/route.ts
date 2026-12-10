
import { NextResponse } from "next/server";
import { pool } from "@/lib/auth";


export async function GET() {
  try {
    const [events, videos, coverage] = await Promise.all([
      pool.query(`
        SELECT e.id, e.title, e.slug, e.category, e.event_date,
          e.location, e.description, e.featured_image_url,
          COALESCE(
            json_agg(
              json_build_object(
                'id', p.id,
                'imageUrl', p.image_url,
                'caption', p.caption,
                'altText', p.alt_text
              ) ORDER BY p.sort_order, p.created_at
            ) FILTER (WHERE p.id IS NOT NULL),
            '[]'
          ) AS photos
        FROM anm_media_events e
        LEFT JOIN anm_media_event_photos p ON p.event_id = e.id
        WHERE e.status = 'published'
        GROUP BY e.id
        ORDER BY e.event_date DESC NULLS LAST
      `),
      pool.query(`
        SELECT id, title, slug, category, vimeo_url,
          description, thumbnail_url, video_date
        FROM anm_media_videos
        WHERE status = 'published'
        ORDER BY video_date DESC NULLS LAST
      `),
      pool.query(`
        SELECT id, title, slug, publisher, article_url,
          category, author, publication_date, description, image_url
        FROM anm_media_coverage
        WHERE status = 'published'
        ORDER BY publication_date DESC NULLS LAST
      `),
    ]);

    return NextResponse.json({
      success: true,
      events: events.rows,
      videos: videos.rows,
      coverage: coverage.rows,
    });
  } catch (error) {
    console.error("Public media library:", error);
    return NextResponse.json(
      { error: "Unable to load the media library." },
      { status: 500 }
    );
  }
}
