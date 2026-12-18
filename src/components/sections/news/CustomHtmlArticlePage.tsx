import AutoHeightIframe from "@/components/landing/AutoHeightIframe";

interface CustomHtmlArticlePageProps {
  slug: string;
}

export function CustomHtmlArticlePage({ slug }: CustomHtmlArticlePageProps) {
  return (
    <main data-era-custom-html-article className="w-full bg-white">
      <div className="pt-20 md:pt-0">
        <AutoHeightIframe
          title="Nội dung bài viết"
          src={`/api/news-custom-html/${encodeURIComponent(slug)}/`}
          observeContentSize
          sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-presentation allow-same-origin allow-scripts"
        />
      </div>
    </main>
  );
}
