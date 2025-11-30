// app/api/neon/login/route.ts
export async function GET(request: Request) {
  try {
    const org = process.env.NEON_ORG_ID;
    const clientId = process.env.NEON_CLIENT_ID;

    // Build redirect_uri from the incoming request (no env needed)
    const url = new URL(request.url);
    const origin =
      process.env.NEXT_PUBLIC_SITE_URL || `${url.protocol}//${url.host}`;
    const redirectUri = `${origin}/api/neon/callback`;

    if (!org || !clientId) {
      return new Response(null, {
        status: 302,
        headers: { Location: "/login?setup=neon_missing" },
      });
    }

    const authUrl = new URL(`https://${org}.app.neoncrm.com/np/oauth/auth`);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("client_id", clientId);
    authUrl.searchParams.set("redirect_uri", redirectUri);

    return Response.redirect(authUrl.toString(), 302);
  } catch {
    return new Response(null, {
      status: 302,
      headers: { Location: "/login?error=neon_login_failed" },
    });
  }
}
