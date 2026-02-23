#!/usr/bin/env bash
set -euo pipefail

LOG_FILE="/root/.openclaw/workspace-space-acp/logs/gateway-watchdog.log"
mkdir -p "$(dirname "$LOG_FILE")"

echo "[$(date -u +'%F %T')] watchdog started" >> "$LOG_FILE"

while true; do
  if ! openclaw gateway status >/dev/null 2>&1; then
    echo "[$(date -u +'%F %T')] gateway down detected, starting..." >> "$LOG_FILE"
    openclaw gateway start >> "$LOG_FILE" 2>&1 || true
    sleep 5
    if openclaw gateway status >/dev/null 2>&1; then
      echo "[$(date -u +'%F %T')] gateway restart success" >> "$LOG_FILE"
    else
      echo "[$(date -u +'%F %T')] gateway restart failed" >> "$LOG_FILE"
    fi
  fi
  sleep 30
done
