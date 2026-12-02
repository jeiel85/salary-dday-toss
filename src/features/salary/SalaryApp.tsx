import { useEffect, useMemo, useRef, useState } from "react";
import { AdPlaceholder } from "../../components/AdPlaceholder";
import { calculateSalaryBudget, hasErrors, parseSalaryForm, validateSalaryInput } from "./logic";
import type { SalaryBudgetInput, SalaryBudgetState, SalaryFormValues, SalaryInputErrors } from "./model";
import { loadSalaryState, saveSalaryState } from "./storage";
import { SalaryInputForm } from "./SalaryInputForm";
import { SalaryPremiumCard } from "./SalaryPremiumCard";
import { SalaryResultCard } from "./SalaryResultCard";

type InitialData = {
  state: SalaryBudgetState;
  /** 이전에 계산한 적이 있고 저장값이 유효하면, 다시 열었을 때 오늘 기준으로 결과를 바로 보여준다. */
  restoredInput: SalaryBudgetInput | null;
};

function loadInitialData(): InitialData {
  const state = loadSalaryState();
  const canRestore = state.lastCalculatedAt !== null && !hasErrors(validateSalaryInput(state.input));
  return { state, restoredInput: canRestore ? state.input : null };
}

export function SalaryApp() {
  const [initialData] = useState(loadInitialData);
  const [state, setState] = useState<SalaryBudgetState>(initialData.state);
  const [errors, setErrors] = useState<SalaryInputErrors>({});
  const [calculatedInput, setCalculatedInput] = useState<SalaryBudgetInput | null>(initialData.restoredInput);
  const [now, setNow] = useState(() => new Date());
  const [saveFailed, setSaveFailed] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const shouldScrollToResult = useRef(false);

  // 앱을 켜 둔 채 날짜가 바뀐 뒤 다시 돌아오면 오늘 기준으로 다시 계산한다.
  useEffect(() => {
    const refreshNow = () => {
      if (document.visibilityState === "visible") setNow(new Date());
    };
    document.addEventListener("visibilitychange", refreshNow);
    window.addEventListener("focus", refreshNow);
    return () => {
      document.removeEventListener("visibilitychange", refreshNow);
      window.removeEventListener("focus", refreshNow);
    };
  }, []);

  const result = useMemo(
    () => (calculatedInput ? calculateSalaryBudget(calculatedInput, now) : null),
    [calculatedInput, now]
  );

  useEffect(() => {
    if (result && shouldScrollToResult.current) {
      shouldScrollToResult.current = false;
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  const handleSubmit = (values: SalaryFormValues): SalaryInputErrors => {
    const { input, errors: nextErrors } = parseSalaryForm(values);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setCalculatedInput(null);
      return nextErrors;
    }

    const calculatedAt = new Date();
    const nextState: SalaryBudgetState = { ...state, input, lastCalculatedAt: calculatedAt.toISOString() };
    setState(nextState);
    setSaveFailed(!saveSalaryState(nextState));
    setNow(calculatedAt);
    setCalculatedInput(input);
    shouldScrollToResult.current = true;
    return nextErrors;
  };

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Apps in Toss MVP</p>
        <h1>월급 D-Day 소비 가이드</h1>
        <p>월급일까지 하루에 얼마까지 써도 되는지 계산해요.</p>
      </header>

      <SalaryInputForm initialInput={state.input} errors={errors} onSubmit={handleSubmit} />

      {saveFailed && (
        <p className="notice" role="status">
          기기 저장 공간에 입력값을 저장하지 못했어요. 계산 결과는 그대로 볼 수 있어요.
        </p>
      )}

      <div ref={resultRef} className="result-anchor" aria-live="polite">
        {result && <SalaryResultCard result={result} />}
      </div>
      {result && !state.entitlement.removeAds && <AdPlaceholder />}

      <SalaryPremiumCard />
    </main>
  );
}
