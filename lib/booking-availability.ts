export const bookingTimeSlots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"] as const;

const LIMITED_SLOT_COUNT = 2;

export type BookingAvailability = "available" | "limited" | "full" | "closed";

function startOfDay(date: Date) {
  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  return normalized;
}

function getBaseAvailability(target: Date, now: Date): BookingAvailability {
  if (target < startOfDay(now) || target.getDay() === 0) return "closed";

  const cycle = target.getDate() % 7;
  if (cycle === 0 || cycle === 5) return "full";
  if (cycle === 2 || cycle === 4 || cycle === 6) return "limited";
  return "available";
}

function isUpcoming(slot: string, target: Date, now: Date) {
  const [hours, minutes] = slot.split(":").map(Number);
  const start = new Date(target);
  start.setHours(hours, minutes, 0, 0);
  return start > now;
}

export function getAvailableTimeSlots(day: Date, now = new Date()): readonly string[] {
  const target = startOfDay(day);
  const status = getBaseAvailability(target, now);
  if (status === "closed" || status === "full") return [];

  const offset = target.getDate() % 3;
  const slots = status === "available"
    ? bookingTimeSlots
    : bookingTimeSlots.filter((_, index) => index % 3 === offset).slice(0, LIMITED_SLOT_COUNT);
  return slots.filter((slot) => isUpcoming(slot, target, now));
}

/** 当日は残り枠から状態を決め、カレンダーの記号と選べる時間を一致させる。 */
export function getBookingAvailability(day: Date, now = new Date()): BookingAvailability {
  const status = getBaseAvailability(startOfDay(day), now);
  if (status === "closed" || status === "full") return status;

  const remaining = getAvailableTimeSlots(day, now).length;
  if (remaining === 0) return "closed";
  return remaining <= LIMITED_SLOT_COUNT ? "limited" : "available";
}

export function getAvailabilitySymbol(status: BookingAvailability) {
  if (status === "available") return "○";
  if (status === "limited") return "△";
  if (status === "full") return "×";
  return "";
}
