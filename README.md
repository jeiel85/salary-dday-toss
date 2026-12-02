# salary-dday-toss

월급일까지 남은 날짜를 기준으로 **오늘 써도 되는 생활비**를 계산해주는 Apps in Toss 미니앱 MVP입니다.

## 프로젝트 개요

| 항목 | 값 |
|---|---|
| 앱 이름 | 월급 D-Day 소비 가이드 |
| 저장소 이름 | `salary-dday-toss` |
| 대상 플랫폼 | Apps in Toss 미니앱 |
| 기술 스택 | React + TypeScript + Vite |
| 저장 방식 | LocalStorage |
| 서버 | 없음 |
| 로그인 | 없음 |
| 외부 API | 없음 |
| 수익화 | 광고 / 프리미엄 placeholder |

## MVP 기능

- 월급일 입력
- 이번 달 사용 가능 금액 입력
- 이미 쓴 금액 입력
- 예정 고정지출 입력
- 월급일까지 남은 일수 계산
- 남은 사용 가능 금액 계산
- 하루 사용 가능 금액 계산
- 안전 / 주의 / 위험 상태 표시
- LocalStorage 저장
- 결과 화면 하단 광고 placeholder
- 프리미엄 기능 placeholder

## 제외 범위

초기 MVP에서는 아래 기능을 구현하지 않습니다.

- 계좌 연동
- 카드 내역 자동 분석
- 로그인
- 서버 저장
- 푸시 알림
- 외부 API
- 실제 광고 SDK
- 실제 인앱 결제
- 실제 토스페이 결제
- 분석 SDK

## 시작하기

```bash
npm install
npm run dev
```

## 검증

```bash
npm run typecheck
npm test
npm run build
```

## 프로젝트 구조

```text
src/
  app/
  components/
  features/
    salary/
      model.ts
      logic.ts
      storage.ts
      SalaryApp.tsx
      SalaryInputForm.tsx
      SalaryResultCard.tsx
      SalaryPremiumCard.tsx
  lib/
  styles/
docs/
  specs/
  DECISIONS.md
.github/
  workflows/
```

## 에이전트 작업 규칙

AI 코딩 에이전트는 작업 전 반드시 `AGENTS.md`를 먼저 읽습니다.

권장 읽기 순서:

1. `AGENTS.md`
2. `docs/specs/PRODUCT_SPEC.md`
3. `docs/specs/TECH_SPEC.md`
4. `docs/specs/TASKS.md`
5. `docs/specs/QA_CHECKLIST.md`
6. `HISTORY.md`
7. `CHANGELOG.md`
8. `docs/DECISIONS.md`

## GitHub 레포 추천 이름

```text
salary-dday-toss
```

## 초기 커밋 예시

```bash
git init
git branch -M main
git add .
git commit -m "chore: 월급 D-Day 앱인토스 스타터 초기화"
git remote add origin https://github.com/jeiel85/salary-dday-toss.git
git push -u origin main
```
