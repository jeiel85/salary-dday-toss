import { useRef, useState } from "react";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { getFirstErrorField } from "./logic";
import type { SalaryBudgetInput, SalaryFormValues, SalaryInputErrors, SalaryInputField } from "./model";

type Props = {
  initialInput: SalaryBudgetInput;
  errors: SalaryInputErrors;
  /** 검증 결과를 돌려받아 첫 번째 오류 필드에 포커스를 준다. */
  onSubmit: (values: SalaryFormValues) => SalaryInputErrors;
};

type FieldConfig = {
  field: SalaryInputField;
  label: string;
  placeholder: string;
  hint?: string;
};

const fields: FieldConfig[] = [
  { field: "payday", label: "월급일", placeholder: "예: 25", hint: "1~31일. 짧은 달에는 말일로 계산해요." },
  { field: "monthlyBudget", label: "이번 달 사용 가능 금액", placeholder: "예: 600,000" },
  { field: "spentAmount", label: "이미 쓴 금액", placeholder: "예: 230,000", hint: "없으면 비워두세요." },
  { field: "fixedUpcomingAmount", label: "예정 고정지출", placeholder: "예: 80,000", hint: "없으면 비워두세요." }
];

function toFieldValue(field: SalaryInputField, value: number): string {
  if (field === "payday") return String(value);
  return value > 0 ? value.toLocaleString("ko-KR") : "";
}

export function SalaryInputForm({ initialInput, errors, onSubmit }: Props) {
  const [form, setForm] = useState<SalaryFormValues>(() => ({
    payday: toFieldValue("payday", initialInput.payday),
    monthlyBudget: toFieldValue("monthlyBudget", initialInput.monthlyBudget),
    spentAmount: toFieldValue("spentAmount", initialInput.spentAmount),
    fixedUpcomingAmount: toFieldValue("fixedUpcomingAmount", initialInput.fixedUpcomingAmount)
  }));
  const inputRefs = useRef<Partial<Record<SalaryInputField, HTMLInputElement | null>>>({});

  const update = (key: SalaryInputField, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Card>
      <form
        className="input-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const nextErrors = onSubmit(form);
          const firstErrorField = getFirstErrorField(nextErrors);
          if (firstErrorField) inputRefs.current[firstErrorField]?.focus();
        }}
      >
        {fields.map(({ field, label, placeholder, hint }) => {
          const inputId = `salary-${field}`;
          const error = errors[field];
          const describedBy = [error ? `${inputId}-error` : null, hint ? `${inputId}-hint` : null]
            .filter(Boolean)
            .join(" ");

          return (
            <div className="field" key={field}>
              <label className="field-label" htmlFor={inputId}>
                {label}
              </label>
              <input
                id={inputId}
                name={field}
                ref={(element) => {
                  inputRefs.current[field] = element;
                }}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                enterKeyHint={field === "fixedUpcomingAmount" ? "done" : "next"}
                value={form[field]}
                onChange={(event) => update(field, event.target.value)}
                placeholder={placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy || undefined}
              />
              {hint && (
                <p className="field-hint" id={`${inputId}-hint`}>
                  {hint}
                </p>
              )}
              {error && (
                <p className="field-error" id={`${inputId}-error`} role="alert">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <Button type="submit">계산하기</Button>
      </form>
    </Card>
  );
}
