import {
  clampDayToMonth,
  compareCalendarDates,
  differenceInCalendarDays,
  getKstCalendarDate,
  normalizeMonth,
  type CalendarDate
} from "../../lib/date";
import { formatKRW } from "../../lib/format";
import {
  MAX_AMOUNT,
  salaryInputFields,
  type BudgetStatus,
  type SalaryBudgetInput,
  type SalaryBudgetResult,
  type SalaryFormValues,
  type SalaryInputErrors,
  type SalaryInputField
} from "./model";

export function isValidPayday(payday: number): boolean {
  return Number.isInteger(payday) && payday >= 1 && payday <= 31;
}

/**
 * 오늘(KST) 기준 다음 월급일을 구한다.
 * - 이번 달 월급일이 오늘이거나 이후면 이번 달 월급일
 * - 이미 지났으면 다음 달 월급일
 * - 29~31일 월급일은 짧은 달에서 말일로 보정
 */
export function getNextPayday(payday: number, now = new Date()): CalendarDate {
  if (!isValidPayday(payday)) {
    throw new Error("Payday must be an integer between 1 and 31.");
  }

  const today = getKstCalendarDate(now);
  const thisMonthPayday: CalendarDate = {
    year: today.year,
    monthIndex: today.monthIndex,
    day: clampDayToMonth(payday, today.year, today.monthIndex)
  };

  if (compareCalendarDates(thisMonthPayday, today) >= 0) {
    return thisMonthPayday;
  }

  const next = normalizeMonth(today.year, today.monthIndex + 1);
  return { ...next, day: clampDayToMonth(payday, next.year, next.monthIndex) };
}

/** 월급일까지 남은 일수. 월급일이 오늘이면 0으로 나누지 않도록 1로 본다. */
export function calculateDaysUntilPayday(payday: number, now = new Date()): number {
  const today = getKstCalendarDate(now);
  return Math.max(1, differenceInCalendarDays(today, getNextPayday(payday, now)));
}

export function calculateRemainingBudget(input: SalaryBudgetInput): number {
  return input.monthlyBudget - input.spentAmount - input.fixedUpcomingAmount;
}

export function getBudgetStatus(remainingBudget: number, dailyAvailableAmount: number): BudgetStatus {
  if (remainingBudget <= 0) return "danger";
  if (dailyAvailableAmount >= 20_000) return "safe";
  if (dailyAvailableAmount >= 10_000) return "caution";
  return "danger";
}

export function getStatusMessage(status: BudgetStatus): string {
  if (status === "safe") return "이 속도라면 월급일까지 여유가 있어요.";
  if (status === "caution") return "조금만 조절하면 월급일까지 버틸 수 있어요.";
  return "오늘부터 지출을 줄이는 게 좋아요.";
}

function getResultMessage(status: BudgetStatus, input: SalaryBudgetInput, remainingBudget: number): string {
  if (remainingBudget < 0) {
    // 이미 쓴 금액만으로 예산을 넘었을 때만 "더 썼어요"라고 안내하고,
    // 예정 고정지출 때문에 모자라는 경우는 부족액으로 안내한다.
    const overspent = input.spentAmount - input.monthlyBudget;
    const reason =
      overspent > 0
        ? `예산보다 ${formatKRW(overspent)} 더 썼어요.`
        : `예정 고정지출까지 포함하면 ${formatKRW(-remainingBudget)}이 부족해요.`;
    return `${reason} ${getStatusMessage(status)}`;
  }
  if (remainingBudget === 0) {
    return `남은 사용 가능 금액이 없어요. ${getStatusMessage(status)}`;
  }
  return getStatusMessage(status);
}

export function calculateSalaryBudget(input: SalaryBudgetInput, now = new Date()): SalaryBudgetResult {
  const today = getKstCalendarDate(now);
  const nextPayday = getNextPayday(input.payday, now);
  const daysUntilPayday = Math.max(1, differenceInCalendarDays(today, nextPayday));
  const remainingBudget = calculateRemainingBudget(input);
  const dailyAvailableAmount = remainingBudget <= 0 ? 0 : Math.floor(remainingBudget / daysUntilPayday);
  const status = getBudgetStatus(remainingBudget, dailyAvailableAmount);

  return {
    daysUntilPayday,
    isPaydayToday: compareCalendarDates(nextPayday, today) === 0,
    nextPayday,
    remainingBudget,
    dailyAvailableAmount,
    status,
    message: getResultMessage(status, input, remainingBudget)
  };
}

const fieldLabels: Record<SalaryInputField, string> = {
  payday: "월급일",
  monthlyBudget: "이번 달 사용 가능 금액",
  spentAmount: "이미 쓴 금액",
  fixedUpcomingAmount: "예정 고정지출"
};

const PAYDAY_RANGE_MESSAGE = "월급일은 1일부터 31일 사이로 입력해주세요.";

/**
 * 입력 문자열을 숫자로 바꾼다.
 * - 빈 값은 null
 * - 쉼표, 공백, 끝의 "원"/"일"은 허용
 * - 그 밖의 문자(지수 표기, 16진수, 기호 등)가 섞이면 NaN
 */
export function parseNumberInput(raw: string): number | null {
  const normalized = raw.replace(/[,\s]/g, "").replace(/(\d)[원일]$/, "$1");
  if (normalized === "") return null;
  if (!/^[+-]?\d+(\.\d+)?$/.test(normalized)) return Number.NaN;
  return Number(normalized);
}

function validateAmount(field: SalaryInputField, value: number, allowZero: boolean): string | undefined {
  const label = fieldLabels[field];
  if (!Number.isFinite(value)) return `${label}은 숫자로만 입력해주세요.`;
  if (allowZero ? value < 0 : value <= 0) {
    return allowZero ? `${label}은 0원 이상이어야 해요.` : `${label}은 0원보다 커야 해요.`;
  }
  if (!Number.isInteger(value)) return `${label}은 원 단위로 입력해주세요.`;
  if (value > MAX_AMOUNT) return `${label}은 10억 원 이하로 입력해주세요.`;
  return undefined;
}

export function validateSalaryInput(input: SalaryBudgetInput): SalaryInputErrors {
  const errors: SalaryInputErrors = {};

  if (!isValidPayday(input.payday)) {
    errors.payday = PAYDAY_RANGE_MESSAGE;
  }

  const amountRules: Array<[SalaryInputField, boolean]> = [
    ["monthlyBudget", false],
    ["spentAmount", true],
    ["fixedUpcomingAmount", true]
  ];
  for (const [field, allowZero] of amountRules) {
    const message = validateAmount(field, input[field], allowZero);
    if (message) errors[field] = message;
  }

  return errors;
}

export function hasErrors(errors: SalaryInputErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getFirstErrorField(errors: SalaryInputErrors): SalaryInputField | undefined {
  return salaryInputFields.find((field) => errors[field] !== undefined);
}

/**
 * 폼 문자열을 검증된 입력값으로 바꾼다.
 * 월급일과 이번 달 사용 가능 금액은 필수이고, 이미 쓴 금액과 예정 고정지출은 비우면 0원으로 본다.
 */
export function parseSalaryForm(values: SalaryFormValues): { input: SalaryBudgetInput; errors: SalaryInputErrors } {
  const parsed = {
    payday: parseNumberInput(values.payday),
    monthlyBudget: parseNumberInput(values.monthlyBudget),
    spentAmount: parseNumberInput(values.spentAmount),
    fixedUpcomingAmount: parseNumberInput(values.fixedUpcomingAmount)
  };

  const input: SalaryBudgetInput = {
    payday: parsed.payday ?? Number.NaN,
    monthlyBudget: parsed.monthlyBudget ?? Number.NaN,
    spentAmount: parsed.spentAmount ?? 0,
    fixedUpcomingAmount: parsed.fixedUpcomingAmount ?? 0
  };

  const errors = validateSalaryInput(input);
  if (parsed.payday === null) errors.payday = "월급일을 입력해주세요.";
  if (parsed.monthlyBudget === null) errors.monthlyBudget = "이번 달 사용 가능 금액을 입력해주세요.";

  return { input, errors };
}
