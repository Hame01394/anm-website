
import { NextRequest, NextResponse } from "next/server";
import { requireNewsroomAdmin } from "@/lib/require-newsroom-admin";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function resultPage(title: string, message: string, token?: string) {
  const tokenSection = token
    ? `
      <p>Copy this refresh token into your local <strong>.env.local</strong> file:</p>
      <textarea id="token" readonly>${escapeHtml(token)}</textarea>
      <button onclick="navigator.clipboard.writeText(document.getElementById('token').value)">
        Copy refresh token
      </button>
      <p>Add it as:</p>
      <code>GOOGLE_DRIVE_REFRESH_TOKEN=your_token_here</code>
    `
    : "";

  return new NextResponse(
    `<!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(title)}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f8f5ed;
            color: #142b45;
            padding: 40px 20px;
          }
          main {
            max-width: 650px;
            margin: 50px auto;
            background: white;
            padding: 32px;
            border-top: 4px solid #c9a45c;
          }
          textarea {
            width: 100%;
            min-height: 100px;
            box-sizing: border-box;
            padding: 12px;
            overflow-wrap: anywhere;
          }
          button {
            margin-top: 12px;
            padding: 12px 18px;
            background: #142b45;
            color: white;
            border: 0;
            cursor: pointer;
          }
        </style>
      </head>
      <body>
        <main>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(message)}</p>
          ${tokenSection}
          <p>You can close this page after saving the token.</p>
        </main>
      </body>
    </html>`,
    {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function GET(request: NextRequest) {
  await requireNewsroomAdmin(request.headers);

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const googleError = request.nextUrl.searchParams.get("error");

  const savedState = request.cookies.get("anm_google_oauth_state")?.value;

  if (googleError) {
    return resultPage(
      "Google authorization was not completed",
      `Google returned: ${googleError}`
    );
  }

  if (!code || !state || !savedState || state !== savedState) {
    return resultPage(
      "Authorization verification failed",
      "The authorization code or state cookie is missing or invalid. Start the connection again from the ANM dashboard."
    );
  }

  const clientId = process.env.GOOGLE_DRIVE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_DRIVE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_DRIVE_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    return resultPage(
      "Google Drive configuration incomplete",
      "Check GOOGLE_DRIVE_CLIENT_ID, GOOGLE_DRIVE_CLIENT_SECRET and GOOGLE_DRIVE_REDIRECT_URI in your environment."
    );
  }

  try {
    const tokenResponse = await fetch(
      "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          code,
          client_id: clientId,
          client_secret: clientSecret,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        }),
        cache: "no-store",
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok) {
      console.error("Google token exchange failed:", {
        status: tokenResponse.status,
        error: tokenData.error,
        description: tokenData.error_description,
      });

      return resultPage(
        "Google token exchange failed",
        tokenData.error_description ||
          tokenData.error ||
          "Google could not complete the authorization."
      );
    }

    if (!tokenData.refresh_token) {
      return resultPage(
        "Refresh token not received",
        "Google did not return a refresh token. We need to check the existing Google authorization grant and OAuth consent settings before continuing."
      );
    }

    const response = resultPage(
      "Google Drive authorization successful",
      "Your ANM Google Drive account has authorized this application. Save the refresh token securely in .env.local.",
      tokenData.refresh_token
    );

    response.cookies.set("anm_google_oauth_state", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("Google Drive callback failed:", error);

    return resultPage(
      "Connection error",
      "The server could not complete the Google Drive token exchange. Check your server terminal for details."
    );
  }
}
