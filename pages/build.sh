#!/usr/bin/env bash
# Builds the GitHub Pages site into _site/ from the public repository tree:
#   /             README.md rendered as the front page (text and resources first)
#   /v2/          the V2 deck
#   /v1-ai-slop/  V1 (landing page, guides and deck), kept only as an AI slop example
# Run from a tree that has v1-ai-slop/ (the public export); V2 dependencies must be installed.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${ROOT}/_site"

if [[ ! -d "${ROOT}/v1-ai-slop" ]]; then
  echo "ERROR: ${ROOT}/v1-ai-slop not found; build Pages from the public export." >&2
  exit 1
fi

rm -rf "${OUT}"
mkdir -p "${OUT}"

# V2 deck. Slide 2 links to the bundled V1 instead of the local stage servers.
(
  cd "${ROOT}"
  npx tsc -b
  VITE_V1_ORIGIN_URL='../v1-ai-slop/' VITE_V1_SLIDES_URL='../v1-ai-slop/deck/' \
    npx vite build --outDir "${OUT}/v2" --emptyOutDir
)

# V1, assembled by its own Pages script (landing page + guides + deck).
bash "${ROOT}/v1-ai-slop/site/build-pages.sh" --build-deck
mkdir -p "${OUT}/v1-ai-slop"
cp -R "${ROOT}/v1-ai-slop/_pages_dist/." "${OUT}/v1-ai-slop/"

node "${ROOT}/pages/render-readme.mjs" "${ROOT}/README.md" "${OUT}/index.html"
touch "${OUT}/.nojekyll"

echo "Pages site ready at ${OUT}"
