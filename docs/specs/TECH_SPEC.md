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

- "Today" is the calendar date in KST (Asia/Seoul, UTC+9, no DST), regardless of the device time zone.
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

## Input Validation

- `payday`: required, integer 1–31.
- `monthlyBudget`: required, integer greater than 0.
- `spentAmount`, `fixedUpcomingAmount`: optional (empty = 0), integer 0 or more.
- Amounts accept commas, spaces, and a trailing "원". Exponent/hex/other characters are rejected.
- Amounts above 1,000,000,000 (10억 원) are rejected.

## Persistence

- Saved after a successful calculation only.
- On load, each field is sanitized; invalid fields fall back to defaults. Blocked storage or broken JSON starts from defaults.
- If a previous calculation exists and the saved input is valid, the result is recalculated for today on reopen.
- Save failures (quota, blocked storage) show a notice and keep the on-screen result.
