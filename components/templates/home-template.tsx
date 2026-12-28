import Image from "next/image";
import { ReliableLink } from "@/components/atoms/reliable-link";
import { ServicePriceList } from "@/components/molecules/service-price-list";
import { CaseStage } from "@/components/organisms/case-stage";
import { InquiryForm } from "@/components/organisms/inquiry-form";
import { SiteShell } from "@/components/templates/site-shell";
import { demos } from "@/data/demos";
import { industries } from "@/data/industries";
import styles from "@/app/home.module.css";

const career = [
  ["Web業界での経験", "5年以上"],
  ["React・TypeScriptの実務", "3年"],
  ["制作会社でのHP・LP制作", "1年7か月"],
] as const;

const process = [
  ["整理する", "競合、お客様、検索される言葉を調べ、誰に何を伝えるかを決めます。"],
  ["組み立てる", "載せる情報の順番を決め、ワイヤーフレームで確認していただきます。"],
  ["デザインする", "業種とブランドに合う見た目を作り、各工程2回まで修正します。"],
  ["実装して確かめる", "React・TypeScriptで組み、スマートフォン表示とテストを確認して公開します。"],
] as const;

const quality = [
  "型検査、コード検査、自動テスト、本番ビルドを公開前に実行",
  "見出しの階層と、検索される言葉を一致させる",
  "構造化データ、OGP、サイトマップを設定",
  "画像の代替テキスト、WebP、遅延読み込みに対応",
  "キーボード操作と、動きを減らす設定に対応",
  "計測は個人情報を含めず、操作の種類だけを記録",
] as const;

export function HomeTemplate() {
  return <SiteShell className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <h1><span>HP・LP・ECを、</span><span>設計からReact実装まで。</span></h1>
          <div>
            <p>店舗や企業のWebサイトを、情報の整理からデザイン、実装、公開後の改善まで一人で担当します。下の画面を左右に動かすと、設計図が完成デザインに変わります。</p>
            <div className={styles.actions}><a className={styles.primary} href="#contact">無料で案件相談する</a><ReliableLink href="/services">料金・制作条件を見る</ReliableLink></div>
          </div>
        </div>
        <CaseStage items={industries} intro />
      </section>

      <section className={styles.section}>
        <h2>頼める仕事と料金の目安</h2>
        <div className={styles.columns}>
          <div><h3>店舗・事業者の方</h3><p>集客から日々の運用までを考えて、サイトと予約の仕組みを作ります。</p><ServicePriceList slugs={["homepage", "landing-page", "booking-system"]} /></div>
          <div><h3>制作会社・開発チームの方</h3><p>既存のデザインやコードに合わせて、実装と改善を引き受けます。</p><ServicePriceList slugs={["frontend", "maintenance"]} />
            <dl className={styles.career}>{career.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className={styles.section} id="demos">
        <h2>触って試せる実装</h2>
        <p className={styles.lead}>すべて架空の設定で作った自主制作です。入力した個人情報や決済情報は、外部に送信されません。</p>
        <div className={styles.demos}>{demos.map((demo) => <article key={demo.href}>
          <ReliableLink href={demo.href} tabIndex={-1} aria-hidden="true"><Image src={demo.image} alt="" width={1200} height={750} sizes="(max-width: 700px) 100vw, 640px" unoptimized /></ReliableLink>
          <h3><ReliableLink href={demo.href}>{demo.title}</ReliableLink></h3>
          <p>{demo.description}{demo.secondary && <> <ReliableLink href={demo.secondary.href}>{demo.secondary.label}</ReliableLink></>}</p>
        </article>)}</div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`}>
        <div className={styles.columns}>
          <div><h2>進め方</h2><ol className={styles.process}>{process.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></div>
          <div><h2>公開前に確かめること</h2><ul className={styles.quality}>{quality.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.contact}`} id="contact">
        <div><h2>無料で案件相談する</h2><p>内容が決まっていなくても大丈夫です。入力は2〜3分ほど、通常2営業日以内にご連絡します。</p><ul><li>相談だけでも可、無理な営業はしません</li><li>秘密保持契約も相談できます</li><li>オンラインで打ち合わせできます</li></ul></div>
        <InquiryForm />
      </section>
    </SiteShell>;
}
