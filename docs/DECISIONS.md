# DECISIONS.md

## 2026-12-03 - 날짜 기준 KST 고정, 금액 상한, 단위 테스트 도입

### 결정
- "오늘"과 월급일은 기기 시간대가 아니라 KST(Asia/Seoul) 달력 날짜로 계산한다. KST는 일광절약시간이 없어 UTC+9 고정 오프셋을 쓴다.
- 금액 입력 상한을 10억 원으로 둔다.
- 계산/날짜/검증/저장 로직 단위 테스트에 Vitest를 devDependency로 추가하고 CI에서 실행한다.
- 다시 열었을 때 이전 입력값이 유효하면 오늘 기준으로 결과를 바로 다시 계산해 보여준다.

### 이유
- 월급은 한국 날짜 기준으로 들어오므로, 해외 체류 등으로 기기 시간대가 달라도 D-Day가 바뀌지 않아야 한다.
- 상한이 없으면 정밀도를 잃는 큰 수(1e20 등)가 계산·표시에 들어간다. 생활비 용도에 10억 원이면 충분하다.
- Vitest는 Vite 설정을 그대로 쓰고 추가 설정 없이 TypeScript를 실행한다.
- 이 앱은 매일 확인하는 용도라 재진입 시 결과가 바로 보여야 한다.

### 대안
- `Intl.DateTimeFormat(timeZone)` 기반 계산: 결과는 같지만 고정 오프셋이 더 단순하고 WebView Intl 지원 차이에 영향을 받지 않는다.
- Jest: 별도 트랜스파일 설정이 필요하다.

### 검증
- `npm test` (TZ=Asia/Seoul, America/Los_Angeles, Pacific/Kiritimati에서 모두 통과)
- Playwright로 기기 시간대를 New York/London으로 두고 KST 날짜 경계 확인

## 2026-05-06 - 초기 기술 스택

### 결정
초기 MVP는 React + TypeScript + Vite + LocalStorage로 구현한다.

### 이유
- Apps in Toss 미니앱의 WebView 기반 개발 흐름과 맞추기 쉽다.
- 계산형 MVP이므로 서버 없이 로컬 상태만으로 검증 가능하다.
- 도메인 로직을 UI와 분리하기 쉽다.

### 대안
- React Native 기반 구현
- 서버 기반 사용자 데이터 저장
- 실제 Apps in Toss SDK 우선 통합

### 보류한 항목
- 실제 광고 SDK
- 실제 인앱 결제
- 토스 로그인
- 토스페이
- 계좌/카드 연동

### 검증 계획
- `npm run typecheck`
- `npm run build`
- 모바일 폭에서 핵심 입력/계산 플로우 수동 확인
