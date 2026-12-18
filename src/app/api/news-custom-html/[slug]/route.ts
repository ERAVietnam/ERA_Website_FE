import { GET as getCustomHtml } from "../../news/[slug]/custom-html/route";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  return getCustomHtml(request, context);
}
