import Image from "next/image";
import { ReliableLink } from "@/components/atoms/reliable-link";
import { CaseMock } from "@/components/molecules/case-mock";
import { ContactCta } from "@/components/organisms/contact-cta";
import { SiteShell } from "@/components/templates/site-shell";
import { industries } from "@/data/industries";
import { works } from "@/data/portfolio-content";
import { createPageMetadata } from "@/lib/page-metadata";
import styles from "../info.module.css";

export const metadata = createPageMetadata({ title: "制作事例", description: "美容・飲食・アパレル・電気会社・キャンペーンの自主制作を、課題・設計判断・実装・テストとともに紹介します。", path: "/works" });

export default function WorksPage() {
  return <SiteShell className={styles.page}>
      <section className={styles.hero}><h1><span>見た目だけでなく、</span><span>判断の理由まで。</span></h1><p>すべて自主制作です。想定した課題と対象、採用しなかった案、実装と確認の内容を事例ごとに載せています。</p></section>
      <div className={styles.works}>{works.map((work) => {
        const industry = industries.find(({ slug }) => slug === work.slug);
        const href = `/works/${work.slug}`;
        return <article key={work.slug}>
          <ReliableLink className={styles.cover} href={href} tabIndex={-1} aria-hidden="true">{industry ? <CaseMock item={industry} format="hp" /> : <Image src="/demo-react-native.webp" alt="" width={1280} height={800} unoptimized />}</ReliableLink>
          <h2><ReliableLink href={href}>{work.title}</ReliableLink><span>{work.industry}</span></h2>
          <p>{work.summary}</p>
        </article>;
      })}</div>
      <ContactCta title="目的に近い事例から、制作方法をご説明します" />
    </SiteShell>;
}
