import { createPageMetadata } from "@/lib/page-metadata";
import { IzakayaReservationTemplate } from "@/components/templates/izakaya-reservation-template";

export const metadata = createPageMetadata({ title:"居酒屋予約フォームデモ", description:"日時・人数の選択から予約登録までを体験できる、架空店舗の予約フォームデモです。", path:"/izakaya/reserve", robots:{ index:false, follow:true } });
export default function IzakayaReservePage(){ return <IzakayaReservationTemplate/>; }
