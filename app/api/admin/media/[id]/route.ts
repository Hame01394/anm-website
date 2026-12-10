
import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/auth";
import { requireNewsroomAdmin } from "@/lib/require-newsroom-admin";


const tables = {
  event: "anm_media_events",
  video: "anm_media_videos",
  coverage: "anm_media_coverage",
} as const;

type MediaType = keyof typeof tables;

function safeStatus(value: unknown) {
  return value === "published" || value === "archived"
    ? value
    : "draft";
}

function safeSlug(value: string) {
  return value.toLowerCase().trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireNewsroomAdmin();

    const { id } = await context.params;
    const body = await request.json();
    const type = body.type as MediaType;

    if (!tables[type]) {
      return NextResponse.json({ error: "Invalid media type." }, { status: 400 });
    }

    const table = tables[type];
    const title = String(body.title || "").trim();

    if (!title) {
      return NextResponse.json({ error: "A title is required." }, { status: 400 });
    }

    const slug = safeSlug(String(body.slug || title));
    const status = safeStatus(body.status);
    const description = String(body.description || "").trim() || null;

    let result;

    if (type === "event") {
      result = await pool.query(
        `UPDATE anm_media_events SET
          title=$1, slug=$2, category=$3, event_date=$4,
          location=$5, description=$6, featured_image_url=$7,
          status=$8, updated_at=NOW()
         WHERE id=$9 RETURNING *`,
        [
          title, slug, body.category || "other", body.date || null,
          body.location || null, description,
          body.featuredImageUrl || null, status, id,
        ]
      );

      if (Array.isArray(body.photos)) {
        await pool.query(
          "DELETE FROM anm_media_event_photos WHERE event_id=$1",
          [id]
        );

        for (let i = 0; i < body.photos.length; i++) {
          const photo = body.photos[i];
          if (!photo.imageUrl || !/^https?:\/\//i.test(photo.imageUrl)) continue;

          await pool.query(
            `INSERT INTO anm_media_event_photos
              (event_id,image_url,caption,alt_text,sort_order)
             VALUES ($1,$2,$3,$4,$5)`,
            [id, photo.imageUrl, photo.caption || null, photo.altText || null, i]
          );
        }
      }
    } else if (type === "video") {
      const videoUrl = String(body.vimeoUrl || "");
      let validVimeo = false;
      try {
        validVimeo = new URL(videoUrl).hostname.endsWith("vimeo.com");
      } catch {}

      if (!validVimeo) {
        return NextResponse.json({ error: "Enter a valid Vimeo URL." }, { status: 400 });
      }

      result = await pool.query(
        `UPDATE anm_media_videos SET
          title=$1, slug=$2, category=$3, vimeo_url=$4,
          description=$5, thumbnail_url=$6, video_date=$7,
          status=$8, updated_at=NOW()
         WHERE id=$9 RETURNING *`,
        [
          title, slug, body.category || "interview", videoUrl,
          description, body.thumbnailUrl || null, body.date || null,
          status, id,
        ]
      );
    } else {
      const articleUrl = String(body.articleUrl || "");
      try {
        if (!["http:", "https:"].includes(new URL(articleUrl).protocol)) throw new Error();
      } catch {
        return NextResponse.json({ error: "Enter a valid article URL." }, { status: 400 });
      }

      result = await pool.query(
        `UPDATE anm_media_coverage SET
          title=$1, slug=$2, publisher=$3, article_url=$4,
          category=$5, author=$6, publication_date=$7,
          description=$8, image_url=$9, status=$10, updated_at=NOW()
         WHERE id=$11 RETURNING *`,
        [
          title, slug, body.publisher || "External publication", articleUrl,
          body.category || "article", body.author || null,
          body.date || null, description, body.imageUrl || null, status, id,
        ]
      );
    }

    if (!result?.rowCount) {
      return NextResponse.json({ error: "Media record not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error) {
    console.error("Admin media PATCH:", error);
    return NextResponse.json({ error: "Unable to update media." }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireNewsroomAdmin();

    const { id } = await context.params;
    const type = request.nextUrl.searchParams.get("type") as MediaType | null;

    if (!type || !tables[type]) {
      return NextResponse.json({ error: "Invalid media type." }, { status: 400 });
    }

    const result = await pool.query(
      `DELETE FROM ${tables[type]} WHERE id=$1 RETURNING id`,
      [id]
    );

    if (!result.rowCount) {
      return NextResponse.json({ error: "Media record not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin media DELETE:", error);
    return NextResponse.json({ error: "Unable to delete media." }, { status: 500 });
  }
}
