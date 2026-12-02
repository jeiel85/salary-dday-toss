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
  const { nextPayday } = result;
  const paydayLabel = `${nextPayday.monthIndex + 1}월 ${nextPayday.day}일`;

  return (
    <Card className={`result-card result-${result.status}`}>
      <div className="result-top">
        <h2 className="eyebrow">오늘 사용 가능 금액</h2>
        <span className={`status-badge status-${result.status}`}>{statusLabel[result.status]}</span>
      </div>

      <strong className="daily-amount">{formatKRW(result.dailyAvailableAmount)}</strong>
      <p className="result-message">{result.message}</p>

      <dl className="result-grid">
        <div>
          <dt>월급일까지</dt>
          <dd>{result.isPaydayToday ? "오늘이 월급날" : `${result.daysUntilPayday}일`}</dd>
          <dd className="result-sub">{paydayLabel}</dd>
        </div>
        <div>
          <dt>남은 사용 가능 금액</dt>
          <dd className={result.remainingBudget < 0 ? "amount-negative" : undefined}>
            {formatKRW(result.remainingBudget)}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
