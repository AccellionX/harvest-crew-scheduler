import { HARVEST_DATES, WEEK_STARTS } from "@/data/seed";
import type { DateKey } from "@/lib/types";

const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function parseDateKey(key: DateKey): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDayLabel(key: DateKey): string {
  const date = parseDateKey(key);
  return `${WEEKDAY_SHORT[date.getDay()]} ${MONTH_SHORT[date.getMonth()]} ${date.getDate()}`;
}

export function formatDayShort(key: DateKey): string {
  const date = parseDateKey(key);
  return `${WEEKDAY_SHORT[date.getDay()]} ${date.getDate()}`;
}

export function formatMonthDay(key: DateKey): string {
  const date = parseDateKey(key);
  return `${MONTH_SHORT[date.getMonth()]} ${date.getDate()}`;
}

export function weekDatesFor(date: DateKey): DateKey[] {
  const start =
    WEEK_STARTS.find((ws) => {
      const week = HARVEST_DATES.filter((d) => d >= ws).slice(0, 6);
      return week.includes(date) || date >= ws;
    }) ?? WEEK_STARTS[0];

  // Prefer the week bucket that actually contains the date
  for (const ws of WEEK_STARTS) {
    const week = HARVEST_DATES.filter((d) => d >= ws && d < addDays(ws, 7));
    if (week.includes(date)) return week;
  }
  return HARVEST_DATES.filter((d) => d >= start && d < addDays(start, 7));
}

function addDays(key: DateKey, days: number): DateKey {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isHarvestDate(key: DateKey): boolean {
  return HARVEST_DATES.includes(key);
}
