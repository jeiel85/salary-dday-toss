import { useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import type { SalaryBudgetInput } from "./model";

type Props = {
  initialInput: SalaryBudgetInput;
  errors: string[];
  onSubmit: (input: SalaryBudgetInput) => void;
};

function parseAmount(value: string): number {
  const normalized = value.replaceAll(",", "").trim();
  return normalized === "" ? 0 : Number(normalized);
}

export function SalaryInputForm({ initialInput, errors, onSubmit }: Props) {
  const [form, setForm] = useState({
    payday: String(initialInput.payday),
    monthlyBudget: initialInput.monthlyBudget ? String(initialInput.monthlyBudget) : "",
    spentAmount: initialInput.spentAmount ? String(initialInput.spentAmount) : "",
    fixedUpcomingAmount: initialInput.fixedUpcomingAmount ? String(initialInput.fixedUpcomingAmount) : ""
  });

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Card>
      <form
        className="input-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit({
            payday: parseAmount(form.payday),
            monthlyBudget: parseAmount(form.monthlyBudget),
            spentAmount: parseAmount(form.spentAmount),
            fixedUpcomingAmount: parseAmount(form.fixedUpcomingAmount)
          });
        }}
      >
        <label>
          <span>월급일</span>
          <input inputMode="numeric" value={form.payday} onChange={(e) => update("payday", e.target.value)} placeholder="예: 25" />
        </label>
        <label>
          <span>이번 달 사용 가능 금액</span>
          <input inputMode="numeric" value={form.monthlyBudget} onChange={(e) => update("monthlyBudget", e.target.value)} placeholder="예: 600000" />
        </label>
        <label>
          <span>이미 쓴 금액</span>
          <input inputMode="numeric" value={form.spentAmount} onChange={(e) => update("spentAmount", e.target.value)} placeholder="예: 230000" />
        </label>
        <label>
          <span>예정 고정지출</span>
          <input inputMode="numeric" value={form.fixedUpcomingAmount} onChange={(e) => update("fixedUpcomingAmount", e.target.value)} placeholder="예: 80000" />
        </label>

        {errors.length > 0 && (
          <div className="error-box" role="alert">
            {errors.map((error) => <p key={error}>{error}</p>)}
          </div>
        )}

        <Button type="submit">계산하기</Button>
      </form>
    </Card>
  );
}
