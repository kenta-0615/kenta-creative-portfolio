import { ReliableLink } from "@/components/atoms/reliable-link";
import { serviceDetails } from "@/data/portfolio-content";
import styles from "./service-price-list.module.css";

type ServiceSlug = (typeof serviceDetails)[number]["slug"];

export function ServicePriceList({ slugs }: { slugs: readonly ServiceSlug[] }) {
  return <ul className={styles.list}>{serviceDetails.filter(({ slug }) => slugs.includes(slug)).map((service) => <li key={service.slug}>
    <ReliableLink href={`/services/${service.slug}`}>{service.title}</ReliableLink>
    <span className={styles.price}>{service.price}</span>
    <p>{service.scope.join("、")}</p>
  </li>)}</ul>;
}
