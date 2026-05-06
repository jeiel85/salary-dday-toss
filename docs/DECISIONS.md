# DECISIONS.md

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
