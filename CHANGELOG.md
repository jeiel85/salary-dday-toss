# CHANGELOG.md

## v0.1.0 - 2026-05-06

### Added
- `salary-dday-toss` Apps in Toss 미니앱 스타터 프로젝트 추가
- React + TypeScript + Vite 기반 초기 프로젝트 구조 추가
- 월급 D-Day 소비 가이드 MVP 코드 추가
  - 월급일 입력
  - 이번 달 사용 가능 금액 입력
  - 이미 쓴 금액 입력
  - 예정 고정지출 입력
  - 월급일까지 남은 일수 계산
  - 하루 사용 가능 금액 계산
  - 안전 / 주의 / 위험 상태 표시
  - LocalStorage 저장
- 광고 placeholder 및 프리미엄 placeholder 추가
- GitHub Actions CI 워크플로 추가
- 기존 에이전트 템플릿 기반 `AGENTS.md` 통합
- `HISTORY.md`, `CHANGELOG.md`, `docs/DECISIONS.md` 이력 관리 구조 추가

### Documentation
- `README.md`에 프로젝트 개요, 실행 방법, 검증 방법, 초기 GitHub 설정 방법 추가
- `docs/specs/`에 제품 명세, 기술 명세, 작업 목록, QA 체크리스트 추가

### Verification
- 파일 생성 및 ZIP 패키징 확인
- `npm run typecheck` 실행 성공
- `npm run build` 실행 성공
