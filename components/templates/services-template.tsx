import { ReliableLink } from "@/components/atoms/reliable-link";
import { SectionHeading } from "@/components/molecules/section-heading";
import { ContactCta } from "@/components/organisms/contact-cta";
import { PriceSection } from "@/components/organisms/price-section";
import { SiteShell } from "@/components/templates/site-shell";
import { caseStudies, faqItems, services } from "@/data/services";
import styles from "@/app/info.module.css";

export function ServicesTemplate() {
  return <SiteShell className={styles.page}>
      <section className={styles.hero}><h1><span>仕事の範囲を、</span><span>明確に。</span></h1><p>React・TypeScript実装、Web制作、保守・改善について、相談前に知りたい料金、納期、修正範囲をまとめました。正式な内容はヒアリング後のお見積書で確定します。</p></section>
      <section className={styles.section}>
        <SectionHeading title="ケンティについて" description="React・TypeScriptの実務3年、制作会社でのWeb制作1年7か月。見た目だけで終わらせず、問い合わせ・予約・購入といった次の行動まで設計し、公開後の運用まで一貫して対応します。" />
        <ul className={styles.services}>{services.map((service) => <li key={service.number}><h3>{service.title}</h3><p>{service.description}</p><p className={styles.items}>{service.items.join("、")}</p></li>)}</ul>
      </section>
      <PriceSection />
      <section className={styles.section}>
        <SectionHeading title="制作事例" description="現在公開中の事例は、設計力と実装力を示す自主制作です。守秘義務のある案件や許可を得ていない実案件を、実績として偽って掲載しません。" />
        <ul className={styles.cases}>{caseStudies.map((item) => <li key={item.title}><h3><ReliableLink href={item.href}>{item.title}</ReliableLink></h3><p>{item.description}</p><span>{item.industry}</span></li>)}</ul>
        <p className={styles.notice}><b>お客様の声</b>公開許可をいただいた声は現在準備中です。架空のレビューは掲載せず、公開できるものが整い次第追加します。</p>
      </section>
      <section className={`${styles.section} ${styles.split}`}>
        <SectionHeading title="よくある質問" description="ここにない内容は、お問い合わせフォームからご相談ください。" />
        <div className={styles.faq}>{faqItems.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section>
      <section className={`${styles.section} ${styles.split}`}>
        <SectionHeading title="安心して相談いただくために" description="個人情報の取扱いと販売形態を明確にしています。" />
        <dl className={styles.definitions}>
          <div><dt>個人情報</dt><dd>問い合わせで取得する情報の利用目的と管理方針は、<ReliableLink href="/privacy">プライバシーポリシー</ReliableLink>で公開しています。</dd></div>
          <div><dt>特定商取引</dt><dd>現在、本サイト上で決済を伴う商品販売は行っていません。オンライン販売を始める場合は、必要事項を掲載してから販売します。</dd></div>
          <div><dt>独自ドメイン</dt><dd>取得、DNS設定、SSL、www有無の統一、旧URLからの移行まで対応できます。</dd></div>
        </dl>
      </section>
      <ContactCta title="まずは目的と課題を聞かせてください" />
    </SiteShell>;
}
