import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** 現在時刻など、サーバーとブラウザで結果が変わる表示をブラウザ側だけで行うために使う。 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
