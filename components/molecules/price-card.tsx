import { PriceDisplay } from "@/components/atoms/price-display";
import type { PricePlan } from "@/types/service";
import styles from "@/app/info.module.css";

export function PriceCard({ plan }: { plan: PricePlan }) {
  return <article className={styles.priceRow}>
    <h3>{plan.title}</h3>
    <p>{plan.leadTime}</p>
    <PriceDisplay price={plan.price} />
  </article>;
}
