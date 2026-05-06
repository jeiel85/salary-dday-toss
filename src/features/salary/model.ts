export type SalaryBudgetInput = {
  payday: number;
  monthlyBudget: number;
  spentAmount: number;
  fixedUpcomingAmount: number;
};

export type BudgetStatus = "safe" | "caution" | "danger";

export type SalaryBudgetResult = {
  daysUntilPayday: number;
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
