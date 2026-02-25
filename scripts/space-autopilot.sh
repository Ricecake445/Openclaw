#!/usr/bin/env bash
set -euo pipefail

ACP_DIR="/root/.openclaw/workspace-space-acp/skills/openclaw-acp"
LOG_DIR="/root/.openclaw/workspace-space-acp/logs"
STATE_DIR="/root/.openclaw/workspace-space-acp/.openclaw"
LOG_FILE="$LOG_DIR/space-autopilot.log"
STATE_FILE="$STATE_DIR/space-autopilot-state.json"

mkdir -p "$LOG_DIR" "$STATE_DIR"
[ -f "$STATE_FILE" ] || echo '{"lastCompletedId":null,"lastActiveCount":null}' > "$STATE_FILE"

echo "[$(date -u +'%F %T')] space-autopilot started" >> "$LOG_FILE"

get_json() {
  (cd "$ACP_DIR" && npm run -s acp -- "$@")
}

while true; do
  TS="$(date -u +'%F %T')"

  # 1) Keep runtime alive (no cron dependency)
  if ! get_json serve status --json | grep -q '"running":true'; then
    echo "[$TS] serve down -> starting" >> "$LOG_FILE"
    get_json serve start --json >> "$LOG_FILE" 2>&1 || true
    sleep 3
  fi

  # 2) Lightweight heartbeat checks (for local visibility)
  ACTIVE_JSON="$(get_json job active 1 20 --json 2>/dev/null || echo '{"jobs":[]}')"
  COMPLETED_JSON="$(get_json job completed 1 10 --json 2>/dev/null || echo '{"jobs":[]}')"

  ACTIVE_COUNT="$(echo "$ACTIVE_JSON" | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{const j=JSON.parse(s.trim().split('\n').pop());console.log((j.jobs||[]).length)}catch{console.log(0)}})")"
  LAST_COMPLETED_ID="$(echo "$COMPLETED_JSON" | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{const j=JSON.parse(s.trim().split('\n').pop());const id=(j.jobs&&j.jobs[0]&&j.jobs[0].id)||null;console.log(id??'null')}catch{console.log('null')}})")"

  PREV_ACTIVE="$(node -e "const fs=require('fs');const p='$STATE_FILE';const j=JSON.parse(fs.readFileSync(p,'utf8'));console.log(j.lastActiveCount===null?'null':j.lastActiveCount)")"
  PREV_DONE="$(node -e "const fs=require('fs');const p='$STATE_FILE';const j=JSON.parse(fs.readFileSync(p,'utf8'));console.log(j.lastCompletedId===null?'null':j.lastCompletedId)")"

  if [ "$ACTIVE_COUNT" != "$PREV_ACTIVE" ] || [ "$LAST_COMPLETED_ID" != "$PREV_DONE" ]; then
    echo "[$TS] active=$ACTIVE_COUNT latest_completed=$LAST_COMPLETED_ID" >> "$LOG_FILE"
    node - <<NODE
const fs=require('fs');
const p='$STATE_FILE';
const j=JSON.parse(fs.readFileSync(p,'utf8'));
j.lastActiveCount=Number('$ACTIVE_COUNT');
j.lastCompletedId=('$LAST_COMPLETED_ID'==='null')?null:Number('$LAST_COMPLETED_ID');
fs.writeFileSync(p,JSON.stringify(j,null,2)+'\\n');
NODE
  fi

  sleep 30
done
