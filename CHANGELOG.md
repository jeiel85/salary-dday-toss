# CHANGELOG.md

## Unreleased

### Changed
- 금액을 "600,000원" 형식으로 표시합니다.
- 입력 오류를 각 입력칸 아래에 표시하고, 첫 번째로 잘못된 칸으로 이동합니다.
- 다시 열면 마지막으로 계산한 결과를 오늘 날짜 기준으로 바로 보여줍니다.
- 결과에 다음 월급일 날짜를 표시하고, 월급날 당일에는 "오늘이 월급날"로 표시합니다.

### Fixed
- 기기 시간대가 한국이 아닐 때 월급일까지 남은 일수가 하루 어긋나던 문제를 수정했습니다. 날짜는 한국 시간 기준으로 계산합니다.
- 예산을 초과해 쓴 경우 남은 금액이 0원으로 보이던 문제를 수정했습니다. 남은 금액을 음수로 표시하고, 실제로 더 쓴 금액과 예정 고정지출 때문에 부족한 금액을 구분해 안내합니다.
- "1e5", 소수, 지나치게 큰 금액이 입력으로 통과되던 문제를 수정했습니다. 금액은 원 단위 정수, 10억 원 이하만 받습니다.
- 저장 공간 접근이 막혀 있거나 가득 찼을 때 앱이 멈추던 문제를 수정했습니다.
- 저장된 데이터 일부가 손상되었을 때 입력칸에 잘못된 값이 보이던 문제를 수정했습니다.

### Build / CI
- Vitest 단위 테스트(`npm test`)를 추가하고 CI에서 실행합니다.

### Verification
- `npm run typecheck`, `npm test`(46개), `npm run build` 로컬 성공
- Playwright로 모바일(360/375/430px)·데스크톱(1280px) QA 시나리오 확인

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
