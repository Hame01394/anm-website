
import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/auth";
import { requireNewsroomAdmin } from "@/lib/require-newsroom-admin";


type MediaType = "event" | "video" | "coverage";
type MediaStatus = "draft" | "published" | "archived";

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function validStatus(value: unknown): MediaStatus {
  return value === "published" || value === "archived"
    ? value
    : "draft";
}

function validUrl(value: unknown) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    await requireNewsroomAdmin();

    const [events, videos, coverage] = await Promise.all([
      pool.query(`
        SELECT e.*,
          COALESCE(
            json_agg(
              json_build_object(
                'id', p.id,
                'imageUrl', p.image_url,
                'caption', p.caption,
                'altText', p.alt_text,
                'sortOrder', p.sort_order
              ) ORDER BY p.sort_order, p.created_at
            ) FILTER (WHERE p.id IS NOT NULL),
            '[]'
          ) AS photos
        FROM anm_media_events e
        LEFT JOIN anm_media_event_photos p ON p.event_id = e.id
        GROUP BY e.id
        ORDER BY e.event_date DESC NULLS LAST, e.created_at DESC
      `),
      pool.query(`
        SELECT * FROM anm_media_videos
        ORDER BY video_date DESC NULLS LAST, created_at DESC
      `),
      pool.query(`
        SELECT * FROM anm_media_coverage
        ORDER BY publication_date DESC NULLS LAST, created_at DESC
      `),
    ]);

    return NextResponse.json({
      success: true,
      events: events.rows,
      videos: videos.rows,
      coverage: coverage.rows,
    });
  } catch (error) {
    console.error("Admin media GET:", error);
    return NextResponse.json(
      { error: "Unable to load media records." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireNewsroomAdmin();

    const body = await request.json();
    const type = body.type as MediaType;

    if (!["event", "video", "coverage"].includes(type)) {
      return NextResponse.json(
        { error: "Invalid media type." },
        { status: 400 }
      );
    }

    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "A title is required." },
        { status: 400 }
      );
    }

    const slug = slugify(String(body.slug || title));
    if (!slug) {
      return NextResponse.json(
        { error: "Please provide a valid title or slug." },
        { status: 400 }
      );
    }

    const status = validStatus(body.status);
    const description = String(body.description || "").trim() || null;

    if (type === "event") {
      const photos = Array.isArray(body.photos) ? body.photos : [];

      const result = await pool.query(
        `INSERT INTO anm_media_events
          (title, slug, category, event_date, location, description,
           featured_image_url, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         RETURNING *`,
        [
          title,
          slug,
          String(body.category || "other"),
          body.date || null,
          String(body.location || "").trim() || null,
          description,
          String(body.featuredImageUrl || "") || null,
          status,
        ]
      );

      const event = result.rows[0];

      for (let i = 0; i < photos.length; i++) {
        const photo = photos[i];
        if (!validUrl(photo.imageUrl)) continue;

        await pool.query(
          `INSERT INTO anm_media_event_photos
            (event_id, image_url, caption, alt_text, sort_order)
           VALUES ($1,$2,$3,$4,$5)`,
          [
            event.id,
            photo.imageUrl,
            String(photo.caption || "").trim() || null,
            String(photo.altText || "").trim() || null,
            i,
          ]
        );
      }

      return NextResponse.json({ success: true, item: event });
    }

    if (type === "video") {
      if (!validUrl(body.vimeoUrl) ||
          !new URL(body.vimeoUrl).hostname.match(/(^|\.)vimeo\.com$/i)) {
        return NextResponse.json(
          { error: "Please enter a valid Vimeo URL." },
          { status: 400 }
        );
      }

      const result = await pool.query(
        `INSERT INTO anm_media_videos
          (title, slug, category, vimeo_url, description,
           thumbnail_url, video_date, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         RETURNING *`,
        [
          title,
          slug,
          String(body.category || "interview"),
          body.vimeoUrl,
          description,
          validUrl(body.thumbnailUrl) ? body.thumbnailUrl : null,
          body.date || null,
          status,
        ]
      );

      return NextResponse.json({ success: true, item: result.rows[0] });
    }

    if (!validUrl(body.articleUrl)) {
      return NextResponse.json(
        { error: "Please enter a valid external article URL." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO anm_media_coverage
        (title, slug, publisher, article_url, category, author,
         publication_date, description, image_url, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING *`,
      [
        title,
        slug,
        String(body.publisher || "").trim() || "External publication",
        body.articleUrl,
        String(body.category || "article"),
        String(body.author || "").trim() || null,
        body.date || null,
        description,
        validUrl(body.imageUrl) ? body.imageUrl : null,
        status,
      ]
    );

    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error) {
    console.error("Admin media POST:", error);
    const message =
      error instanceof Error ? error.message : "Unable to save media.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
