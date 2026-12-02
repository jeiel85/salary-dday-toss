import { isValidPayday } from "./logic";
import { MAX_AMOUNT, defaultSalaryState, type SalaryBudgetInput, type SalaryBudgetState } from "./model";

const STORAGE_KEY = "salary-dday-spending-guide:v1";

function createDefaultState(): SalaryBudgetState {
  return {
    input: { ...defaultSalaryState.input },
    lastCalculatedAt: null,
    entitlement: { ...defaultSalaryState.entitlement }
  };
}

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeAmount(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= MAX_AMOUNT ? value : fallback;
}

function sanitizeInput(value: unknown): SalaryBudgetInput {
  const fallback = defaultSalaryState.input;
  if (!isRecord(value)) return { ...fallback };

  return {
    payday: typeof value.payday === "number" && isValidPayday(value.payday) ? value.payday : fallback.payday,
    monthlyBudget: sanitizeAmount(value.monthlyBudget, fallback.monthlyBudget),
    spentAmount: sanitizeAmount(value.spentAmount, fallback.spentAmount),
    fixedUpcomingAmount: sanitizeAmount(value.fixedUpcomingAmount, fallback.fixedUpcomingAmount)
  };
}

/**
 * 저장된 상태를 읽는다. 저장소 접근이 막혀 있거나 값이 깨져 있으면
 * 필드 단위로 기본값을 채워 앱이 멈추지 않게 한다.
 */
export function loadSalaryState(): SalaryBudgetState {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("[salary] LocalStorage를 읽지 못했어요.", error);
    return createDefaultState();
  }
  if (!raw) return createDefaultState();

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.warn("[salary] 저장된 데이터가 손상되어 기본값으로 시작해요.");
    return createDefaultState();
  }
  if (!isRecord(parsed)) return createDefaultState();

  const entitlement: UnknownRecord = isRecord(parsed.entitlement) ? parsed.entitlement : {};
  return {
    input: sanitizeInput(parsed.input),
    lastCalculatedAt: typeof parsed.lastCalculatedAt === "string" ? parsed.lastCalculatedAt : null,
    entitlement: {
      removeAds: entitlement.removeAds === true,
      premium: entitlement.premium === true
    }
  };
}

/** 저장에 실패하면(용량 초과, 저장소 차단 등) false를 반환한다. */
export function saveSalaryState(state: SalaryBudgetState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn("[salary] LocalStorage에 저장하지 못했어요.", error);
    return false;
  }
}
