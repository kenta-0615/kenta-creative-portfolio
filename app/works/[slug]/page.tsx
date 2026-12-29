import Image from "next/image";
import { notFound } from "next/navigation";
import { ReliableLink } from "@/components/atoms/reliable-link";
import { CaseStage } from "@/components/organisms/case-stage";
import { ContactCta } from "@/components/organisms/contact-cta";
import { SiteShell } from "@/components/templates/site-shell";
import { industries } from "@/data/industries";
import { works } from "@/data/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";
import styles from "../../info.module.css";

type Props = { params: Promise<{ slug: string }> };

const findWork = (slug: string) => works.find((item) => item.slug === slug);

export function generateStaticParams() { return works.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const work = findWork(slug);
  return work ? createPageMetadata({ title: `${work.title}｜${work.industry}の制作事例`, description: `${work.summary}「${work.strategy[0]}」「${work.strategy[1]}」などの設計判断と、採用しなかった案、実装、テストの内容を紹介します。`, path: `/works/${slug}` }) : {};
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();
  const industry = industries.find((item) => item.slug === slug);

  return <SiteShell className={styles.page}>
      <header className={styles.hero}>
        <h1>{work.title}</h1>
        <p>{work.summary}</p>
        {!industry && <dl className={styles.lead}><div><dt>対象</dt><dd>{work.target}</dd></div><div><dt>目的</dt><dd>{work.conversion}</dd></div></dl>}
      </header>
      <div className={styles.stageArea}>{industry ? <CaseStage items={[industry]} /> : <Image src="/demo-react-native.webp" alt={`${work.title}の画面`} width={1280} height={800} unoptimized />}</div>
      <div className={styles.detail}>
        <section><h2>想定した課題</h2><p>{work.challenge}</p></section>
        <section><h2>採用しなかった案</h2><p>{work.rejected}</p></section>
        {([["設計の判断", work.strategy], ["実装技術", work.implementation], ["アクセシビリティ", work.accessibility], ["確認・テスト", work.tests]] as const).map(([title, items]) => <section key={title}><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
        <p className={styles.disclosure}>この事例は設計力・実装力を示す自主制作です。実在企業の成果や実測値としては掲載していません。</p>
        <nav className={styles.actions} aria-label="関連ページ">{work.demo && <ReliableLink className={styles.primary} href={work.demo}>操作デモを見る</ReliableLink>}<ReliableLink href="/works">事例一覧へ戻る</ReliableLink></nav>
      </div>
      <ContactCta title="同じような課題があればご相談ください" />
    </SiteShell>;
}
