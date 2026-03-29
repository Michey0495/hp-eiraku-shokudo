"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { useEffect, useCallback } from "react";

const STORE_INFO = [
  { label: "店名", value: "永楽食堂" },
  { label: "所在地", value: "秋田県秋田市中通4-14-33" },
  { label: "電話番号", value: "018-833-1473", isPhone: true },
  { label: "営業時間", value: "16:30〜24:00（L.O. 23:00）" },
  { label: "定休日", value: "日曜日・祝日" },
  { label: "価格帯", value: "お一人様 ¥4,000〜¥4,999 程度" },
  { label: "最寄駅", value: "JR秋田駅 徒歩約5分" },
  { label: "受賞", value: "食べログ居酒屋EAST百名店 2025" },
  { label: "SNS", value: "Instagram @eirakusyokudo_akita", isLink: true },
];

export default function InfoPage() {
  const observerCallback = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    []
  );

  useEffect(() => {
    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    });
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [observerCallback]);

  return (
    <>
      <Header />
      <main>
        {/* Page hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <p
              className="text-xs tracking-[0.5em] mb-4 opacity-40"
              style={{ fontFamily: "var(--font-shippori)", color: "#C7963E" }}
            >
              ご案内
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold mb-6"
              style={{
                fontFamily: "var(--font-shippori)",
                color: "#F5F0E8",
                letterSpacing: "0.15em",
              }}
            >
              店舗情報
            </h1>
            <div className="amber-divider" />
          </div>
        </section>

        {/* Store info */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 md:gap-20">
              {/* Left: Details */}
              <div className="reveal space-y-8">
                <div className="space-y-6">
                  {STORE_INFO.map((item) => (
                    <div
                      key={item.label}
                      className="flex gap-6 items-baseline border-b pb-4"
                      style={{ borderColor: "rgba(199,150,62,0.1)" }}
                    >
                      <span
                        className="text-xs tracking-[0.2em] opacity-40 whitespace-nowrap min-w-[6em]"
                        style={{
                          fontFamily: "var(--font-shippori)",
                          color: "#C7963E",
                        }}
                      >
                        {item.label}
                      </span>
                      {item.isPhone ? (
                        <a
                          href="tel:0188331473"
                          className="text-base md:text-lg tracking-wider transition-colors hover:text-kohaku"
                          style={{
                            fontFamily: "var(--font-shippori)",
                            color: "#F5F0E8",
                          }}
                        >
                          {item.value}
                        </a>
                      ) : item.isLink ? (
                        <a
                          href="https://www.instagram.com/eirakusyokudo_akita/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base md:text-lg tracking-wider transition-colors hover:text-kohaku"
                          style={{
                            fontFamily: "var(--font-shippori)",
                            color: "#F5F0E8",
                          }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span
                          className="text-base md:text-lg tracking-wider"
                          style={{
                            fontFamily: "var(--font-shippori)",
                            color: "#F5F0E8",
                          }}
                        >
                          {item.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Phone CTA */}
                <a
                  href="tel:0188331473"
                  className="reveal reveal-delay-2 inline-flex items-center gap-3 px-8 py-4 border rounded-sm transition-all duration-300 hover:bg-kohaku/20 group"
                  style={{
                    borderColor: "#C7963E",
                    fontFamily: "var(--font-shippori)",
                    color: "#F5F0E8",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="transition-transform group-hover:scale-110"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span className="text-lg tracking-wider">
                    ご予約・お問合せ
                  </span>
                </a>
              </div>

              {/* Right: Map */}
              <div className="reveal reveal-delay-1">
                <div
                  className="w-full aspect-square md:aspect-auto md:h-full min-h-[400px] rounded-sm overflow-hidden"
                  style={{
                    border: "1px solid rgba(199,150,62,0.2)",
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps?q=%E7%A7%8B%E7%94%B0%E7%9C%8C%E7%A7%8B%E7%94%B0%E5%B8%82%E4%B8%AD%E9%80%9A4-14-33&output=embed&hl=ja"
                    width="100%"
                    height="100%"
                    style={{
                      border: 0,
                      filter: "grayscale(0.3) contrast(1.1)",
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="永楽食堂 所在地"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Access section */}
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <div className="reveal text-center mb-12">
              <p
                className="text-xs tracking-[0.5em] mb-4 opacity-40"
                style={{
                  fontFamily: "var(--font-shippori)",
                  color: "#C7963E",
                }}
              >
                アクセス
              </p>
              <div className="amber-divider" />
            </div>

            <div className="reveal reveal-delay-1 text-center space-y-4">
              <p
                className="text-lg md:text-xl tracking-wider leading-relaxed opacity-80"
                style={{
                  fontFamily: "var(--font-shippori)",
                  color: "#F5F0E8",
                }}
              >
                JR秋田駅 西口より徒歩約5分
              </p>
              <p
                className="text-base tracking-wider leading-relaxed opacity-60"
                style={{
                  fontFamily: "var(--font-shippori)",
                  color: "#F5F0E8",
                }}
              >
                中通の路地に佇む、地元で愛される一軒。
              </p>
              <p
                className="text-sm tracking-wider leading-relaxed opacity-40"
                style={{
                  fontFamily: "var(--font-shippori)",
                  color: "#F5F0E8",
                }}
              >
                ※ ご予約は1〜2週間前のお電話がおすすめです
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
