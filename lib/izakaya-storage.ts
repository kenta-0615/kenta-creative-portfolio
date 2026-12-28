import { reservationStatuses, type IzakayaReservation } from "./izakaya-reservation.ts";

const storageKey = "kenty-izakaya-reservations";
const textFields = ["id", "createdAt", "date", "time", "name", "email", "phone", "course", "notes"] as const;

function isReservation(value: unknown): value is IzakayaReservation {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return textFields.every((field) => typeof item[field] === "string")
    && Number.isInteger(item.partySize)
    && reservationStatuses.some((status) => status === item.status);
}

/** 壊れたデータや古い形式の項目は読み飛ばし、画面が止まらないようにする。 */
export function parseStoredReservations(raw: string | null): IzakayaReservation[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(value) ? value.filter(isReservation) : [];
  } catch {
    return [];
  }
}

/** 保存済みの内容を優先し、まだ保存されていないサンプルだけを補う。 */
export function mergeReservations(saved: IzakayaReservation[], samples: IzakayaReservation[]): IzakayaReservation[] {
  const savedIds = new Set(saved.map(({ id }) => id));
  return [...saved, ...samples.filter(({ id }) => !savedIds.has(id))];
}

export function loadReservations(): IzakayaReservation[] {
  try {
    return parseStoredReservations(localStorage.getItem(storageKey));
  } catch {
    return [];
  }
}

/** ブラウザの設定や容量不足で保存できなかった場合はfalseを返す。 */
export function saveReservations(reservations: IzakayaReservation[]): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify(reservations));
    return true;
  } catch {
    return false;
  }
}
