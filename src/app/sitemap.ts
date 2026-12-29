import type { MetadataRoute } from "next";
import { projectsApi } from "@/api/domains/projects";
import { newsApi } from "@/api/domains/news";
import { authorsApi } from "@/api/domains/authors";
import type { NewsArticle, Project } from "@/types/api";

export const revalidate = 3600;

const baseUrl = "https://era.com.vn";
const SITEMAP_LIMIT = 100;

function getLastModified(...dates: Array<string | null | undefined>): Date | undefined {
  const value = dates.find((date) => date?.trim());
  if (!value) return undefined;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

const staticRoutes: MetadataRoute.Sitemap = [
  { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  { url: `${baseUrl}/lien-he/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/ve-chung-toi/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/ve-chung-toi/compass/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/ve-chung-toi/apac/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/ve-chung-toi/era-real-estate/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/ve-chung-toi/ve-era-viet-nam/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/tin-tuc/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/tin-tuc/era-news/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  { url: `${baseUrl}/tin-tuc/tin-thi-truong/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  { url: `${baseUrl}/tin-tuc/tin-du-an/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  { url: `${baseUrl}/tin-tuc/thong-cao-bao-chi/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  { url: `${baseUrl}/tin-tuc/tap-chi/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  { url: `${baseUrl}/du-an/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/duan-canho-forest-onsen/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/phan-khu-rung-phuong-duan-eco-retreat/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-phu-gia-bao-loc/`, lastModified: new Date("2026-11-19T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.9 },
  { url: `${baseUrl}/du-an-the-marq/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-izumi-city/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/gia-nhap/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/academy/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/tuyen-dung/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/co-hoi-nghe-nghiep/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  { url: `${baseUrl}/du-an-waterpoint/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/pk-nagomi-du-an-waterpoint/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/pk-the-aqua-du-an-waterpoint/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/pk-park-village-du-an-waterpoint/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-skysolis/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-green-skyline/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-gladia-heights/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-gladia-by-the-water/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-gio-riverside/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-elyse-island/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-diamond-sky/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-legend-da-nang/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-masteri-ct2/`, lastModified: new Date("2026-12-23T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-metronas-thu-thiem-the-orbis/`, lastModified: new Date("2026-12-29T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-nobu-da-nang/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-imperia-sensa-park/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-nam-mekong-grand-plaza/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-palm-river/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-persa-place/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-celesta-gold/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-westique-residences/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-thanh-phu-centre-point/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-aspira/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-hoiana-residences/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-gem-park/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-la-home/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-arcadia-at-lavila/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-nest/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-norton-park/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/pk-soho-du-an-the-global-city/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-solaria-rise/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-grand-marina-saigon/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-berkley/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-maia-ho-tram/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-monrei-saigon/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-newtown-legend/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-newtown-diamond/`, lastModified: new Date("2026-11-17T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-sunwah-pearl-dau-tu/`, lastModified: new Date("2026-11-17T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-sunwah-pearl-mua-o/`, lastModified: new Date("2026-11-18T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-setia-edenia/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-win-city/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-vinhomes-green-paradise/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-the-rivus/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-salacia-villas/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-capital-square/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-artisan-park/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-ga-thu-thiem/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-m-landmark-residences/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-trellia-vista/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-trellia-cove/`, lastModified: new Date("2026-11-19T00:00:00.000Z"), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/du-an-hanoi-signature/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/pk-beachtro-tower-du-an-blanca-city/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${baseUrl}/chinh-sach-bao-mat/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  { url: `${baseUrl}/dieu-khoan-su-dung/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
];

async function fetchAllProjectRoutes(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    try {
      const data = await projectsApi.getPublishedProjects({ page, limit: SITEMAP_LIMIT });
      const items = data.items.filter((project: Project) => project.isIndexed === true);

      routes.push(
        ...items.map((project: Project) => ({
          url: `${baseUrl}/du-an/${project.slug}/`,
          lastModified: getLastModified(project.updatedAt),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
      );

      hasMore = page < data.meta.totalPages;
      page += 1;
    } catch {
      hasMore = false;
    }
  }

  return routes;
}

async function fetchAllArticleRoutes(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    try {
      const data = await newsApi.getPublishedArticles({ page, limit: SITEMAP_LIMIT });
      const items = data.items.filter((article: NewsArticle) => article.isIndexed === true);

      routes.push(
        ...items.map((article: NewsArticle) => ({
          url: `${baseUrl}/tin-tuc/${article.slug}/`,
          lastModified: getLastModified(article.updatedAt, article.publishedAt, article.createdAt),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
      );

      hasMore = page < data.meta.totalPages;
      page += 1;
    } catch {
      hasMore = false;
    }
  }

  return routes;
}

async function fetchAllAuthorRoutes(): Promise<MetadataRoute.Sitemap> {
  try {
    const authors = await authorsApi.getPublicList();
    return authors
      .filter((author) => author.isIndexed === true)
      .map((author) => ({
        url: `${baseUrl}/tac-gia/${author.slug}/`,
        lastModified: getLastModified(author.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projectRoutes, articleRoutes, authorRoutes] = await Promise.all([
    fetchAllProjectRoutes(),
    fetchAllArticleRoutes(),
    fetchAllAuthorRoutes(),
  ]);

  return [...staticRoutes, ...projectRoutes, ...articleRoutes, ...authorRoutes];
}
