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
