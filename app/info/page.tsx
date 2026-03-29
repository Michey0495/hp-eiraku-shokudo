import type { Metadata } from "next";
import InfoPage from "./InfoPage";

export const metadata: Metadata = {
  title: "店舗情報 | 永楽食堂",
  description:
    "永楽食堂の店舗情報。秋田県秋田市中通4-14-33。JR秋田駅から徒歩約5分。16:30〜24:00営業。日曜・祝日定休。",
};

export default function Page() {
  return <InfoPage />;
}
