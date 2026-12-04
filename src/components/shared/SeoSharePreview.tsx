import { Image as ImageIcon, Search, Share2 } from "lucide-react";

export interface SeoSharePreviewProps {
  url: string;
  title: string;
  /** Title used by Open Graph cards. Defaults to title. */
  socialTitle?: string;
  description?: string | null;
  imageUrl?: string | null;
  canonicalUrl?: string | null;
  isIndexed?: boolean | null;
}

function trimText(value?: string | null) {
  return value?.replace(/\s+/g, " ").trim() ?? "";
}

function shortText(value: string, maxLength: number) {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1).trimEnd()}…`;
}

export function SeoSharePreview({
  url,
  title,
  socialTitle,
  description,
  imageUrl,
}: SeoSharePreviewProps) {
  const normalizedTitle = trimText(title) || "Chưa có tiêu đề";
  const normalizedSocialTitle = trimText(socialTitle) || normalizedTitle;
  const normalizedDescription = trimText(description);
  const displayDescription = normalizedDescription || "Chưa có mô tả SEO. Nền tảng có thể tự lấy nội dung từ trang.";
  const displayUrl = trimText(url) || "https://era.com.vn/";

  return (
    <section className="overflow-hidden border-b border-gray-200 bg-gray-50 px-5 py-5 sm:px-8" aria-label="Xem trước SEO và chia sẻ">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
            <Share2 size={17} className="text-primary" />
            Xem trước khi chia sẻ link
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Mô phỏng cách nội dung có thể hiển thị trên Google, Facebook và Zalo.
          </p>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm xl:col-span-2 xl:col-start-1 xl:row-start-1">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gray-500">
            <Search size={15} /> Google Search
          </div>
          <div className="rounded-lg border border-gray-100 bg-white p-3">
            <div className="truncate text-xs text-[#188038]">{displayUrl}</div>
            <div className="mt-1 line-clamp-2 text-[19px] leading-6 text-[#1a0dab]">{shortText(normalizedTitle, 70)}</div>
            <p className="mt-1 line-clamp-3 text-sm leading-5 text-gray-600">{shortText(displayDescription, 180)}</p>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-[#d9e4f7] bg-white p-4 shadow-sm xl:col-start-2 xl:row-start-2">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#1877f2]">
            Facebook
          </div>
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-[#f0f2f5]">
            <div className="bg-gray-100">
              {imageUrl ? (
                <img src={imageUrl} alt="Ảnh xem trước Facebook trên mobile" className="block h-auto w-full object-contain" />
              ) : (
                <div className="flex min-h-40 items-center justify-center text-gray-400">
                  <ImageIcon size={28} />
                </div>
              )}
            </div>
            <div className="bg-[#f0f2f5] px-5 py-4">
              <div className="truncate text-[11px] uppercase text-gray-500">{displayUrl.replace(/^https?:\/\//, "")}</div>
              <div className="mt-1 line-clamp-2 text-[17px] font-semibold leading-6 text-gray-900">{shortText(normalizedSocialTitle, 100)}</div>
              <p className="mt-1 line-clamp-3 text-sm leading-5 text-gray-600">{shortText(displayDescription, 180)}</p>
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-[#d7e7ff] bg-white p-4 shadow-sm xl:col-start-1 xl:row-start-2">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0068ff]">
            Zalo
          </div>
          <div className="overflow-hidden rounded-lg border border-[#d7e7ff] bg-[#f7fbff]">
            <div className="bg-gray-100">
              {imageUrl ? (
                <img src={imageUrl} alt="Ảnh xem trước khi chia sẻ lên Zalo" className="block h-auto w-full object-contain" />
              ) : (
                <div className="flex min-h-40 items-center justify-center text-gray-400">
                  <ImageIcon size={28} />
                </div>
              )}
            </div>
            <div className="border-t border-[#d7e7ff] bg-white px-3 py-3">
              <div className="truncate text-[11px] text-[#0068ff]">{displayUrl.replace(/^https?:\/\//, "")}</div>
              <div className="mt-1 line-clamp-2 text-sm font-semibold leading-5 text-gray-900">{shortText(normalizedSocialTitle, 90)}</div>
              <p className="mt-1 line-clamp-2 text-xs leading-4 text-gray-500">{shortText(displayDescription, 120)}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-gray-400">
        Lưu ý: Facebook và Zalo có thể tự crop ảnh theo thiết bị và vị trí hiển thị. Không nên đặt nội dung quan trọng quá sát rìa ảnh.
      </p>
    </section>
  );
}
