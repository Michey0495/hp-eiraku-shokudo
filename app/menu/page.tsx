import type { Metadata } from "next";
import MenuPage from "./MenuPage";

export const metadata: Metadata = {
  title: "お品書き | 永楽食堂",
  description:
    "永楽食堂のお品書き。利き日本酒三種、きりたんぽ鍋、だだみ刺し、イワシポテトフライなど。秋田の地酒と郷土料理を堪能。",
};

export default function Page() {
  return <MenuPage />;
}
