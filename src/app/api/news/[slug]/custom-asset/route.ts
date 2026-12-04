import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080").replace(/\/$/, "");

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const path = new URL(request.url).searchParams.get("path");
  if (!path) return new NextResponse("Missing asset path", { status: 400 });

  const upstream = await fetch(`${API_BASE_URL}/articles/by-slug/${encodeURIComponent(slug)}/custom-asset?path=${encodeURIComponent(path)}`, { cache: "no-store" });
  if (!upstream.ok) return new NextResponse("Asset not found", { status: upstream.status });

  return new NextResponse(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") || "application/octet-stream",
      "Cache-Control": "public, max-age=300",
    },
  });
}
