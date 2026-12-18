import { GET as getCustomAsset } from "../../news/[slug]/custom-asset/route";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  return getCustomAsset(request, context);
}
