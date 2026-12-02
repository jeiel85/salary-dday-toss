# QA Checklist

검증 방법: `npm test`(Vitest 단위 테스트) + 로컬 개발 서버에서 Playwright로 360/375/430px 모바일 폭과 1280px 데스크톱 폭을 확인했습니다. (2026-12-03)
토스 앱 WebView 안에서의 동작은 아직 확인하지 않았습니다. 아래 "토스 앱에서만 확인 가능" 항목을 참고합니다.

- [x] Empty payday shows validation error
- [x] Payday below 1 is rejected
- [x] Payday above 31 is rejected
- [x] Empty budget shows validation error
- [x] Negative amount is rejected
- [x] Non-number amount is rejected
- [x] Payday today does not divide by zero
- [x] Payday later this month calculates correctly
- [x] Payday already passed uses next month
- [x] 31st payday works in shorter months
- [x] Remaining budget below 0 shows danger
- [x] Daily amount is rounded down
- [x] Input values persist after refresh
- [x] Broken LocalStorage data does not crash app
- [x] Works on narrow mobile screen
- [x] Ad appears only after result

## 추가 확인 항목

- [x] Payday tomorrow counts as 1 day and is not shown as payday today
- [x] February (non-leap 28 / leap 29) clamps payday 29–31 to the last day
- [x] Payday that already passed in December rolls over to January of next year
- [x] "Today" follows the KST calendar date even when the device time zone differs
- [x] Amount above 1,000,000,000 KRW is rejected; max amount fits the result card at 360px
- [x] Decimal amount (below 1 KRW) is rejected
- [x] Result is restored with today's date after reopening the app
- [x] LocalStorage blocked / quota exceeded does not crash app (notice is shown when saving fails)
- [x] Validation errors are shown under each field, the first invalid field gets focus, and `aria-invalid` is set
- [x] Inputs and buttons are at least 44px tall

## 토스 앱에서만 확인 가능

- [ ] Apps in Toss WebView에서 LocalStorage 유지(앱 재시작, 미니앱 재진입)
- [ ] 숫자 키패드(`inputMode="numeric"`) 표시와 safe area 여백
- [ ] 미니앱을 백그라운드에 둔 채 날짜가 바뀐 뒤 복귀 시 재계산(`visibilitychange`)
