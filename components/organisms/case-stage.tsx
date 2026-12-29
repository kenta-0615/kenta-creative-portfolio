"use client";

import { useState, type CSSProperties } from "react";
import { ReliableLink } from "@/components/atoms/reliable-link";
import { CaseMock, mockFormats, type MockFormat } from "@/components/molecules/case-mock";
import type { Industry } from "@/data/industries";
import styles from "./case-stage.module.css";

type CaseStageProps = { items: readonly Industry[]; intro?: boolean };

/** つまみを動かすと、同じ画面の設計図が完成デザインに変わる。 */
export function CaseStage({ items, intro = false }: CaseStageProps) {
  const [activeId, setActiveId] = useState(items[0].id);
  const [format, setFormat] = useState<MockFormat>("hp");
  const [cut, setCut] = useState(50);
  const item = items.find(({ id }) => id === activeId) ?? items[0];

  return <div className={styles.stage}>
    <div className={styles.controls}>
      {items.length > 1 && <div className={styles.industries} role="group" aria-label="業種">{items.map(({ id, name }) => <button type="button" key={id} aria-pressed={id === activeId} onClick={() => setActiveId(id)}>{name}</button>)}</div>}
      <div className={styles.formats} role="group" aria-label="制作物">{mockFormats.map(({ id, label }) => <button type="button" key={id} aria-pressed={id === format} onClick={() => setFormat(id)}>{label}</button>)}</div>
    </div>
    <div className={styles.frame} data-intro={intro || undefined} style={{ "--cut": `${cut}%` } as CSSProperties}>
      <CaseMock item={item} format={format} priority={intro} />
      <div className={styles.plan}><CaseMock item={item} format={format} wire /></div>
      <input className={styles.range} type="range" min={0} max={100} value={cut} onChange={(event) => setCut(Number(event.target.value))} aria-label="設計図と完成デザインの境目" aria-valuetext={`左から${cut}%が設計図`} />
      <span className={styles.handle} aria-hidden="true"><span>設計図</span><i /><span>完成</span></span>
    </div>
    <div className={styles.caption}>
      <p><b>{item.brand}</b>{item.concept}</p>
      <dl><div><dt>対象</dt><dd>{item.audience}</dd></div><div><dt>目的</dt><dd>{item.goal}</dd></div></dl>
      {intro && <ReliableLink href={`/works/${item.slug}`}>この事例の設計判断を読む</ReliableLink>}
    </div>
  </div>;
}
