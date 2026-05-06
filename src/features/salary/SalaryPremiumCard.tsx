import { PaywallCard } from "../../components/PaywallCard";

export function SalaryPremiumCard() {
  return (
    <PaywallCard
      title="프리미엄 계산팩"
      priceLabel="3,300원"
      benefits={[
        "여러 예산 시나리오 저장",
        "고정지출 템플릿",
        "광고 제거",
        "월간 소비 리포트"
      ]}
    />
  );
}
