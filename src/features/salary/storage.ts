import { defaultSalaryState, type SalaryBudgetState } from "./model";

const STORAGE_KEY = "salary-dday-spending-guide:v1";

export function loadSalaryState(): SalaryBudgetState {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultSalaryState;

  try {
    const parsed = JSON.parse(raw) as Partial<SalaryBudgetState>;
    return {
      ...defaultSalaryState,
      ...parsed,
      input: {
        ...defaultSalaryState.input,
        ...parsed.input
      },
      entitlement: {
        ...defaultSalaryState.entitlement,
        ...parsed.entitlement
      }
    };
  } catch {
    return defaultSalaryState;
  }
}

export function saveSalaryState(state: SalaryBudgetState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
