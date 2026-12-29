import { BrandLink } from "@/components/atoms/brand-link";
import { ReliableLink } from "@/components/atoms/reliable-link";
import styles from "./site-chrome.module.css";

export function SiteHeader() {
  return <header className={styles.header}>
    <BrandLink />
    <nav aria-label="メインナビゲーション">
      <ReliableLink href="/works">制作事例</ReliableLink>
      <ReliableLink href="/#demos">操作デモ</ReliableLink>
      <ReliableLink href="/services">料金・制作条件</ReliableLink>
    </nav>
    <ReliableLink className={styles.contact} href="/#contact">相談する</ReliableLink>
  </header>;
}
