import { notFound } from "next/navigation";
import { ReliableLink } from "@/components/atoms/reliable-link";
import { ContactCta } from "@/components/organisms/contact-cta";
import { SiteShell } from "@/components/templates/site-shell";
import { serviceDetails } from "@/data/portfolio-content";
import { createPageMetadata, formatPriceInMan } from "@/lib/page-metadata";
import styles from "../../info.module.css";

type Props = { params: Promise<{ slug: string }> };

const findService = (slug: string) => serviceDetails.find((item) => item.slug === slug);

export function generateStaticParams() { return serviceDetails.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  return service ? createPageMetadata({ title: `${service.searchName}の料金・納期｜${formatPriceInMan(service.price)}`, description: service.description, path: `/services/${slug}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  return <SiteShell className={styles.page}>
      <section className={styles.hero}><h1>{service.title}</h1><p>{service.lead}</p><ReliableLink className={styles.primary} href="/#contact">無料で案件相談する</ReliableLink></section>
      <div className={styles.detail}>
        <section><h2>料金の目安</h2><p className={styles.quote}>{service.price}</p></section>
        <section><h2>納期の目安</h2><p className={styles.quote}>{service.duration}</p></section>
        <section><h2>こんな課題に</h2><ul>{service.issues.map((issue) => <li key={issue}>{issue}</li>)}</ul></section>
        <section><h2>提供範囲</h2><ul>{service.scope.map((scope) => <li key={scope}>{scope}</li>)}</ul></section>
        <section><h2>対象となる方</h2><p>{service.audience}</p></section>
        <p className={styles.disclosure}>正式な料金と納期は、目的・ページ数・素材・機能を確認してお見積もりします。支払いや修正回数は<ReliableLink href="/services">制作条件</ReliableLink>をご覧ください。</p>
      </div>
      <ContactCta title="内容が決まっていなくても、相談から整理できます" />
    </SiteShell>;
}
