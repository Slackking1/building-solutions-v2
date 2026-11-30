#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
OUT_DIR="${REPO_ROOT}/_pages_dist"

# Optional flag: --build-deck runs npm build inside deck/ first
if [[ "${1:-}" == "--build-deck" ]]; then
  echo "Building deck/..."
  (
    cd "${REPO_ROOT}/deck"
    if [[ -f package-lock.json ]]; then
      npm ci
    else
      npm install
    fi
    npm run build
  )
fi

# Sync site/guides-data.js from starter-kit/*.md so inline reader is always 1:1 with source Markdown
python3 - "${REPO_ROOT}" <<'PYEOF'
import json, pathlib, sys

root = pathlib.Path(sys.argv[1])
kit_dir = root / "starter-kit"
out_file = root / "site" / "guides-data.js"

meta = [
    ("01-from-chat-to-systems.md", "01", "from-chat-to-systems", "From Chat to Systems", "How one spoken prompt built this talk", "2 min"),
    ("02-context-and-feedback-loops.md", "02", "context-and-feedback-loops", "Context & Feedback Loops", "The half nobody talks about + template", "2 min"),
    ("03-trigger-words.md", "03", "trigger-words", "10 Trigger Words", "Exact words that unlock real processes", "2 min"),
    ("04-tools-beyond-chat.md", "04", "tools-beyond-chat", "Tools Beyond the Chatbox", "Terminal agents, Hermes Agent & Computer Use", "2 min"),
    ("05-your-first-30-min-system.md", "05", "your-first-30-min-system", "Your First 30-Min System", "Hands-on sprint for tomorrow morning", "2 min"),
]

guides = []
for filename, num, gid, title, subtitle, read_time in meta:
    md_path = kit_dir / filename
    guides.append({
        "num": num,
        "id": gid,
        "file": filename,
        "title": title,
        "subtitle": subtitle,
        "readTime": read_time,
        "markdown": md_path.read_text(encoding="utf-8"),
    })

payload = "window.STARTER_KIT_GUIDES = " + json.dumps(guides, ensure_ascii=False, indent=2) + ";\n"
out_file.write_text(payload, encoding="utf-8")
print(f"Synced {len(guides)} guides -> {out_file.relative_to(root)}")
PYEOF

rm -rf "${OUT_DIR}"
mkdir -p "${OUT_DIR}/starter-kit"

# 1. Copy static landing page assets (excluding this build script)
for item in "${REPO_ROOT}/site/"*; do
  base="$(basename "${item}")"
  if [[ "${base}" == "build-pages.sh" ]]; then
    continue
  fi
  cp -R "${item}" "${OUT_DIR}/${base}"
done

# 2. Copy raw Markdown guides to _pages_dist/starter-kit/
cp -R "${REPO_ROOT}/starter-kit/"*.md "${OUT_DIR}/starter-kit/"

# 3. Copy built presentation deck to _pages_dist/deck/
if [[ -d "${REPO_ROOT}/deck/dist" ]]; then
  mkdir -p "${OUT_DIR}/deck"
  cp -R "${REPO_ROOT}/deck/dist/." "${OUT_DIR}/deck/"
  echo "Included deck/dist -> _pages_dist/deck/"
else
  echo "NOTE: deck/dist not found yet — assembled landing page + starter-kit without ./deck/."
fi

# 4. Prevent Jekyll processing on GitHub Pages
touch "${OUT_DIR}/.nojekyll"

echo "Assembled GitHub Pages bundle at: ${OUT_DIR}"
