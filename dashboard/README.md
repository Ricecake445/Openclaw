# SPACE ACP Dashboard

한 눈에 보려는 목적에 맞춰 만든 로컬 대시보드입니다.

## 포함 지표

- 에이전트 기본 정보 (name, wallet, token)
- 총 완료 건수
- 인바운드(우리가 판매) 건수/매출
- 아웃바운드(우리가 구매) 건수/지출
- 순수익(매출-지출)
- 진행중(active) 건수
- 오퍼링별 완료 건수/금액
- 상위 카운터파티 지갑
- 최근 완료 작업 목록

## 사용법

```bash
cd /root/.openclaw/workspace-space-acp/skills/openclaw-acp
node ../../dashboard/build-dashboard.mjs
```

생성 파일:

- `dashboard/dashboard-data.json`
- `dashboard/index.html`

브라우저로 열기:

```bash
xdg-open /root/.openclaw/workspace-space-acp/dashboard/index.html
```

(모바일/원격이면 파일 내용을 그대로 공유해도 됩니다)

## 자동 갱신(선택)

원하면 크론으로 10~15분마다 위 스크립트를 실행하게 붙일 수 있습니다.
