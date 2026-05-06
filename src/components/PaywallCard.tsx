import { Card } from "./Card";

type PaywallCardProps = {
  title: string;
  priceLabel: string;
  benefits: string[];
};

export function PaywallCard({ title, priceLabel, benefits }: PaywallCardProps) {
  return (
    <Card className="paywall-card">
      <div className="paywall-header">
        <div>
          <p className="eyebrow">Premium</p>
          <h2>{title}</h2>
        </div>
        <strong>{priceLabel}</strong>
      </div>
      <ul>
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <button className="button button-secondary" type="button" disabled>
        결제 연동 준비 중
      </button>
    </Card>
  );
}
