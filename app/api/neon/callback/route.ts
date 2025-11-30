// app/api/neon/callback/route.ts
import { Buffer } from "buffer";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  if (!code) return NextResponse.redirect("/login?error=missing_code");

  const org = process.env.NEON_ORG_ID!;
  const clientId = process.env.NEON_CLIENT_ID!;
  const clientSecret = process.env.NEON_CLIENT_SECRET!;
  const apiKey = process.env.NEON_API_KEY!;

  // Build redirect URI dynamically (matches what was used in login)
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    `${req.nextUrl.protocol}//${req.nextUrl.host}`;
  const redirectUri = `${origin}/api/neon/callback`;

  try {
    // 1️⃣ Exchange authorization code for Neon access token
    const tokenResp = await fetch("https://app.neoncrm.com/np/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        code,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResp.ok)
      return NextResponse.redirect("/login?error=token_exchange_failed");

    const tokenJson = await tokenResp.json();
    const neonAccountId = tokenJson.access_token; // Neon returns Account ID as token

    // 2️⃣ Fetch Neon user profile using API key
    const basic = Buffer.from(`${org}:${apiKey}`).toString("base64");
    const profileResp = await fetch(
      `https://api.neoncrm.com/v2/accounts/${neonAccountId}`,
      {
        headers: { Authorization: `Basic ${basic}` },
        cache: "no-store",
      }
    );

    if (!profileResp.ok)
      return NextResponse.redirect("/login?error=profile_fetch_failed");

    const profile = await profileResp.json();

    // 3️⃣ Save minimal session cookie
    const session = {
      neonAccountId,
      email: profile?.email1 || profile?.primaryContact?.email1 || null,
      name: `${profile?.primaryContact?.firstName ?? ""} ${
        profile?.primaryContact?.lastName ?? ""
      }`.trim(),
    };

    cookies().set("session", JSON.stringify(session), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    // 4️⃣ Redirect to admin dashboard
    return NextResponse.redirect("/admin");
  } catch (err) {
    console.error("Neon OAuth callback failed:", err);
    return NextResponse.redirect("/login?error=callback_failed");
  }
}
