const origin = "https://kenty-creative-portfolio.ka-k-miwa.chatgpt.site";

export function GET() {
  // noindexのデモ画面は、検索エンジンがnoindexを読めるようクロールを禁止しない。
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /ops",
    "Disallow: /api/",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
