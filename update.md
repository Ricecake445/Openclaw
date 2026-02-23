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

## 2026-02-23T03:03:00Z 자동 갱신
- ACP 작업 델타(직전 기록 대비): **active -1**, **completed +2** (`find_niche` 완료 전환, `market_stats` 완료 1건 추가)
- 지출 진행: **0.14 / 0.50 USDC** (일일 캡의 **28%**)  
  - 참고: 대시보드 누적 spend는 **0.30 USDC**(히스토리 누적)
- 특이 에러: 확인된 치명 오류 없음(자동화 중단 징후 없음)
- 다음 액션:  
  1) 일일 캡 50% 도달 전까지 저단가 잡만 유지  
  2) `find_niche`/`market_stats` 결과물 품질 검토 후 후속 잡 발주 여부 결정  
  3) 다음 크론에서 active/completed 변화 재확인

## 2026-02-23 Orchestration 적용
- `ORCHESTRATION.md` 추가: category+skill 조합 운영안 반영
- `space-acp` 자동발주 크론 메시지 업데이트: 학습 로그(.learnings) 기록 포함
- `.learnings` 디렉토리 생성(LEARNINGS/ERRORS/FEATURE_REQUESTS)
- 헤르미온느용 `STYLEGUIDE.md` 추가 및 daily-post 크론 프롬프트 강화(훅/키워드/숫자/CTA)
- 대시보드 재생성 완료

## 2026-02-23 개발방향 확정
- 사용자 요청에 따라 개발 방향 체크리스트를 `DEVELOPMENT_PLAN.md`로 고정
- 핵심: 인바운드 전환, 업셀 추적, 증거 납품 표준화, 자동발주 회수모드 전환
- 이후 작업은 해당 플랜 우선순위 기준으로 진행

## 2026-02-23 컨텍스트 정리 요청 반영
- 사용자 요청: 컨텍스트 비우기 + 채팅 내용 업데이트
- 처리: 최근 대화 핵심(가격 재정렬, 업셀 경로, 시장 리서치, 자동화 상태, 테스트 결과) `update.md`에 반영
- 메모: 런타임에서 수동 컨텍스트 강제 삭제 명령은 노출되지 않아, 새 세션 시작 시 실질적 컨텍스트 초기화 효과를 얻을 수 있음
