"use client";

import { useRef, useState, type FormEvent } from "react";
import { ReliableLink } from "@/components/atoms/reliable-link";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { INQUIRY_MESSAGE_MIN_LENGTH } from "@/lib/inquiry-validation";
import styles from "./inquiry-form.module.css";

const networkError = "送信できませんでした。通信を確認して再度お試しください";

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const started = useRef(false);

  const trackStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("contact_start");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = { ...Object.fromEntries(new FormData(form).entries()), elapsedMs: Math.round(performance.now()) };
    let failure = networkError;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        if (result.error) failure = result.error;
        throw new Error(failure);
      }
      trackEvent("contact_submit");
      started.current = false;
      setMessageLength(0);
      setSubmitted(true);
      document.getElementById("contact")?.scrollIntoView({ block: "start" });
    } catch {
      trackEvent("contact_error");
      setError(failure);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) return <div className={styles.success} role="status">
    <h3>お問い合わせを受け付けました</h3>
    <p>内容を確認し、通常2営業日以内にご連絡します。送信内容は、非公開の運用画面で管理します。</p>
    <button type="button" onClick={() => setSubmitted(false)}>別の相談を送る</button>
  </div>;

  return <form className={styles.form} onSubmit={submit} onChange={trackStart}>
      <div className={styles.row}><label><span>お名前<em>必須</em></span><Input name="name" autoComplete="name" required placeholder="例：山田 太郎" /></label><label><span>会社名・屋号</span><Input name="company" autoComplete="organization" placeholder="例：株式会社○○" /></label></div>
      <label><span>メールアドレス<em>必須</em></span><Input name="email" type="email" autoComplete="email" required placeholder="example@email.com" /></label>
      <div className={styles.row}><label><span>依頼区分<em>必須</em></span><NativeSelect name="clientType" required defaultValue=""><NativeSelectOption value="" disabled>選択してください</NativeSelectOption><NativeSelectOption>店舗・個人事業</NativeSelectOption><NativeSelectOption>企業・団体</NativeSelectOption><NativeSelectOption>制作会社・開発会社</NativeSelectOption><NativeSelectOption>その他</NativeSelectOption></NativeSelect></label><label><span>ご相談内容<em>必須</em></span><NativeSelect name="projectType" required defaultValue=""><NativeSelectOption value="" disabled>選択してください</NativeSelectOption><NativeSelectOption>ホームページ制作</NativeSelectOption><NativeSelectOption>LP制作</NativeSelectOption><NativeSelectOption>バナー制作</NativeSelectOption><NativeSelectOption>予約フォーム</NativeSelectOption><NativeSelectOption>フロントエンド実装</NativeSelectOption><NativeSelectOption>業務委託・開発チーム参画</NativeSelectOption><NativeSelectOption>保守・改善</NativeSelectOption><NativeSelectOption>その他</NativeSelectOption></NativeSelect></label></div>
      <div className={styles.row}><label><span>ご予算</span><NativeSelect name="budget" defaultValue=""><NativeSelectOption value="">未定・相談したい</NativeSelectOption><NativeSelectOption>5万円未満</NativeSelectOption><NativeSelectOption>5〜15万円</NativeSelectOption><NativeSelectOption>15〜30万円</NativeSelectOption><NativeSelectOption>30万円以上</NativeSelectOption></NativeSelect></label><label><span>希望納期</span><NativeSelect name="schedule" defaultValue=""><NativeSelectOption value="">未定・相談したい</NativeSelectOption><NativeSelectOption>1か月以内</NativeSelectOption><NativeSelectOption>2〜3か月以内</NativeSelectOption><NativeSelectOption>3か月以上先</NativeSelectOption></NativeSelect></label></div>
      <label><span>参考サイト・資料のURL</span><Input name="referenceUrl" type="url" inputMode="url" placeholder="https://example.com" /></label>
      <label><span>ご相談内容の詳細<em>必須</em></span><Textarea name="message" required minLength={INQUIRY_MESSAGE_MIN_LENGTH} rows={7} placeholder="目的、必要なページ、参考サイト、現在のお困りごとなどをご記入ください。" aria-describedby="message-count" onChange={(event) => setMessageLength(event.currentTarget.value.trim().length)} /><small id="message-count">{messageLength}文字（{INQUIRY_MESSAGE_MIN_LENGTH}文字以上）</small></label><label className={styles.honeypot} aria-hidden="true">Webサイト<Input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className={styles.consent}><input type="checkbox" required /><span>入力内容を案件相談の確認目的で利用することに同意します。<em>必須</em></span></label>
    {error && <p className={styles.error} role="alert">{error}（入力内容は保持されています）</p>}
    <button className={styles.submit} type="submit" disabled={submitting} aria-busy={submitting}>{submitting ? "送信しています…" : "この内容で相談する"}</button>
    <p className={styles.note}>送信内容は案件対応以外の目的には利用しません。取扱いは<ReliableLink href="/privacy">プライバシーポリシー</ReliableLink>をご覧ください。</p>
  </form>;
}
