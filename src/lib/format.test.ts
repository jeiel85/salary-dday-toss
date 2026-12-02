import { describe, expect, it } from "vitest";
import { formatKRW } from "./format";

describe("formatKRW", () => {
  it("천 단위 쉼표와 원 단위로 표시한다", () => {
    expect(formatKRW(0)).toBe("0원");
    expect(formatKRW(3_300)).toBe("3,300원");
    expect(formatKRW(1_000_000_000)).toBe("1,000,000,000원");
  });

  it("음수는 부호를 붙여 표시한다", () => {
    expect(formatKRW(-50_000)).toBe("-50,000원");
  });

  it("원 단위 미만은 버리고 -0은 0원으로 표시한다", () => {
    expect(formatKRW(1_234.9)).toBe("1,234원");
    expect(formatKRW(-0.5)).toBe("0원");
  });

  it("유한하지 않은 값은 0원", () => {
    expect(formatKRW(Number.NaN)).toBe("0원");
    expect(formatKRW(Number.POSITIVE_INFINITY)).toBe("0원");
  });
});
