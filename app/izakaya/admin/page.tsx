import { createPageMetadata } from "@/lib/page-metadata";
import { IzakayaAdminTemplate } from "@/components/templates/izakaya-admin-template";

export const metadata = createPageMetadata({ title:"居酒屋予約管理デモ", description:"居酒屋の予約一覧とステータス管理を体験できる、架空店舗の管理画面デモです。", path:"/izakaya/admin", robots:{ index:false, follow:false } });
export default function IzakayaAdminPage(){ return <IzakayaAdminTemplate/>; }
