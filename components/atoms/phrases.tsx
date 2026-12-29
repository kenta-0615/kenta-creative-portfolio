/** 見出しを文節の途中で折り返さない。word-break: auto-phrase に未対応のブラウザでも同じ位置で折り返す。 */
export function Phrases({ parts }: { parts: readonly string[] }) {
  return <>{parts.map((part, index) => <span key={index} style={{ display: "inline-block" }}>{part}</span>)}</>;
}
