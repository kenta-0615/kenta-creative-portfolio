import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "予約フォーム・カレンダー実装デモ",
  description: "美容サロンを想定した、日付・時間帯選択と予約フォームのインタラクティブ実装例。",
  path: "/booking-demo",
});

export default function BookingDemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
