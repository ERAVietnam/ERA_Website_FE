import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080").replace(/\/$/, "");

function isExternalReference(value: string) {
  return !value || value.startsWith("#") || value.startsWith("/") || value.startsWith("//") || value.startsWith("data:") || value.startsWith("mailto:") || value.startsWith("tel:") || value.startsWith("javascript:") || /^[a-z][a-z\d+.-]*:/i.test(value);
}

function addImageLazyLoading(html: string) {
  let imageIndex = 0;

  return html.replace(/<img\b[^>]*>/gi, (imageTag) => {
    const shouldLoadImmediately = imageIndex++ === 0;
    const loadingAttribute = /\bloading\s*(?:=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/i;

    if (loadingAttribute.test(imageTag)) {
      // Keep the first image out of lazy loading so an above-the-fold image
      // doesn't wait for the browser's lazy-load threshold.
      const withLoading = shouldLoadImmediately
        ? imageTag.replace(loadingAttribute, 'loading="eager"')
        : imageTag;
      return shouldLoadImmediately && !/\bfetchpriority\s*=/i.test(withLoading)
        ? withLoading.replace(/\s*\/?>$/, (ending) => ` fetchpriority="high"${ending}`)
        : withLoading;
    }

    return imageTag.replace(/\s*\/?>$/, (ending) =>
      ` loading="${shouldLoadImmediately ? "eager" : "lazy"}"${shouldLoadImmediately ? ' fetchpriority="high"' : ""}${ending}`,
    );
  });
}

const heroLoadingStyles = `
<style id="era-article-hero-loading">
  html.era-hero-loading body :not(script):not(style) {
    visibility: hidden;
  }
  html.era-hero-loading :is(header[class*="hero" i],section[class*="hero" i],[data-khoi*="hero" i],[id*="hero" i],[class*="hero" i]),
  html.era-hero-loading :is(header[class*="hero" i],section[class*="hero" i],[data-khoi*="hero" i],[id*="hero" i],[class*="hero" i]) * {
    visibility: visible;
  }
  html.era-hero-loading :is(header[class*="hero" i],section[class*="hero" i],[data-khoi*="hero" i],[id*="hero" i],[class*="hero" i]) * {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
    text-shadow: none !important;
  }
</style>
<script>document.documentElement.classList.add("era-hero-loading")</script>`;

const heroLoadingScript = `<script>(() => {
  const root = document.documentElement;
  const showHero = () => root.classList.remove("era-hero-loading");
  const candidates = document.querySelectorAll("header,section,[data-khoi],[id],[class]");
  const hero = Array.from(candidates).find((element) =>
    /hero/i.test([element.id, element.getAttribute("class"), element.getAttribute("data-khoi")].filter(Boolean).join(" "))
  );
  if (!hero) { showHero(); return; }

  const imagePromises = [];
  hero.querySelectorAll("img").forEach((image, index) => {
    image.loading = "eager";
    if (index === 0) image.setAttribute("fetchpriority", "high");
    imagePromises.push(new Promise((resolve) => {
      if (image.complete) {
        if (image.naturalWidth > 0 && typeof image.decode === "function") image.decode().catch(() => {}).then(resolve);
        else resolve();
      } else {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      }
    }));
  });

  const imageUrls = new Set();
  const urlPattern = /url\\((?:["']?)(.*?)(?:["']?)\\)/g;
  const elements = [hero, ...hero.querySelectorAll("*")];
  elements.forEach((element) => {
    [null, "::before", "::after"].forEach((pseudo) => {
      const background = getComputedStyle(element, pseudo).backgroundImage;
      let match;
      while ((match = urlPattern.exec(background)) !== null) {
        if (match[1] && !match[1].startsWith("data:")) imageUrls.add(match[1]);
      }
      urlPattern.lastIndex = 0;
    });
  });
  imageUrls.forEach((url) => imagePromises.push(new Promise((resolve) => {
    const image = new Image();
    image.fetchPriority = "high";
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = url;
    if (image.complete) resolve();
  })));

  if (!imagePromises.length) { showHero(); return; }
  const fontPromise = document.fonts?.ready ?? Promise.resolve();
  imagePromises.push(fontPromise);
  Promise.allSettled(imagePromises).then(() => {
    showHero();
  });
})()</script>`;

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const upstream = await fetch(`${API_BASE_URL}/articles/by-slug/${encodeURIComponent(slug)}/custom-html`, { cache: "no-store" });
  if (!upstream.ok) return new NextResponse("Custom article not found", { status: upstream.status });

  const html = await upstream.text();
  const assetEndpoint = `/api/news-custom-asset/${encodeURIComponent(slug)}/?path=`;
  const rewrittenAttributes = addImageLazyLoading(html).replace(/\b(src|href|poster)\s*=\s*(["'])([^"']+)\2/gi, (full, attribute, quote, value) => {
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
  const documentFlowStyle = `<style id="era-article-document-flow">html,body{height:auto!important;min-height:0!important;overflow:visible!important}</style>${heroLoadingStyles}`;
  const documentWithFlow = /<\/head>/i.test(rewritten)
    ? rewritten.replace(/<\/head>/i, `${documentFlowStyle}</head>`)
    : rewritten.replace(/<html\b[^>]*>/i, (htmlTag) => `${htmlTag}<head>${documentFlowStyle}</head>`);
  const documentWithHeroBehavior = /<\/body>/i.test(documentWithFlow)
    ? documentWithFlow.replace(/<\/body>/i, `${heroLoadingScript}</body>`)
    : `${documentWithFlow}${heroLoadingScript}`;

  return new NextResponse(documentWithHeroBehavior, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
