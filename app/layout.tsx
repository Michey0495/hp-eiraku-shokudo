import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hp-eiraku-shokudo.vercel.app"),
  title: "永楽食堂 | 秋田の地酒と郷土料理",
  description:
    "秋田県秋田市の居酒屋・食堂「永楽食堂」。秋田の地酒と郷土料理を堪能できる名店。きりたんぽ鍋、だだみ刺し、利き日本酒三種。秋田駅徒歩5分。食べログ居酒屋EAST百名店2025選出。",
  keywords: ["永楽食堂", "秋田", "居酒屋", "地酒", "郷土料理", "きりたんぽ鍋", "秋田駅"],
  openGraph: {
    title: "永楽食堂 | 秋田の地酒と郷土料理",
    description:
      "秋田の地酒と郷土の味。永楽食堂。",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&h=630&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "永楽食堂",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "永楽食堂 | 秋田の地酒と郷土料理",
    description:
      "秋田の地酒と郷土の味。永楽食堂。",
    images: ["https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&h=630&fit=crop&q=80"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600;700&family=Zen+Maru+Gothic:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "永楽食堂",
              description:
                "秋田県秋田市の居酒屋・食堂。秋田の地酒と郷土料理が楽しめる名店。食べログ居酒屋EAST百名店2025選出。",
              url: "https://hp-eiraku-shokudo.vercel.app",
              telephone: "018-833-1473",
              address: {
                "@type": "PostalAddress",
                streetAddress: "中通4-14-33",
                addressLocality: "秋田市",
                addressRegion: "秋田県",
                addressCountry: "JP",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 39.7186,
                longitude: 140.1268,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "16:30",
                closes: "24:00",
              },
              priceRange: "¥4,000〜¥4,999",
              servesCuisine: ["居酒屋", "郷土料理", "日本酒"],
              acceptsReservations: "True",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
