export const reservationStatuses = ["new", "confirmed", "visited", "cancelled"] as const;
export type ReservationStatus = typeof reservationStatuses[number];

export const reservationTimes = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"] as const;

export type IzakayaReservation = {
  id: string;
  createdAt: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  partySize: number;
  course: string;
  notes: string;
  status: ReservationStatus;
};

export type ReservationInput = Omit<IzakayaReservation, "id" | "createdAt" | "status">;

function parseLocalDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

export function validateReservation(input: ReservationInput, now = new Date()): string[] {
  const errors: string[] = [];
  const date = parseLocalDate(input.date);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isValidTime = reservationTimes.some((time) => time === input.time);
  if (!date) errors.push("日付を選択してください");
  else if (date < today) errors.push("本日以降の日付を選択してください");
  else if (date.getDay() === 0) errors.push("日曜日は定休日です。別の日付を選択してください");
  if (!isValidTime) errors.push("時間を選択してください");
  else if (date?.getTime() === today.getTime()) {
    const [hours, minutes] = input.time.split(":").map(Number);
    if (hours * 60 + minutes <= now.getHours() * 60 + now.getMinutes()) errors.push("現在より後の時間を選択してください");
  }
  if (input.name.trim().length < 2) errors.push("お名前を入力してください");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.push("メールアドレスを確認してください");
  if (!/^[0-9-]{10,13}$/.test(input.phone)) errors.push("電話番号を確認してください");
  if (!Number.isInteger(input.partySize) || input.partySize < 1 || input.partySize > 12) errors.push("人数は1〜12名で選択してください");
  return errors;
}

export function createReservation(input: ReservationInput, now = new Date()): IzakayaReservation {
  return {
    ...input,
    id: `R-${now.getTime().toString(36).toUpperCase()}`,
    createdAt: now.toISOString(),
    status: "new",
  };
}

export function changeReservationStatus(
  reservations: IzakayaReservation[],
  id: string,
  status: ReservationStatus,
): IzakayaReservation[] {
  return reservations.map((reservation) => reservation.id === id ? { ...reservation, status } : reservation);
}
