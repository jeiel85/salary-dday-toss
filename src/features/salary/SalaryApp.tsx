import { useEffect, useState } from "react";
import { AdPlaceholder } from "../../components/AdPlaceholder";
import { calculateSalaryBudget, validateSalaryInput } from "./logic";
import type { SalaryBudgetInput, SalaryBudgetResult, SalaryBudgetState } from "./model";
import { loadSalaryState, saveSalaryState } from "./storage";
import { SalaryInputForm } from "./SalaryInputForm";
import { SalaryPremiumCard } from "./SalaryPremiumCard";
import { SalaryResultCard } from "./SalaryResultCard";

export function SalaryApp() {
  const [state, setState] = useState<SalaryBudgetState>(() => loadSalaryState());
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState<SalaryBudgetResult | null>(null);

  useEffect(() => {
    saveSalaryState(state);
  }, [state]);

  const handleSubmit = (input: SalaryBudgetInput) => {
    const nextErrors = validateSalaryInput(input);
    setErrors(nextErrors);

    if (nextErrors.length > 0) {
      setResult(null);
      setState((prev) => ({ ...prev, input }));
      return;
    }

    const nextResult = calculateSalaryBudget(input);
    setResult(nextResult);
    setState((prev) => ({
      ...prev,
      input,
      lastCalculatedAt: new Date().toISOString()
    }));
  };

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Apps in Toss MVP</p>
        <h1>월급 D-Day 소비 가이드</h1>
        <p>월급일까지 하루에 얼마까지 써도 되는지 계산해요.</p>
      </header>

      <SalaryInputForm initialInput={state.input} errors={errors} onSubmit={handleSubmit} />

      {result && <SalaryResultCard result={result} />}
      {result && !state.entitlement.removeAds && <AdPlaceholder />}

      <SalaryPremiumCard />
    </main>
  );
}
