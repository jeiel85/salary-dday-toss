import { describe, expect, it } from "vitest";
import {
  calculateDaysUntilPayday,
  calculateSalaryBudget,
  getBudgetStatus,
  getNextPayday,
  parseNumberInput,
  parseSalaryForm,
  validateSalaryInput
} from "./logic";
import { MAX_AMOUNT, type SalaryBudgetInput, type SalaryFormValues } from "./model";

/** KST 기준 시각을 만든다. 예: kst("2026-12-03T09:00") */
const kst = (localDateTime: string) => new Date(`${localDateTime}:00+09:00`);

const input = (overrides: Partial<SalaryBudgetInput> = {}): SalaryBudgetInput => ({
  payday: 25,
  monthlyBudget: 600_000,
  spentAmount: 0,
  fixedUpcomingAmount: 0,
  ...overrides
});

const form = (overrides: Partial<SalaryFormValues> = {}): SalaryFormValues => ({
  payday: "25",
  monthlyBudget: "600000",
  spentAmount: "",
  fixedUpcomingAmount: "",
  ...overrides
});

describe("getNextPayday / calculateDaysUntilPayday", () => {
  it("이번 달 월급일이 아직 안 지났으면 이번 달 월급일까지 센다", () => {
    const now = kst("2026-12-03T09:00");
    expect(getNextPayday(25, now)).toEqual({ year: 2026, monthIndex: 11, day: 25 });
    expect(calculateDaysUntilPayday(25, now)).toBe(22);
  });

  it("월급일이 오늘이면 0으로 나누지 않도록 1일로 본다", () => {
    const result = calculateSalaryBudget(input({ payday: 3, monthlyBudget: 50_000 }), kst("2026-12-03T09:00"));
    expect(result.daysUntilPayday).toBe(1);
    expect(result.isPaydayToday).toBe(true);
    expect(result.dailyAvailableAmount).toBe(50_000);
  });

  it("월급일이 내일이면 1일이고 오늘이 월급날은 아니다", () => {
    const result = calculateSalaryBudget(input({ payday: 4 }), kst("2026-12-03T09:00"));
    expect(result.daysUntilPayday).toBe(1);
    expect(result.isPaydayToday).toBe(false);
  });

  it("월급일이 지났으면 다음 달 월급일을 쓰고 연도를 넘긴다", () => {
    const now = kst("2026-12-03T09:00");
    expect(getNextPayday(1, now)).toEqual({ year: 2027, monthIndex: 0, day: 1 });
    expect(calculateDaysUntilPayday(1, now)).toBe(29);
  });

  it("31일 월급일은 30일까지 있는 달에서 말일로 보정한다", () => {
    const now = kst("2026-04-10T12:00");
    expect(getNextPayday(31, now)).toEqual({ year: 2026, monthIndex: 3, day: 30 });
    expect(calculateDaysUntilPayday(31, now)).toBe(20);
  });

  it("평년 2월에는 29~31일 월급일을 2월 28일로 보정한다", () => {
    const now = kst("2027-02-10T12:00");
    for (const payday of [29, 30, 31]) {
      expect(getNextPayday(payday, now)).toEqual({ year: 2027, monthIndex: 1, day: 28 });
      expect(calculateDaysUntilPayday(payday, now)).toBe(18);
    }
  });

  it("윤년 2월에는 29일까지 있다", () => {
    const now = kst("2028-02-10T12:00");
    expect(getNextPayday(29, now)).toEqual({ year: 2028, monthIndex: 1, day: 29 });
    expect(getNextPayday(31, now)).toEqual({ year: 2028, monthIndex: 1, day: 29 });
    expect(calculateDaysUntilPayday(30, now)).toBe(19);
  });

  it("평년 2월 28일에 31일 월급일이면 오늘이 월급날이다", () => {
    const result = calculateSalaryBudget(input({ payday: 31 }), kst("2027-02-28T10:00"));
    expect(result.isPaydayToday).toBe(true);
    expect(result.daysUntilPayday).toBe(1);
  });

  it("1월 31일에 30일 월급일이 지났으면 2월 말일(평년 28일, 윤년 29일)로 넘어간다", () => {
    expect(getNextPayday(30, kst("2027-01-31T10:00"))).toEqual({ year: 2027, monthIndex: 1, day: 28 });
    expect(calculateDaysUntilPayday(30, kst("2027-01-31T10:00"))).toBe(28);
    expect(getNextPayday(30, kst("2028-01-31T10:00"))).toEqual({ year: 2028, monthIndex: 1, day: 29 });
  });

  it("월말 다음 날(3월 1일)에 31일 월급일이면 3월 31일까지 센다", () => {
    expect(calculateDaysUntilPayday(31, kst("2027-03-01T10:00"))).toBe(30);
  });

  it("기기 시간과 상관없이 KST 날짜 경계로 계산한다", () => {
    // 2026-12-03 23:59:59 KST (UTC 14:59:59): 4일 월급일은 내일
    const beforeMidnight = calculateSalaryBudget(input({ payday: 4 }), new Date("2026-12-03T14:59:59Z"));
    expect(beforeMidnight.isPaydayToday).toBe(false);
    expect(beforeMidnight.daysUntilPayday).toBe(1);

    // 2026-12-04 00:00 KST (UTC 15:00): 4일 월급일은 오늘
    const afterMidnight = calculateSalaryBudget(input({ payday: 4 }), new Date("2026-12-03T15:00:00Z"));
    expect(afterMidnight.isPaydayToday).toBe(true);
  });

  it("잘못된 월급일은 예외를 던진다", () => {
    for (const payday of [0, 32, 12.5, Number.NaN]) {
      expect(() => calculateDaysUntilPayday(payday, kst("2026-12-03T09:00"))).toThrow();
    }
  });
});

describe("calculateSalaryBudget", () => {
  const now = kst("2026-12-03T09:00"); // 25일 월급일까지 22일

  it("남은 금액을 남은 일수로 나누고 원 단위 미만은 버린다", () => {
    const result = calculateSalaryBudget(input({ monthlyBudget: 600_000, spentAmount: 230_000, fixedUpcomingAmount: 80_000 }), now);
    expect(result.remainingBudget).toBe(290_000);
    expect(result.dailyAvailableAmount).toBe(Math.floor(290_000 / 22));
    expect(result.dailyAvailableAmount).toBe(13_181);
    expect(result.status).toBe("caution");
  });

  it("남은 금액이 음수면 하루 금액은 0원이고 위험 상태와 초과 금액을 알린다", () => {
    const result = calculateSalaryBudget(input({ monthlyBudget: 100_000, spentAmount: 150_000 }), now);
    expect(result.remainingBudget).toBe(-50_000);
    expect(result.dailyAvailableAmount).toBe(0);
    expect(result.status).toBe("danger");
    expect(result.message).toContain("50,000원 더 썼어요");
  });

  it("예정 고정지출 때문에 모자라면 초과 지출이 아니라 부족액으로 안내한다", () => {
    const result = calculateSalaryBudget(input({ monthlyBudget: 100_000, spentAmount: 0, fixedUpcomingAmount: 150_000 }), now);
    expect(result.remainingBudget).toBe(-50_000);
    expect(result.status).toBe("danger");
    expect(result.message).toContain("예정 고정지출까지 포함하면 50,000원이 부족해요");
    expect(result.message).not.toContain("더 썼어요");
  });

  it("이미 쓴 금액이 예산을 넘으면 실제 초과 금액만 안내한다", () => {
    const result = calculateSalaryBudget(input({ monthlyBudget: 100_000, spentAmount: 120_000, fixedUpcomingAmount: 30_000 }), now);
    expect(result.remainingBudget).toBe(-50_000);
    expect(result.message).toContain("예산보다 20,000원 더 썼어요");
  });

  it("남은 금액이 정확히 0원이면 위험 상태다", () => {
    const result = calculateSalaryBudget(input({ monthlyBudget: 100_000, spentAmount: 100_000 }), now);
    expect(result.dailyAvailableAmount).toBe(0);
    expect(result.status).toBe("danger");
    expect(result.message).toContain("남은 사용 가능 금액이 없어요");
  });

  it("상한 금액에서도 정수로 계산된다", () => {
    const result = calculateSalaryBudget(input({ monthlyBudget: MAX_AMOUNT }), now);
    expect(result.dailyAvailableAmount).toBe(Math.floor(MAX_AMOUNT / 22));
    expect(Number.isSafeInteger(result.dailyAvailableAmount)).toBe(true);
    expect(result.status).toBe("safe");
  });
});

describe("getBudgetStatus", () => {
  it("하루 금액 기준 경계값을 따른다", () => {
    expect(getBudgetStatus(100_000, 20_000)).toBe("safe");
    expect(getBudgetStatus(100_000, 19_999)).toBe("caution");
    expect(getBudgetStatus(100_000, 10_000)).toBe("caution");
    expect(getBudgetStatus(100_000, 9_999)).toBe("danger");
    expect(getBudgetStatus(0, 50_000)).toBe("danger");
  });
});

describe("parseNumberInput", () => {
  it("빈 값은 null", () => {
    expect(parseNumberInput("")).toBeNull();
    expect(parseNumberInput("   ")).toBeNull();
  });

  it("쉼표, 공백, 끝의 원/일 단위는 허용한다", () => {
    expect(parseNumberInput("600,000")).toBe(600_000);
    expect(parseNumberInput(" 600 000 ")).toBe(600_000);
    expect(parseNumberInput("600,000원")).toBe(600_000);
    expect(parseNumberInput("25일")).toBe(25);
  });

  it("숫자가 아닌 표기는 NaN", () => {
    for (const raw of ["abc", "1e5", "0x10", "Infinity", "12a", "--1", "1.2.3", "원"]) {
      expect(parseNumberInput(raw)).toBeNaN();
    }
  });

  it("음수와 소수는 숫자로 읽고 검증에서 거른다", () => {
    expect(parseNumberInput("-100")).toBe(-100);
    expect(parseNumberInput("12.5")).toBe(12.5);
  });
});

describe("parseSalaryForm / validateSalaryInput", () => {
  it("올바른 입력은 오류가 없고 비운 선택 항목은 0원으로 본다", () => {
    const { input: parsed, errors } = parseSalaryForm(form({ monthlyBudget: "600,000" }));
    expect(errors).toEqual({});
    expect(parsed).toEqual({ payday: 25, monthlyBudget: 600_000, spentAmount: 0, fixedUpcomingAmount: 0 });
  });

  it("월급일이 비면 입력을 요청한다", () => {
    expect(parseSalaryForm(form({ payday: "" })).errors.payday).toBe("월급일을 입력해주세요.");
  });

  it("월급일은 1~31 정수만 허용한다", () => {
    for (const payday of ["0", "-1", "32", "12.5", "abc"]) {
      expect(parseSalaryForm(form({ payday })).errors.payday).toBe("월급일은 1일부터 31일 사이로 입력해주세요.");
    }
    expect(parseSalaryForm(form({ payday: "1" })).errors.payday).toBeUndefined();
    expect(parseSalaryForm(form({ payday: "31" })).errors.payday).toBeUndefined();
  });

  it("이번 달 사용 가능 금액이 비면 입력을 요청한다", () => {
    expect(parseSalaryForm(form({ monthlyBudget: "" })).errors.monthlyBudget).toBe("이번 달 사용 가능 금액을 입력해주세요.");
  });

  it("이번 달 사용 가능 금액은 0원보다 커야 한다", () => {
    expect(parseSalaryForm(form({ monthlyBudget: "0" })).errors.monthlyBudget).toBe("이번 달 사용 가능 금액은 0원보다 커야 해요.");
  });

  it("음수 금액은 거부한다", () => {
    const { errors } = parseSalaryForm(form({ monthlyBudget: "-1", spentAmount: "-100", fixedUpcomingAmount: "-1" }));
    expect(errors.monthlyBudget).toBe("이번 달 사용 가능 금액은 0원보다 커야 해요.");
    expect(errors.spentAmount).toBe("이미 쓴 금액은 0원 이상이어야 해요.");
    expect(errors.fixedUpcomingAmount).toBe("예정 고정지출은 0원 이상이어야 해요.");
  });

  it("숫자가 아닌 금액은 거부한다", () => {
    const { errors } = parseSalaryForm(form({ monthlyBudget: "육십만", spentAmount: "1e5", fixedUpcomingAmount: "abc" }));
    expect(errors.monthlyBudget).toBe("이번 달 사용 가능 금액은 숫자로만 입력해주세요.");
    expect(errors.spentAmount).toBe("이미 쓴 금액은 숫자로만 입력해주세요.");
    expect(errors.fixedUpcomingAmount).toBe("예정 고정지출은 숫자로만 입력해주세요.");
  });

  it("원 단위 미만 금액은 거부한다", () => {
    expect(parseSalaryForm(form({ spentAmount: "100.5" })).errors.spentAmount).toBe("이미 쓴 금액은 원 단위로 입력해주세요.");
  });

  it("10억 원을 넘는 금액은 거부한다", () => {
    expect(parseSalaryForm(form({ monthlyBudget: String(MAX_AMOUNT) })).errors.monthlyBudget).toBeUndefined();
    expect(parseSalaryForm(form({ monthlyBudget: String(MAX_AMOUNT + 1) })).errors.monthlyBudget).toBe(
      "이번 달 사용 가능 금액은 10억 원 이하로 입력해주세요."
    );
    expect(parseSalaryForm(form({ spentAmount: "99999999999999999999" })).errors.spentAmount).toBe(
      "이미 쓴 금액은 10억 원 이하로 입력해주세요."
    );
  });

  it("숫자 입력 검증도 같은 규칙을 쓴다", () => {
    expect(validateSalaryInput(input())).toEqual({});
    expect(Object.keys(validateSalaryInput(input({ payday: Number.NaN, monthlyBudget: Number.NaN })))).toEqual([
      "payday",
      "monthlyBudget"
    ]);
  });
});
