import { NextResponse } from "next/server";

// Cache the token in memory so we don't re-fetch every request
let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAppAccessToken(
  clientId: string,
  clientSecret: string
): Promise<string | null> {
  // Return cached token if still valid (with 5 min buffer)
  if (cachedToken && Date.now() < cachedToken.expiresAt - 300_000) {
    return cachedToken.token;
  }

  try {
    const res = await fetch("https://id.twitch.tv/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "client_credentials",
      }),
    });

    if (!res.ok) return null;

    const data = await res.json();
    cachedToken = {
      token: data.access_token,
      expiresAt: Date.now() + data.expires_in * 1000,
    };
    return data.access_token;
  } catch {
    return null;
  }
}

export async function GET() {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json({ status: "error" }, { status: 200 });
  }

  const token = await getAppAccessToken(clientId, clientSecret);
  if (!token) {
    return NextResponse.json({ status: "error" }, { status: 200 });
  }

  try {
    const res = await fetch(
      "https://api.twitch.tv/helix/streams?user_login=luggo25",
      {
        headers: {
          "Client-ID": clientId,
          Authorization: `Bearer ${token}`,
        },
        // Cache for 30 seconds on the edge
        next: { revalidate: 30 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ status: "error" }, { status: 200 });
    }

    const json = await res.json();

    if (json.data && json.data.length > 0) {
      const stream = json.data[0];
      return NextResponse.json({
        status: "live",
        title: stream.title,
        viewer_count: stream.viewer_count,
        game_name: stream.game_name,
      });
    }

    return NextResponse.json({ status: "offline" });
  } catch {
    return NextResponse.json({ status: "error" }, { status: 200 });
  }
}
