# Technical Spec: 월급 D-Day 소비 가이드

## LocalStorage Key

```text
salary-dday-spending-guide:v1
```

## Calculation

```text
remainingBudget = monthlyBudget - spentAmount - fixedUpcomingAmount
dailyAvailableAmount = floor(remainingBudget / daysUntilPayday)
```

## Payday Rules

- If payday is after today in the current month, use current month payday.
- If payday is today, treat daysUntilPayday as 1.
- If payday has already passed, use next month payday.
- If payday is 29, 30, or 31 and target month is shorter, clamp to last day.

## Status Rules

```text
remainingBudget <= 0: danger
dailyAvailableAmount >= 20000: safe
dailyAvailableAmount >= 10000: caution
dailyAvailableAmount < 10000: danger
```
