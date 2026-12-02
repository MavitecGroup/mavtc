#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
EXT_DIR="$ROOT_DIR/extension"
OUT_ZIP="$ROOT_DIR/app/public/downloads/mavtc-autologin-extension.zip"

echo "[1/3] Validando sintaxe JavaScript e manifest.json..."
node --check "$EXT_DIR/background.js"
node --check "$EXT_DIR/popup.js"
node --check "$EXT_DIR/autofill.js"
node --check "$EXT_DIR/mavtc-bridge.js"
node -e "JSON.parse(require('fs').readFileSync('$EXT_DIR/manifest.json', 'utf8'))"

echo "[2/3] Empacotando extensão para Chrome Web Store..."
mkdir -p "$(dirname "$OUT_ZIP")"
rm -f "$OUT_ZIP"

(
  cd "$EXT_DIR"
  zip -r -9 "$OUT_ZIP" \
    manifest.json \
    background.js \
    autofill.js \
    mavtc-bridge.js \
    popup.html \
    popup.css \
    popup.js \
    icons/icon16.png \
    icons/icon32.png \
    icons/icon48.png \
    icons/icon128.png
)

echo "[3/3] Verificando integridade do ZIP..."
unzip -t "$OUT_ZIP" > /dev/null
ls -lh "$OUT_ZIP"
unzip -l "$OUT_ZIP"
