# HISTORY.md

## 2026-05-06
- 작업: 월급 D-Day 소비 가이드 Apps in Toss 스타터 프로젝트 생성 및 기존 에이전트 템플릿 통합
- 변경 파일:
  - AGENTS.md: 기존 자동화 중심 에이전트 규칙을 유지하면서 `salary-dday-toss` 프로젝트 설정값과 앱 고유 정책 추가
  - README.md: 앱 개요, MVP 범위, 실행/검증 방법, 레포 시작 방법 정리
  - CHANGELOG.md: 초기 버전 변경 사항 기록
  - docs/specs/: 앱 설계서, 기술 명세, 작업 목록, QA 체크리스트 배치
  - docs/DECISIONS.md: 초기 기술 결정 기록 추가
  - .github/workflows/ci.yml: 타입 체크 및 빌드 검증 워크플로 추가
  - src/: React + TypeScript 기반 MVP 스타터 코드 추가
- 검증:
  - 파일 생성 및 ZIP 패키징 확인
  - 실제 `npm install`, `npm run typecheck`, `npm run build`는 실행하지 않음
- 결과: 성공
- 후속 작업:
  - 로컬 또는 GitHub Actions에서 의존성 설치 후 타입 체크 및 빌드 검증
  - Apps in Toss 공식 템플릿 또는 SDK 구조와의 차이 확인
  - 실제 광고/결제 연동 전 placeholder UX 검토

## 2026-05-06
- 작업: 프로젝트 기반 검증 완료 및 첫 푸시 준비
- 변경 파일:
  - package.json: React 타입 패키지 추가를 위한 devDependencies 갱신
  - package-lock.json: 의존성 lockfile 생성 및 동기화
  - docs/specs/TASKS.md: MVP 작업 항목 및 검증 항목 완료 체크
  - CHANGELOG.md: 실제 검증 결과 반영
- 검증:
  - `npm run typecheck` 실행 성공
  - `npm run build` 실행 성공
- 결과: 성공
- 후속 작업:
  - GitHub Actions 실행 결과 확인

## 2026-12-03
- 작업: MVP QA 마무리 — TASKS/QA_CHECKLIST 전 항목 검증, 계산·날짜·저장·입력 검증 결함 수정, 단위 테스트 도입
- 변경 파일:
  - src/lib/date.ts: KST 달력 날짜 기준 계산(`getKstCalendarDate`), UTC 기반 일수 차이 계산
  - src/lib/format.ts: "₩600,000" 대신 "600,000원" 형식, 음수 금액 표시
  - src/features/salary/logic.ts: 다음 월급일 계산 분리(`getNextPayday`), 엄격한 숫자 파싱, 필드별 검증, 10억 원 상한, 초과 지출 메시지
  - src/features/salary/model.ts: 필드별 오류 타입, 결과에 다음 월급일·월급날 여부 추가
  - src/features/salary/storage.ts: 필드 단위 정제, 저장소 차단/용량 초과 예외 처리
  - src/features/salary/SalaryApp.tsx: 재진입 시 결과 복원, 화면 복귀 시 재계산, 저장 실패 안내, 결과로 스크롤
  - src/features/salary/SalaryInputForm.tsx: 필드별 오류 표시, 첫 오류 필드 포커스, `aria-invalid`/`aria-describedby`, 입력 힌트
  - src/features/salary/SalaryResultCard.tsx: "오늘이 월급날", 다음 월급일 날짜, 음수 남은 금액 표시
  - src/styles/global.css: 필드 오류/힌트/안내 스타일, 큰 금액 줄바꿈, 입력창 최소 높이
  - src/**/*.test.ts: Vitest 단위 테스트 46개
  - package.json, package-lock.json: `vitest` devDependency, `test` 스크립트
  - .github/workflows/ci.yml: Test 단계 추가
  - docs/specs/TECH_SPEC.md, docs/specs/TASKS.md, docs/specs/QA_CHECKLIST.md, docs/DECISIONS.md, README.md, AGENTS.md: 검증 결과와 결정 기록
- 수정한 결함:
  - 기기 시간대가 KST가 아니면 D-Day가 하루 어긋남 → KST 달력 날짜 기준으로 계산
  - 남은 금액이 음수여도 "₩0"으로 표시되어 초과 지출이 보이지 않음 → "-50,000원" 표시. 이미 쓴 금액이 예산을 넘은 경우만 "예산보다 N원 더 썼어요", 예정 고정지출 때문에 모자라는 경우는 "예정 고정지출까지 포함하면 N원이 부족해요"로 구분(PR 리뷰 반영)
  - "1e5", "0x10", 소수 금액이 통과됨, 상한 없음 → 숫자·쉼표·"원"만 허용, 원 단위 정수, 10억 원 상한
  - 잘못된 입력도 저장되어 새로고침 후 입력칸에 "null"/"0"이 보일 수 있음 → 계산 성공 시에만 저장, 불러올 때 필드 단위 정제
  - LocalStorage 접근 차단·용량 초과 시 앱 전체가 멈춤 → 예외 처리, 저장 실패 안내
  - 새로고침하면 결과가 사라져 다시 계산해야 함 → 오늘 기준으로 결과 복원
  - 오류가 폼 하단에 모여 어느 칸이 틀렸는지 알기 어려움 → 필드별 메시지와 포커스 이동
- 검증:
  - `npm run typecheck` 성공
  - `npm test` 46개 통과 (TZ=Asia/Seoul, America/Los_Angeles, Pacific/Kiritimati)
  - `npm run build` 성공
  - Playwright(Chromium) 360/375/430/1280px에서 QA 체크리스트 32개 시나리오 통과, 가로 스크롤 없음, 입력·버튼 높이 44px 이상
- 결과: 성공 (PR로 반영, CI 결과는 PR에서 확인)
- 후속 작업:
  - Apps in Toss WebView 안에서 저장 유지, 숫자 키패드, 백그라운드 복귀 재계산 확인
