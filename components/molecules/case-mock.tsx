import Image from "next/image";
import type { CSSProperties } from "react";
import type { Industry } from "@/data/industries";
import styles from "./case-mock.module.css";

export const mockFormats = [
  { id: "hp", label: "HP" },
  { id: "lp", label: "LP" },
  { id: "banner", label: "バナー" },
] as const;
export type MockFormat = (typeof mockFormats)[number]["id"];

type CaseMockProps = { item: Industry; format: MockFormat; wire?: boolean; priority?: boolean };

const festivalDays = [12, 13, 14, 15, 16, 17, 18];
const usage = [82, 74, 58, 46, 52, 70, 76, 62];

function Visual({ item, priority }: { item: Industry; priority?: boolean }) {
  if (item.image) return <div className={styles.visual} data-kind="photo"><Image src={item.image} alt="" width={1536} height={1024} sizes="(max-width: 700px) 100vw, 1200px" priority={priority} unoptimized /></div>;
  if (item.id === "campaign") return <div className={styles.visual} data-kind="week">{festivalDays.map((day) => <i key={day}>{day}</i>)}</div>;
  return <div className={styles.visual} data-kind="chart">{usage.map((height, index) => <i key={index} style={{ "--h": `${height}%` } as CSSProperties} />)}</div>;
}

function Lines({ lines }: { lines: readonly string[] }) {
  return <p className={styles.headline}>{lines.map((line) => <span key={line}>{line}</span>)}</p>;
}

function Homepage({ item, priority }: Omit<CaseMockProps, "format">) {
  return <div className={styles.homepage}>
    <Visual item={item} priority={priority} />
    <div className={styles.nav}><b>{item.brand}</b><span>{item.hpSections.map((section) => <i key={section}>{section}</i>)}</span></div>
    <Lines lines={item.heroLines} />
    <div className={styles.action}><p>{item.subcopy}</p><span className={styles.cta}>{item.cta}</span><small>{item.offer}</small></div>
  </div>;
}

/** 縦に長いLPを、上から順に3画面分に分けて並べる。 */
function LandingPage({ item }: { item: Industry }) {
  const [, second, third, fourth, last] = item.lpSections;
  return <div className={styles.landing}>
    <div className={styles.screen}><Visual item={item} /><Lines lines={item.heroLines} /><span className={styles.cta}>{item.cta}</span><div className={styles.rows}><i /><i /><i /></div></div>
    <div className={styles.screen}><b>{second}</b><p>{item.subcopy}</p><div className={styles.rows}><i /><i /><i /></div><b>{third}</b><p>{item.concept}</p><div className={styles.rows}><i /><i /><i /></div></div>
    <div className={styles.screen}><b>{fourth}</b><div className={styles.rows}><i /><i /></div><div className={styles.closing}><b>{last}</b><p>{item.offer}</p><span className={styles.cta}>{item.cta}</span></div></div>
  </div>;
}

function Banner({ item }: { item: Industry }) {
  const content = <><Visual item={item} /><div className={styles.bannerCopy}><small>{item.brand}</small>{item.banner.lead && <p>{item.banner.lead}</p>}<Lines lines={item.banner.lines} /><span className={styles.cta}>{item.cta}</span></div></>;
  return <div className={styles.banners}><div data-size="wide">{content}</div><div data-size="square">{content}</div></div>;
}

/** 同じ構造を「設計図」と「完成」の2通りに描く作例。大きさは親の幅に合わせて変わる。 */
export function CaseMock({ item, format, wire = false, priority }: CaseMockProps) {
  const label = mockFormats.find(({ id }) => id === format)?.label;
  const theme = { "--m-primary": item.palette.primary, "--m-on-primary": item.palette.onPrimary, "--m-ink": item.palette.ink, "--m-surface": item.palette.surface } as CSSProperties;
  return <div className={styles.mock} data-industry={item.id} data-format={format} data-wire={wire || undefined} style={wire ? undefined : theme} role={wire ? undefined : "img"} aria-hidden={wire || undefined} aria-label={wire ? undefined : `${item.brand}の${label}デザイン`}>
    {format === "hp" ? <Homepage item={item} priority={priority} /> : format === "lp" ? <LandingPage item={item} /> : <Banner item={item} />}
  </div>;
}
