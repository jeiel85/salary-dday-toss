/**
 * 날짜 계산은 기기 시간대와 상관없이 한국 표준시(KST, UTC+9) 달력 날짜를 기준으로 한다.
 * KST는 일광절약시간이 없으므로 고정 오프셋으로 계산한다. (docs/DECISIONS.md 참고)
 */
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 86_400_000;

/** monthIndex는 0부터 시작한다(0 = 1월). */
export type CalendarDate = {
  year: number;
  monthIndex: number;
  day: number;
};

export function getKstCalendarDate(now: Date): CalendarDate {
  const shifted = new Date(now.getTime() + KST_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    monthIndex: shifted.getUTCMonth(),
    day: shifted.getUTCDate()
  };
}

export function getLastDayOfMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

export function clampDayToMonth(day: number, year: number, monthIndex: number): number {
  return Math.min(day, getLastDayOfMonth(year, monthIndex));
}

/** monthIndex가 0~11 범위를 벗어나면 연도를 넘겨 정규화한다. */
export function normalizeMonth(year: number, monthIndex: number): { year: number; monthIndex: number } {
  const normalized = new Date(Date.UTC(year, monthIndex, 1));
  return { year: normalized.getUTCFullYear(), monthIndex: normalized.getUTCMonth() };
}

export function compareCalendarDates(a: CalendarDate, b: CalendarDate): number {
  return toUtcTime(a) - toUtcTime(b);
}

export function differenceInCalendarDays(from: CalendarDate, to: CalendarDate): number {
  return Math.round((toUtcTime(to) - toUtcTime(from)) / DAY_MS);
}

function toUtcTime(date: CalendarDate): number {
  return Date.UTC(date.year, date.monthIndex, date.day);
}
