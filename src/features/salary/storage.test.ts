import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defaultSalaryState, type SalaryBudgetState } from "./model";
import { loadSalaryState, saveSalaryState } from "./storage";

const STORAGE_KEY = "salary-dday-spending-guide:v1";

class MemoryStorage {
  private items = new Map<string, string>();
  getItem(key: string) {
    return this.items.has(key) ? (this.items.get(key) as string) : null;
  }
  setItem(key: string, value: string) {
    this.items.set(key, String(value));
  }
  removeItem(key: string) {
    this.items.delete(key);
  }
}

let storage: MemoryStorage;

beforeEach(() => {
  storage = new MemoryStorage();
  vi.stubGlobal("window", { localStorage: storage });
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const savedState: SalaryBudgetState = {
  input: { payday: 10, monthlyBudget: 500_000, spentAmount: 120_000, fixedUpcomingAmount: 30_000 },
  lastCalculatedAt: "2026-12-03T00:00:00.000Z",
  entitlement: { removeAds: false, premium: false }
};

describe("loadSalaryState", () => {
  it("저장값이 없으면 기본값", () => {
    expect(loadSalaryState()).toEqual(defaultSalaryState);
  });

  it("저장한 값을 그대로 다시 읽는다", () => {
    expect(saveSalaryState(savedState)).toBe(true);
    expect(loadSalaryState()).toEqual(savedState);
  });

  it("기본값 객체를 공유하지 않는다", () => {
    const loaded = loadSalaryState();
    loaded.input.payday = 1;
    expect(defaultSalaryState.input.payday).toBe(25);
  });

  it("JSON이 깨져 있으면 기본값", () => {
    storage.setItem(STORAGE_KEY, "{not json");
    expect(loadSalaryState()).toEqual(defaultSalaryState);
  });

  it("객체가 아닌 JSON(null, 배열, 문자열, 숫자)이면 기본값", () => {
    for (const raw of ["null", "[]", '"text"', "42"]) {
      storage.setItem(STORAGE_KEY, raw);
      expect(loadSalaryState()).toEqual(defaultSalaryState);
    }
  });

  it("필드 타입이 잘못되면 그 필드만 기본값으로 채운다", () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        input: { payday: null, monthlyBudget: "500000", spentAmount: -1, fixedUpcomingAmount: 30_000 },
        lastCalculatedAt: 123,
        entitlement: { removeAds: "yes", premium: 1 }
      })
    );
    expect(loadSalaryState()).toEqual({
      input: { payday: 25, monthlyBudget: 0, spentAmount: 0, fixedUpcomingAmount: 30_000 },
      lastCalculatedAt: null,
      entitlement: { removeAds: false, premium: false }
    });
  });

  it("범위를 벗어난 월급일과 금액은 기본값으로 바꾼다", () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({ input: { payday: 40, monthlyBudget: 1e20, spentAmount: 1.5, fixedUpcomingAmount: 0 } })
    );
    expect(loadSalaryState().input).toEqual(defaultSalaryState.input);
  });

  it("저장소 접근이 막혀 있어도 기본값으로 시작한다", () => {
    vi.stubGlobal("window", {
      get localStorage(): Storage {
        throw new DOMException("denied", "SecurityError");
      }
    });
    expect(loadSalaryState()).toEqual(defaultSalaryState);
  });
});

describe("saveSalaryState", () => {
  it("용량 초과 등으로 저장에 실패하면 false를 반환하고 예외를 던지지 않는다", () => {
    vi.spyOn(storage, "setItem").mockImplementation(() => {
      throw new DOMException("full", "QuotaExceededError");
    });
    expect(saveSalaryState(savedState)).toBe(false);
  });
});
