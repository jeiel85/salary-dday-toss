# QA Checklist

- [ ] Empty payday shows validation error
- [ ] Payday below 1 is rejected
- [ ] Payday above 31 is rejected
- [ ] Empty budget shows validation error
- [ ] Negative amount is rejected
- [ ] Non-number amount is rejected
- [ ] Payday today does not divide by zero
- [ ] Payday later this month calculates correctly
- [ ] Payday already passed uses next month
- [ ] 31st payday works in shorter months
- [ ] Remaining budget below 0 shows danger
- [ ] Daily amount is rounded down
- [ ] Input values persist after refresh
- [ ] Broken LocalStorage data does not crash app
- [ ] Works on narrow mobile screen
- [ ] Ad appears only after result
