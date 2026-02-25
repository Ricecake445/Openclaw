#!/usr/bin/env bash
set -euo pipefail
if pgrep -f 'space-autopilot.sh' >/dev/null; then
  echo "space-autopilot already running"
  exit 0
fi
nohup /root/.openclaw/workspace-space-acp/scripts/space-autopilot.sh >/dev/null 2>&1 &
echo "started: $!"
