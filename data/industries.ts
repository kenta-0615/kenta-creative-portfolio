export type Industry = {
  id: "beauty" | "food" | "fashion" | "energy" | "campaign";
  slug: string;
  name: string;
  brand: string;
  concept: string;
  audience: string;
  goal: string;
  palette: { primary: string; onPrimary: string; ink: string; surface: string };
  image?: string;
  heroLines: readonly string[];
  subcopy: string;
  cta: string;
  offer: string;
  hpSections: readonly string[];
  lpSections: readonly string[];
  banner: { lead?: string; lines: readonly string[] };
};

export const industries: readonly Industry[] = [
  {
    id: "beauty", slug: "lumiere-skin", name: "美容", brand: "LUMIÈRE SKIN",
    concept: "静けさの中に宿る、透明感。", audience: "30〜40代。自分の肌と丁寧に向き合いたい人", goal: "初回カウンセリング予約",
    palette: { primary: "#D8C29D", onPrimary: "#171713", ink: "#F8F4EC", surface: "#171713" }, image: "/beauty-hero.webp",
    heroLines: ["肌は、もっと静かに", "美しくなる。"], subcopy: "一人ひとりの肌履歴を読み解く、完全予約制スキンケアサロン。",
    cta: "肌診断を予約する", offer: "初回体験 6,600円",
    hpSections: ["コンセプト", "施術", "お客様の声", "サロン"], lpSections: ["悩みへの共感", "3つの原因", "施術メソッド", "症例・口コミ", "限定オファー"],
    banner: { lead: "初回限定", lines: ["肌質改善", "トリートメント", "40% OFF"] },
  },
  {
    id: "food", slug: "kinosara", name: "飲食", brand: "季ノ皿",
    concept: "旬を一皿に、夜を記憶に。", audience: "食に関心の高い30〜50代。記念日や会食での利用", goal: "ディナーコース予約",
    palette: { primary: "#B6403A", onPrimary: "#FFFFFF", ink: "#FFF8E8", surface: "#25130F" }, image: "/food-hero.webp",
    heroLines: ["今夜、", "旬に会いに行く。"], subcopy: "産地の景色まで味わう、季節の日本料理とナチュラルワイン。",
    cta: "席を予約する", offer: "秋のコース 7皿 8,800円",
    hpSections: ["旬の献立", "料理人", "空間", "お知らせ"], lpSections: ["季節の物語", "コース紹介", "生産者", "お客様の声", "空席案内"],
    banner: { lead: "限定ペアリングコース", lines: ["秋の実りを", "味わう"] },
  },
  {
    id: "fashion", slug: "elan-studio", name: "アパレル", brand: "ÉLAN STUDIO",
    concept: "輪郭を着る。意思を纏う。", audience: "20〜30代。モードとストリートを横断する層", goal: "新作コレクション購入",
    palette: { primary: "#D9FF43", onPrimary: "#0B0B0B", ink: "#FFFFFF", surface: "#1238C8" }, image: "/fashion-hero.webp",
    heroLines: ["WEAR", "YOUR", "POINT."], subcopy: "曖昧な毎日に、鮮明なシルエットを。2026年春夏コレクション。",
    cta: "コレクションを見る", offer: "第2弾 公開中",
    hpSections: ["新作", "コレクション", "ルックブック", "店舗"], lpSections: ["キービジュアル", "新作アイテム", "スタイリング", "サイズガイド", "購入"],
    banner: { lead: "送料無料 9月20日まで", lines: ["NEW", "DROP 02"] },
  },
  {
    id: "energy", slug: "hikari-energy", name: "電気会社", brand: "HIKARI ENERGY",
    concept: "電気を、選べる未来へ。", audience: "ファミリー世帯。電気代と環境負荷を見直したい人", goal: "料金シミュレーション完了",
    palette: { primary: "#0B5FFF", onPrimary: "#FFFFFF", ink: "#071B35", surface: "#E9F6F1" },
    heroLines: ["使うほど、未来が", "明るくなる電気。"], subcopy: "再生可能エネルギー比率70%。暮らしに合わせて選べるシンプルな料金プラン。",
    cta: "電気代を30秒で診断", offer: "平均 年間12,400円おトク",
    hpSections: ["料金プラン", "再エネ", "導入事例", "サポート"], lpSections: ["料金の課題", "節約シミュレーション", "選ばれる理由", "切替手順", "申込み"],
    banner: { lead: "切替0円", lines: ["基本料金", "3か月無料"] },
  },
  {
    id: "campaign", slug: "tokyo-creative-week", name: "キャンペーン", brand: "TOKYO CREATIVE WEEK",
    concept: "東京を、アイデアの会場に。", audience: "クリエイター、学生、新しい表現に出会いたい人", goal: "無料参加登録",
    palette: { primary: "#E45B3B", onPrimary: "#12151C", ink: "#1D1F4A", surface: "#F4C9D6" },
    heroLines: ["THE CITY IS", "THE VENUE."], subcopy: "展示、トーク、ワークショップ。東京の47会場を歩いて巡るクリエイティブフェス。",
    cta: "無料パスを手に入れる", offer: "10月12日〜18日",
    hpSections: ["プログラム", "登壇者", "会場", "チケット"], lpSections: ["開催宣言", "注目プログラム", "登壇者", "会場マップ", "参加登録"],
    banner: { lead: "10月12日〜18日", lines: ["東京を、", "アイデアの", "会場に。"] },
  },
];
