import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Metronas Thủ Thiêm - The Orbis | Căn hộ & bảng giá",
  description:
    "Khám phá The Orbis tại Metronas Thủ Thiêm: vị trí, mặt bằng căn hộ 1–4 phòng ngủ, tiện ích, chính sách và giá tham khảo từ 178 triệu đồng/m².",
  alternates: { canonical: "https://era.com.vn/du-an-metronas-thu-thiem-the-orbis/" },
  openGraph: {
    title: "Metronas Thủ Thiêm - The Orbis | Căn hộ & bảng giá",
    description: "Khám phá The Orbis: vị trí, mặt bằng, tiện ích và giá tham khảo.",
    type: "website",
    url: "https://era.com.vn/du-an-metronas-thu-thiem-the-orbis/",
    images: [
      {
        url: "/landing/metronas-thu-thiem-the-orbis/assets/img/og-metronas-thu-thiem-the-orbis.jpg",
        width: 1200,
        height: 630,
        alt: "Metronas Thủ Thiêm - The Orbis",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function MetronasThuThiemTheOrbisPage() {
  return (
    <main className="min-h-screen w-full bg-white">
      <iframe
        title="Metronas Thủ Thiêm - The Orbis"
        src="/landing/metronas-thu-thiem-the-orbis/index.html"
        className="block min-h-screen w-full border-0"
        style={{ height: "100vh" }}
      />
    </main>
  );
}
