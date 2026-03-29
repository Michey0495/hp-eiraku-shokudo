import type { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "お問い合わせ | 永楽食堂",
  description:
    "永楽食堂へのお問い合わせ・ご予約はお電話にて。TEL: 018-833-1473。秋田県秋田市中通4-14-33。",
};

export default function Page() {
  return <ContactPage />;
}
