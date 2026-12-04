interface CustomHtmlArticlePageProps {
  slug: string;
}

export function CustomHtmlArticlePage({ slug }: CustomHtmlArticlePageProps) {
  return (
    <main data-era-custom-html-article className="min-h-screen w-full overflow-hidden bg-white">
      <iframe
        title="Nội dung bài viết"
        src={`/api/news/${encodeURIComponent(slug)}/custom-html`}
        className="block min-h-screen w-full border-0"
        sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-presentation allow-same-origin allow-scripts"
      />
    </main>
  );
}
