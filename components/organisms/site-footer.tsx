import { ReliableLink } from "@/components/atoms/reliable-link";
import styles from "./site-chrome.module.css";

export function SiteFooter() {
  return <footer className={styles.footer}>
    <p>© 2026 KENTY CREATIVE</p>
    <nav aria-label="フッターナビゲーション">
      <ReliableLink href="/works">制作事例</ReliableLink>
      <ReliableLink href="/services">料金・制作条件</ReliableLink>
      <ReliableLink href="/privacy">プライバシーポリシー</ReliableLink>
      <ReliableLink href="/ops">運用ログイン</ReliableLink>
    </nav>
  </footer>;
}
