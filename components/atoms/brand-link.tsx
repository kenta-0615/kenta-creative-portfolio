import { ReliableLink } from "@/components/atoms/reliable-link";
import styles from "./brand-link.module.css";

export function BrandLink() {
  return <ReliableLink className={styles.brand} href="/">KENTY CREATIVE</ReliableLink>;
}
