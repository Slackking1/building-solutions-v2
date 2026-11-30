#!/usr/bin/env bash
set -euo pipefail

# Offline Stage Launcher for "Building Solutions, Not Just Software" (Ruka Hub Kutaisi)
# Serves the pre-built static deck/dist locally with zero internet required.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="$SCRIPT_DIR/deck/dist"
PORT="${PORT:-4173}"

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "ERROR: Built deck not found at $DIST_DIR" >&2
  echo "Run: (cd \"$SCRIPT_DIR/deck\" && npm run build)" >&2
  exit 1
fi

# Pick a free port starting at $PORT if already occupied
is_port_busy() {
  lsof -iTCP:"$1" -sTCP:LISTEN -t >/dev/null 2>&1
}

while is_port_busy "$PORT"; do
  PORT=$((PORT + 1))
done

URL="http://127.0.0.1:${PORT}/"

echo ""
echo "=============================================================="
echo "  Building Solutions, Not Just Software — Offline Stage Mode"
echo "  URL:  ${URL}"
echo "  Keys: Arrow/Space = Nav | 1-0 = Jump | F = Fullscreen"
echo "        R = Replay Video  | N = Presenter Notes + 15:00 Timer"
echo "  Stop: Ctrl+C"
echo "=============================================================="
echo ""

SERVER_PID=""
cleanup() {
  if [[ -n "$SERVER_PID" ]] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

if command -v node >/dev/null 2>&1; then
  node -e '
    const http = require("http");
    const fs = require("fs");
    const path = require("path");
    const root = process.argv[1];
    const port = Number(process.argv[2]);
    const mime = {
      ".html": "text/html; charset=utf-8",
      ".js": "application/javascript; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".mp4": "video/mp4",
      ".woff2": "font/woff2",
      ".woff": "font/woff",
      ".json": "application/json",
    };
    http.createServer((req, res) => {
      const cleanUrl = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = path.join(root, cleanUrl === "/" ? "index.html" : cleanUrl);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, "index.html");
      }
      const ext = path.extname(filePath).toLowerCase();
      const stat = fs.statSync(filePath);
      const range = req.headers.range;
      if (range && ext === ".mp4") {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
        res.writeHead(206, {
          "Content-Range": `bytes ${start}-${end}/${stat.size}`,
          "Accept-Ranges": "bytes",
          "Content-Length": end - start + 1,
          "Content-Type": "video/mp4",
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
      } else {
        res.writeHead(200, {
          "Content-Type": mime[ext] || "application/octet-stream",
          "Content-Length": stat.size,
          "Accept-Ranges": "bytes",
        });
        fs.createReadStream(filePath).pipe(res);
      }
    }).listen(port, "127.0.0.1");
  ' "$DIST_DIR" "$PORT" >/dev/null 2>&1 &
  SERVER_PID=$!
elif command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$DIST_DIR" >/dev/null 2>&1 &
  SERVER_PID=$!
else
  echo "ERROR: Neither python3 nor node found to serve $DIST_DIR." >&2
  exit 1
fi

sleep 0.5

# Open Google Chrome if present on macOS, else default browser
if [[ "$(uname)" == "Darwin" ]]; then
  if [[ -d "/Applications/Google Chrome.app" ]]; then
    open -a "Google Chrome" "$URL"
  else
    open "$URL"
  fi
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL" >/dev/null 2>&1 || true
fi

wait "$SERVER_PID"
