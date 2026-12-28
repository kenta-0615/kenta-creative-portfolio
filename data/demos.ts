export type Demo = { title: string; description: string; href: string; image: string; secondary?: { label: string; href: string } };

export const demos: readonly Demo[] = [
  { title: "個人VTuberの公式ECサイト", description: "商品の絞り込みから、カートへの追加、数量変更まで。", href: "/vtuber-shop", image: "/demo-vtuber-shop.webp" },
  { title: "居酒屋の店舗サイトと予約管理", description: "予約を登録すると、管理画面の一覧に反映されます。", href: "/izakaya", image: "/demo-izakaya.webp", secondary: { label: "管理画面を開く", href: "/izakaya/admin" } },
  { title: "美容サロンの予約カレンダー", description: "空き日の確認から時間選択、入力までを一画面で。", href: "/booking-demo", image: "/demo-booking.webp" },
  { title: "習慣管理のモバイルアプリ", description: "React Nativeで実装したアプリの画面を、ブラウザ用のデモで試せます。", href: "/react-native-app", image: "/demo-react-native.webp" },
];
