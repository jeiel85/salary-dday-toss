import { clampDayToMonth, differenceInCalendarDays } from "../../lib/date";
import type { BudgetStatus, SalaryBudgetInput, SalaryBudgetResult } from "./model";

export function calculateDaysUntilPayday(payday: number, today = new Date()): number {
  if (!Number.isInteger(payday) || payday < 1 || payday > 31) {
    throw new Error("Payday must be an integer between 1 and 31.");
  }

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const todayDate = new Date(currentYear, currentMonth, today.getDate());

  const currentMonthDay = clampDayToMonth(payday, currentYear, currentMonth);
  let targetDate = new Date(currentYear, currentMonth, currentMonthDay);

  if (targetDate < todayDate) {
    const nextMonthDate = new Date(currentYear, currentMonth + 1, 1);
    const nextYear = nextMonthDate.getFullYear();
    const nextMonth = nextMonthDate.getMonth();
    const nextMonthDay = clampDayToMonth(payday, nextYear, nextMonth);
    targetDate = new Date(nextYear, nextMonth, nextMonthDay);
  }

  return Math.max(1, differenceInCalendarDays(todayDate, targetDate));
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

export function calculateSalaryBudget(input: SalaryBudgetInput, today = new Date()): SalaryBudgetResult {
  const daysUntilPayday = calculateDaysUntilPayday(input.payday, today);
  const remainingBudget = calculateRemainingBudget(input);
  const dailyAvailableAmount = remainingBudget <= 0 ? 0 : Math.floor(remainingBudget / daysUntilPayday);
  const status = getBudgetStatus(remainingBudget, dailyAvailableAmount);

  return {
    daysUntilPayday,
    remainingBudget,
    dailyAvailableAmount,
    status,
    message: getStatusMessage(status)
  };
}

export function validateSalaryInput(input: SalaryBudgetInput): string[] {
  const errors: string[] = [];

  if (!Number.isInteger(input.payday) || input.payday < 1 || input.payday > 31) {
    errors.push("월급일은 1일부터 31일 사이로 입력해주세요.");
  }
  if (!Number.isFinite(input.monthlyBudget) || input.monthlyBudget <= 0) {
    errors.push("이번 달 사용 가능 금액은 0원보다 커야 해요.");
  }
  if (!Number.isFinite(input.spentAmount) || input.spentAmount < 0) {
    errors.push("이미 쓴 금액은 0원 이상이어야 해요.");
  }
  if (!Number.isFinite(input.fixedUpcomingAmount) || input.fixedUpcomingAmount < 0) {
    errors.push("예정 고정지출은 0원 이상이어야 해요.");
  }

  return errors;
}
