import { ReliableLink } from "@/components/atoms/reliable-link";
import styles from "@/app/info.module.css";

export function ContactCta({ title, children }: { title: string; children?: string }) {
  return <section className={styles.cta}>
    <div><h2>{title}</h2><p>{children ?? "相談だけでも可。通常2営業日以内にご連絡します。"}</p></div>
    <ReliableLink className={styles.primary} href="/#contact">無料で案件相談する</ReliableLink>
  </section>;
}
