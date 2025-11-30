export async function GET() {
  const keys = ["NEON_ORG_ID", "NEON_CLIENT_ID", "NEON_REDIRECT_URI"];
  const report = keys.map((k) => ({
    key: k,
    present: Boolean(process.env[k as keyof NodeJS.ProcessEnv]),
    preview: (process.env[k as keyof NodeJS.ProcessEnv] || "")
      .toString()
      .slice(0, 12),
  }));
  return new Response(JSON.stringify(report, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
}
