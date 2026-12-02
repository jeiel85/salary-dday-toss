export type SalaryBudgetInput = {
  payday: number;
  monthlyBudget: number;
  spentAmount: number;
  fixedUpcomingAmount: number;
};

export type SalaryInputField = keyof SalaryBudgetInput;

/** 입력 폼의 원본 문자열 값 */
export type SalaryFormValues = Record<SalaryInputField, string>;

/** 필드별 검증 메시지. 오류가 없는 필드는 키가 없다. */
export type SalaryInputErrors = Partial<Record<SalaryInputField, string>>;

/** 입력 폼에 표시되는 필드 순서. 첫 번째 오류 필드에 포커스를 줄 때도 이 순서를 쓴다. */
export const salaryInputFields: SalaryInputField[] = ["payday", "monthlyBudget", "spentAmount", "fixedUpcomingAmount"];

/** 금액 입력 상한(10억 원). 숫자 정밀도와 표시 영역을 지키기 위한 값이다. */
export const MAX_AMOUNT = 1_000_000_000;

export type BudgetStatus = "safe" | "caution" | "danger";

export type SalaryBudgetResult = {
  daysUntilPayday: number;
  isPaydayToday: boolean;
  /** 다음 월급일(KST). 짧은 달에는 말일로 보정된 날짜다. monthIndex는 0부터 시작한다. */
  nextPayday: { year: number; monthIndex: number; day: number };
  remainingBudget: number;
  dailyAvailableAmount: number;
  status: BudgetStatus;
  message: string;
};

export type Entitlement = {
  removeAds: boolean;
  premium: boolean;
};

export type SalaryBudgetState = {
  input: SalaryBudgetInput;
  lastCalculatedAt: string | null;
  entitlement: Entitlement;
};

export const defaultSalaryState: SalaryBudgetState = {
  input: {
    payday: 25,
    monthlyBudget: 0,
    spentAmount: 0,
    fixedUpcomingAmount: 0
  },
  lastCalculatedAt: null,
  entitlement: {
    removeAds: false,
    premium: false
  }
};
