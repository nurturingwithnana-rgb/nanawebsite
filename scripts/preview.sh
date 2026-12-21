#!/usr/bin/env bash
# Start (or reuse) the live-reloading preview server for Nurturing with Nana.
# Usage: scripts/preview.sh [port]
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${1:-5173}"
URL="http://localhost:${PORT}"
LOG=".preview-server.log"

# 1. Install dependencies on a fresh copy (or after package.json changes)
if [ ! -d node_modules ] || [ package.json -nt node_modules ]; then
  echo "Installing dependencies..."
  npm install --no-audit --no-fund
  touch node_modules
fi

# 2. Start the dev server unless one is already answering on the port
if curl -s -o /dev/null "$URL"; then
  echo "Preview server already running."
else
  echo "Starting preview server on port ${PORT}..."
  nohup npx vite --host --port "$PORT" --strictPort > "$LOG" 2>&1 &
  for _ in $(seq 1 30); do
    curl -s -o /dev/null "$URL" && break
    sleep 0.5
  done
  curl -s -o /dev/null "$URL" || { echo "Server did not start. See $LOG"; tail -20 "$LOG"; exit 1; }
fi

echo "PREVIEW_URL=${URL}"

# 3. Open a browser when running on a desktop (no-op in a headless cloud box)
if [ -z "${NO_OPEN:-}" ]; then
  if command -v open >/dev/null 2>&1 && [ "$(uname)" = "Darwin" ]; then open "$URL"
  elif command -v xdg-open >/dev/null 2>&1 && [ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ]; then xdg-open "$URL" >/dev/null 2>&1 &
  elif command -v cmd.exe >/dev/null 2>&1; then cmd.exe /c start "$URL"
  else echo "No desktop browser here (headless). Use screenshots or the published preview link."
  fi
fi
