
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "@/lib/auth";

export const alt = "Aga'azian National Movement — Press Release";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;

  const result = await pool.query(
    `
      SELECT t.title
      FROM newsroom_articles a
      JOIN newsroom_translations t
        ON t.article_id = a.id
      WHERE a.status = 'published'
        AND a.category_id = 'press-releases'
        AND t.slug = $1
      LIMIT 1
    `,
    [slug]
  );

  const title =
    result.rows[0]?.title || "Official Press Release";

  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "menorah-og.jpg")
  );

  const logo = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  const titleFontSize =
    title.length > 100 ? 38 : title.length > 65 ? 46 : 54;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#142b45",
          color: "#ffffff",
          padding: "55px 75px",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
        }}
      >
        <img
          src={logo}
          width={132}
          height={138}
          style={{
            objectFit: "contain",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: "30px",
            fontWeight: 800,
            letterSpacing: "3px",
            marginTop: "18px",
          }}
        >
          AGA'AZIAN NATIONAL MOVEMENT
        </div>

        <div
          style={{
            display: "flex",
            color: "#c9a45c",
            fontSize: "25px",
            fontWeight: 800,
            letterSpacing: "9px",
            marginTop: "15px",
          }}
        >
          PRESS RELEASE
        </div>

        <div
          style={{
            width: "100%",
            height: "3px",
            backgroundColor: "#c9a45c",
            marginTop: "35px",
            marginBottom: "32px",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: `${titleFontSize}px`,
            fontWeight: 700,
            lineHeight: 1.2,
            maxHeight: "190px",
            overflow: "hidden",
            width: "100%",
          }}
        >
          {title}
        </div>

        <div
          style={{
            width: "100%",
            height: "3px",
            backgroundColor: "#c9a45c",
            marginTop: "35px",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
