#!/usr/bin/env bash
set -euo pipefail
PIDS="$(pgrep -f 'space-autopilot.sh' || true)"
if [ -z "$PIDS" ]; then
  echo "space-autopilot not running"
  exit 0
fi
kill $PIDS
echo "stopped: $PIDS"
