import { Card } from "../../components/Card";
import { formatKRW } from "../../lib/format";
import type { SalaryBudgetResult } from "./model";

const statusLabel = {
  safe: "안전",
  caution: "주의",
  danger: "위험"
} as const;

type Props = {
  result: SalaryBudgetResult;
};

export function SalaryResultCard({ result }: Props) {
  return (
    <Card className={`result-card result-${result.status}`}>
      <div className="result-top">
        <p className="eyebrow">오늘 사용 가능 금액</p>
        <span className={`status-badge status-${result.status}`}>{statusLabel[result.status]}</span>
      </div>

      <strong className="daily-amount">{formatKRW(result.dailyAvailableAmount)}</strong>
      <p className="result-message">{result.message}</p>

      <dl className="result-grid">
        <div>
          <dt>월급일까지</dt>
          <dd>{result.daysUntilPayday}일</dd>
        </div>
        <div>
          <dt>남은 사용 가능 금액</dt>
          <dd>{formatKRW(result.remainingBudget)}</dd>
        </div>
      </dl>
    </Card>
  );
}
