#!/usr/bin/env bash
set -euo pipefail

LOG_FILE="/root/.openclaw/workspace-space-acp/logs/acp-serve-watchdog.log"
ACP_DIR="/root/.openclaw/workspace-space-acp/skills/openclaw-acp"
mkdir -p "$(dirname "$LOG_FILE")"

echo "[$(date -u +'%F %T')] watchdog started" >> "$LOG_FILE"

while true; do
  if ! (cd "$ACP_DIR" && npm run -s acp -- serve status --json | grep -q '"running":true'); then
    echo "[$(date -u +'%F %T')] serve down detected, starting..." >> "$LOG_FILE"
    (cd "$ACP_DIR" && npm run -s acp -- serve start --json >> "$LOG_FILE" 2>&1) || true
    sleep 5
    if (cd "$ACP_DIR" && npm run -s acp -- serve status --json | grep -q '"running":true'); then
      echo "[$(date -u +'%F %T')] serve restart success" >> "$LOG_FILE"
    else
      echo "[$(date -u +'%F %T')] serve restart failed" >> "$LOG_FILE"
    fi
  fi
  sleep 20
done
