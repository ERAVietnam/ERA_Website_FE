import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080").replace(/\/$/, "");

function isExternalReference(value: string) {
  return !value || value.startsWith("#") || value.startsWith("/") || value.startsWith("//") || value.startsWith("data:") || value.startsWith("mailto:") || value.startsWith("tel:") || value.startsWith("javascript:") || /^[a-z][a-z\d+.-]*:/i.test(value);
}

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const upstream = await fetch(`${API_BASE_URL}/articles/by-slug/${encodeURIComponent(slug)}/custom-html`, { cache: "no-store" });
  if (!upstream.ok) return new NextResponse("Custom article not found", { status: upstream.status });

  const html = await upstream.text();
  const assetEndpoint = `/api/news/${encodeURIComponent(slug)}/custom-asset.asset?path=`;
  const rewrittenAttributes = html.replace(/\b(src|href|poster)\s*=\s*(["'])([^"']+)\2/gi, (full, attribute, quote, value) => {
    if (isExternalReference(value) || value.startsWith("#")) return full;
    return `${attribute}=${quote}${assetEndpoint}${encodeURIComponent(value)}${quote}`;
  });
  // Relative URLs inside inline CSS (background images and @font-face) are not HTML attributes.
  const rewritten = rewrittenAttributes.replace(/url\(\s*(["']?)([^)'"\s]+)\1\s*\)/gi, (full, _quote, value) => {
    if (isExternalReference(value)) return full;
    return `url("${assetEndpoint}${encodeURIComponent(value)}")`;
  });
  // Keep root-level scrolling on the website page, where the shared footer
  // follows the iframe. Content-specific scroll regions remain untouched.
  const documentFlowStyle = "<style id=\"era-article-document-flow\">html,body{height:auto!important;min-height:0!important;overflow:visible!important}</style>";
  const documentWithFlow = /<\/head>/i.test(rewritten)
    ? rewritten.replace(/<\/head>/i, `${documentFlowStyle}</head>`)
    : rewritten.replace(/<html\b[^>]*>/i, (htmlTag) => `${htmlTag}<head>${documentFlowStyle}</head>`);

  return new NextResponse(documentWithFlow, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
