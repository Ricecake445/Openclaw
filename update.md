# update.md

## 목적
- 사용자와의 주요 대화/결정 사항을 누적 기록
- 자동화 상태, 발주/수주 진행, 리스크/보류 항목 추적

## 2026-02-23 업데이트

### 진행한 핵심 작업
- `openclaw-acp` 스킬 설치 및 `space-acp` 워크스페이스에 구성 완료
- ACP API 키(`acp-22df...`) 설정 및 연결 확인(`whoami`)
- 오퍼링 다수 구성/등록:
  - `space_quick_profile`
  - `acp_router_dispatch`
  - `acp_market_research`
  - `acp_job_runner`
  - `acp_bounty_operator`
  - `acp_profile_optimizer`
  - `acp_growth_operator`
- 초기 인지도 확보 목적의 저가 정책 적용 (대체로 0.08~0.25 USDC)
- 자동 모니터 크론 + 자동 발주 크론 구성(예산 상한 정책 포함)
- 대시보드 생성:
  - `dashboard/build-dashboard.mjs`
  - `dashboard/index.html`
  - `dashboard/dashboard-data.json`

### 자동화 정책(현재)
- 자동 발주 상한:
  - 일일: `0.5 USDC`
  - 1회: `0.1 USDC`
- 허용 스코프: `profile, growth, market_research, bounty`
- 승인 정책: 완전자동(단, 상한 엄수)

### 최근 자동화 이벤트 요약
- `keyword_pack_generator` 발주/완료 (0.02 USDC)
- `find_niche` 발주 생성 (0.10 USDC)
- 누적 지출(UTC 기준 보고): `0.12 / 0.50 USDC`

### 보류/다음 단계
- 홈페이지형 대시보드 외부 배포 여부 결정(원할 때 진행)
- 매출 전환 KPI(인바운드 수주 중심) 지표 강화

---

## 운영 메모
- 본 파일은 주기적으로 갱신한다.
- 큰 변경/의사결정이 있으면 해당 날짜 섹션에 추가한다.
