"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative py-16 border-t"
      style={{ borderColor: "rgba(199,150,62,0.15)" }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <Link
              href="/"
              className="text-2xl font-bold tracking-wider mb-1 inline-block transition-opacity hover:opacity-70"
              style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
            >
              永楽食堂
            </Link>
            <p
              className="text-xs tracking-[0.4em] opacity-30"
              style={{ fontFamily: "var(--font-shippori)", color: "#C7963E" }}
            >
              EIRAKU SHOKUDO
            </p>
          </div>

          <nav className="flex items-center gap-6">
            {[
              { href: "/menu", label: "お品書き" },
              { href: "/info", label: "店舗情報" },
              { href: "/contact", label: "お問合せ" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm tracking-widest opacity-40 transition-opacity hover:opacity-70"
                style={{ fontFamily: "var(--font-shippori)", color: "#F5F0E8" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="text-center space-y-1">
            <p
              className="text-sm opacity-50"
              style={{ fontFamily: "var(--font-maru)" }}
            >
              秋田県秋田市中通4-14-33
            </p>
            <p
              className="text-sm opacity-50"
              style={{ fontFamily: "var(--font-maru)" }}
            >
              TEL{" "}
              <a
                href="tel:0188331473"
                className="hover:opacity-80 transition-opacity"
              >
                018-833-1473
              </a>
            </p>
            <p
              className="text-sm opacity-50"
              style={{ fontFamily: "var(--font-maru)" }}
            >
              16:30〜24:00（L.O. 23:00） ／ 日曜・祝日定休
            </p>
          </div>

          {/* Instagram link */}
          <a
            href="https://www.instagram.com/eirakusyokudo_akita/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm opacity-40 transition-opacity hover:opacity-70"
            style={{ fontFamily: "var(--font-maru)", color: "#F5F0E8" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>

          <div className="w-12 h-px bg-kohaku opacity-20" />

          <p
            className="text-xs opacity-30"
            style={{ fontFamily: "var(--font-maru)" }}
          >
            本サイトは
            <a
              href="https://ezoai.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80 transition-opacity"
            >
              EZOAI
            </a>
            によるデモ制作です
          </p>

          <p
            className="text-[10px] opacity-20"
            style={{ fontFamily: "var(--font-maru)" }}
          >
            ※掲載写真はイメージです。実際の料理・店内とは異なります。
          </p>

          <p
            className="text-[10px] opacity-20"
            style={{ fontFamily: "var(--font-maru)" }}
          >
            &copy; 永楽食堂
          </p>
        </div>
      </div>
    </footer>
  );
}
