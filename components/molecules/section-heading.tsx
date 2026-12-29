import styles from "@/app/info.module.css";

type Props = { title: string; description: string };

export function SectionHeading({ title, description }: Props) {
  return <div className={styles.sectionHeading}><h2>{title}</h2><p>{description}</p></div>;
}
