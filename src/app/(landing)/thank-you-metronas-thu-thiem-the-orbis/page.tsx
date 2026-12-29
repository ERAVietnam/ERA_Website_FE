"use client";

import { useEffect, useState } from "react";

export default function ThankYouMetronasPage() {
  const [seconds, setSeconds] = useState(10);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeconds((value) => (value <= 1 ? 0 : value - 1));
    }, 1000);
    const redirect = window.setTimeout(() => {
      window.location.href = "/";
    }, 10000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(redirect);
    };
  }, []);

  const reveal = (delay: string) =>
    `transition-all duration-700 ease-out ${delay} ${mounted ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-95 opacity-0"}`;

  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center text-white"
      style={{
        backgroundImage:
          "url('/landing/metronas-thu-thiem-the-orbis/assets/img/metronas-hero-rong-1920.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#1f2825]/75" />
      <div className="relative z-10 mx-auto max-w-[520px] px-6 text-center">
        <div className={`mb-6 ${reveal("delay-100")}`}>
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <h1 className={`mb-4 text-[clamp(32px,5vw,48px)] font-semibold leading-[1.1] ${reveal("delay-200")}`}>
          Đăng ký thành công
        </h1>
        <p className={`mb-2 text-[17px] text-white/95 md:text-[19px] ${reveal("delay-300")}`}>
          Chuyên viên ERA Vietnam sẽ sớm liên hệ hỗ trợ anh/chị.
        </p>
        <p className={`text-[15px] text-white/80 ${reveal("delay-400")}`}>Xin cảm ơn anh/chị.</p>
        <p className={`mt-8 text-[13px] text-white/60 ${reveal("delay-500")}`}>
          Trở về trang chủ sau {seconds} giây
        </p>
      </div>
    </main>
  );
}
