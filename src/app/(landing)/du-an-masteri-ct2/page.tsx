import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masteri CT2 The Global City | Căn hộ cùng ERA Vietnam",
  description:
    "Khám phá Masteri CT2 tại The Global City: vị trí, tiện ích, mặt bằng căn hộ và chính sách sở hữu. Liên hệ ERA Vietnam để nhận thông tin mới nhất.",
  alternates: { canonical: "https://era.com.vn/du-an-masteri-ct2/" },
  openGraph: {
    title: "Masteri CT2 The Global City | ERA Vietnam",
    description: "Chọn đủ để sống trọn đầy tại Masteri CT2 – The Global City.",
    type: "website",
    url: "https://era.com.vn/du-an-masteri-ct2/",
    images: [
      {
        url: "/landing/masteri-ct2/assets/img/og-masteri-ct2.jpg",
        width: 1200,
        height: 630,
        alt: "Masteri CT2 tại The Global City",
      },
    ],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/landing/masteri-ct2/assets/img/masteri-ct2-favicon.png?v=20261223-3",
    shortcut: "/landing/masteri-ct2/assets/img/masteri-ct2-favicon.png?v=20261223-3",
  },
};

export default function MasteriCt2Page() {
  return (
    <main className="min-h-screen w-full bg-white">
      <iframe
        title="Masteri CT2 The Global City"
        src="/landing/masteri-ct2/index.html"
        className="block min-h-screen w-full border-0"
        style={{ height: "100vh" }}
      />
    </main>
  );
}
