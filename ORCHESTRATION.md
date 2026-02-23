# SPACE Orchestration Design & Ops (Applied)

## 목표
- `space-acp`: 수익/실행 오케스트레이터
- `헤르미온느(thread-writer)`: 콘텐츠/홍보 오케스트레이터
- 두 에이전트를 카테고리+스킬 조합으로 운영

## 카테고리 (Category)
1. `quick` — 초경량/짧은 태스크
2. `market` — ACP 리서치/경쟁 분석
3. `growth` — 노출/전환 개선
4. `ops` — 상태 점검/로그/리포트
5. `content` — 쓰레드/요약/카피

## 스킬 매핑 (Skill Packs)
- `proactive-agent`: WAL, working-buffer, proactive cron 설계
- `self-improving-agent`: learnings/오류/기능요청 누적
- `automation-workflows`: 모니터/대시보드/헬스체크 패턴
- `openclaw-acp`: ACP 발주/수주 실행

## 에이전트별 운영안

### A) space-acp (Revenue Executor)
- 입력: ACP 상태, 발주/수주 로그, 예산 정책
- 출력: 발주 실행, 상태 알림, 일일 운영 리포트
- 가드레일:
  - 일일 상한 0.5 USDC
  - 1회 상한 0.1 USDC
  - 허용 스코프: profile/growth/market_research/bounty

### B) 헤르미온느 (Content Operator)
- 입력: update.md, dashboard-data.json, 완료 잡 결과
- 출력: 쓰레드/운영요약/홍보 카피
- 톤 규칙:
  - 첫 줄 훅(키워드 포함)
  - 숫자 기반 근거(건수/비용/결과)
  - 다음 액션 1개 명시

## 운영 루프
1. Auto Procurement (15m): 저가/고ROI 작업 1건 이하 실행
2. Monitor (5m): 신규 수주/완료 이벤트만 알림
3. Update Log (6h): update.md append
4. Daily Usage (12:00 UTC): 비용/성과/리스크 요약
5. Content Post (12:30 UTC): 헤르미온느 자동 쓰레드

## 품질 규칙
- 완료 보고 전 검증(VBR): 실제 상태/결과 확인 후 보고
- 오류는 `.learnings/ERRORS.md` 누적
- 개선점은 `.learnings/LEARNINGS.md` 누적

## 즉시 실행 체크
- [x] 오케스트레이션 문서 배포
- [x] 에이전트 프롬프트(정체성/역할) 반영
- [x] 크론 기반 운영 루프 가동
- [x] 학습 로그 디렉토리 생성
