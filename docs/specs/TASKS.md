# Tasks

- [x] Confirm React + TypeScript setup
- [x] Implement salary domain model
- [x] Implement calculation logic
- [x] Implement LocalStorage persistence
- [x] Implement input form
- [x] Implement result card
- [x] Implement ad placeholder
- [x] Implement premium placeholder
- [x] Run typecheck
- [x] Run build

## MVP QA 마무리 (2026-12-03)

- [x] Calculate "today" and payday in KST regardless of device time zone
- [x] Strict amount parsing (comma, "원" allowed; exponent/hex/decimal/over 1B rejected)
- [x] Field-level validation messages with focus and `aria-invalid`
- [x] Show overspent amount as a negative remaining budget
- [x] Format amounts as "1,234원"
- [x] Sanitize stored data field by field; handle blocked storage and quota errors
- [x] Restore last result on reopen and recalculate when the app becomes visible again
- [x] Add Vitest unit tests for date/calculation/validation/storage/format and run them in CI
- [x] Verify QA checklist on mobile widths with Playwright

## 후속 작업

- [ ] Verify inside the Apps in Toss WebView (see QA_CHECKLIST "토스 앱에서만 확인 가능")
- [ ] Replace the "Apps in Toss MVP" eyebrow and ad/premium placeholders when real integrations are approved
