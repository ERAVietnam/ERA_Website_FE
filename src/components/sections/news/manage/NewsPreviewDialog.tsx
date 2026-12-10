"use client";

import { X, ExternalLink, Download, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { AdminDialog } from "@/components/ui/admin/AdminDialog";
import { NewsDetailPage } from "@/components/sections/news/NewsDetailPage";
import { newsStatusConfig } from "@/lib/news/status";
import type { NewsArticle } from "@/types/api";
import { SeoSharePreview } from "@/components/shared/SeoSharePreview";
import { newsApi } from "@/api/domains/news";

interface NewsPreviewDialogProps {
  article: NewsArticle | null;
  isOpen: boolean;
  onClose: () => void;
  canDownloadHtml: boolean;
}

export function NewsPreviewDialog({ article, isOpen, onClose, canDownloadHtml }: NewsPreviewDialogProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  if (!isOpen || !article) return null;

  const status = newsStatusConfig[article.status] ?? newsStatusConfig.draft;

  const handleDownloadHtml = async () => {
    setIsDownloading(true);
    setDownloadError("");
    try {
      const blob = await newsApi.downloadCustomHtml(article.id);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${article.slug}.zip`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setDownloadError("Không thể tải gói HTML. Vui lòng thử lại.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Đồng bộ với BE (getArticleBySlug): bài chỉ công khai khi đã published
  // VÀ thờ điểm đăng hiển thị không ở tương lai.
  const now = new Date();
  const isPubliclyViewable =
    article.status === "published" &&
    (article.displayPublishedAt
      ? new Date(article.displayPublishedAt) <= now
      : !article.publishedAt || new Date(article.publishedAt) <= now);

  return (
    <AdminDialog isOpen={isOpen} onClose={onClose} maxWidth="max-w-5xl">
        <div className="flex-shrink-0 z-10 flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-primary to-primary-deeper px-5 py-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-white">Xem trước bài viết</h3>
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
                style={{
                  backgroundColor: status.bg,
                  color: status.color,
                }}
              >
                {status.label}
              </span>
            </div>
            <p className="text-xs text-white/80 truncate">{article.title}</p>
          </div>
          <div className="flex items-center gap-2 ml-3">
            {article.layoutType === "CUSTOM_HTML" && canDownloadHtml && (
              <button
                type="button"
                onClick={() => void handleDownloadHtml()}
                disabled={isDownloading}
                className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/30 disabled:cursor-wait disabled:opacity-60"
                title="Tải gói HTML của bài viết"
              >
                {isDownloading ? <LoaderCircle size={14} className="animate-spin" /> : <Download size={14} />}
                <span className="hidden sm:inline">Tải ZIP</span>
              </button>
            )}
            {isPubliclyViewable && (
              <a
                href={`/tin-tuc/${article.slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/30"
                title="Mở bài viết công khai"
              >
                <ExternalLink size={14} />
                <span className="hidden sm:inline">Xem bài đăng</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30"
              aria-label="Đóng"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {downloadError && <p role="alert" className="px-5 pt-3 text-sm text-red-600">{downloadError}</p>}
          <SeoSharePreview
            url={`https://era.com.vn/tin-tuc/${article.slug}/`}
            title={article.metaTitle?.trim() || article.title}
            description={article.metaDescription?.trim() || article.summary}
            imageUrl={article.featuredImage?.url}
            canonicalUrl={article.canonicalUrl}
            isIndexed={article.isIndexed}
          />
          {article.layoutType !== "CUSTOM_HTML" && <NewsDetailPage article={article} isPreview />}
        </div>
    </AdminDialog>
  );
}
