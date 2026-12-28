export default function Loading() {
  return <main aria-live="polite" aria-busy="true" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
    <p>読み込んでいます…</p>
  </main>;
}
