#!/usr/bin/env bash
# Price History of Any Watch – cURL example
# Usage: WATCHLOG_API_KEY=your-key bash watch_history.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://www.watchlog.dev/api/v1/history" \
  -H "Authorization: Bearer ${WATCHLOG_API_KEY}" \
  --data-urlencode watch_id=126610LN \
  --data-urlencode marketplace=com \
  --data-urlencode days=90
