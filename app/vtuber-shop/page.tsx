import { createPageMetadata } from "@/lib/page-metadata";
import { VtuberShopTemplate } from "@/components/templates/vtuber-shop-template";

export const metadata = createPageMetadata({
  title: "個人VTuber向けECサイト制作事例",
  description: "架空の個人VTuber公式グッズストア。商品絞り込み、カート、購入直前までのEC体験を実装したポートフォリオです。",
  path: "/vtuber-shop",
});

export default function VtuberShopPage(){ return <VtuberShopTemplate/>; }
