export function GET() {
  return Response.json({
    name: "永楽食堂 HP",
    description:
      "秋田県秋田市の居酒屋・食堂「永楽食堂」のホームページ。店舗情報・メニュー・アクセスを提供。",
    url: "https://hp-eiraku-shokudo.vercel.app",
    provider: {
      organization: "EZOAI",
      url: "https://ezoai.jp",
    },
    version: "1.0.0",
    capabilities: {
      streaming: false,
      pushNotifications: false,
    },
    skills: [
      {
        id: "shop-info",
        name: "店舗情報取得",
        description: "永楽食堂の営業時間・住所・電話番号等の基本情報を取得",
      },
    ],
  });
}
