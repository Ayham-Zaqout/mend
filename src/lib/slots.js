// Candidate appointment times. There is no availability API yet, so these are
// the clinic's request windows; the clinic confirms each request.
export const CLINIC_HOURS = { open: 10, close: 21 };
export const SLOT_MINUTES = 30;
export const BOOKING_DAYS = 7;
const LEAD_MINUTES = 30;

const pad = (n) => String(n).padStart(2, "0");

export const toDateKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const toSlotKey = (date) => `${toDateKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;

export function parseSlotKey(slotKey) {
  const [d, t] = slotKey.split("T");
  const [y, m, day] = d.split("-").map(Number);
  const [h, min] = t.split(":").map(Number);
  return new Date(y, m - 1, day, h, min);
}

/**
 * @param {Date} now
 * @param {{ includeToday?: boolean, isTaken?: (slotKey: string) => boolean }} options
 */
export function buildDays(now, { includeToday = true, isTaken = () => false } = {}) {
  const earliest = new Date(now.getTime() + LEAD_MINUTES * 60_000);
  const days = [];
  for (let offset = includeToday ? 0 : 1; days.length < BOOKING_DAYS; offset++) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const slots = [];
    for (
      let minutes = CLINIC_HOURS.open * 60;
      minutes < CLINIC_HOURS.close * 60;
      minutes += SLOT_MINUTES
    ) {
      const startsAt = new Date(day);
      startsAt.setHours(0, minutes, 0, 0);
      if (startsAt < earliest) continue;
      const key = toSlotKey(startsAt);
      slots.push({ key, startsAt, taken: isTaken(key) });
    }
    if (slots.length) days.push({ key: toDateKey(day), date: day, slots });
  }
  return days;
}

export const dayPart = (date) =>
  date.getHours() < 12 ? "Morning" : date.getHours() < 17 ? "Afternoon" : "Evening";

export const formatTime = (date) =>
  date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

export const formatDateLong = (date) =>
  date.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" });
