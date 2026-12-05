#!/usr/bin/env bash
# Membangun mesin/kota-kecil.js dari littlecity.io (MIT) pada commit yang dikunci.
#   bash kota-kecil/mesin/siapkan.sh            # clone (bila belum) + build
# Salinan littlecity disimpan di kota-kecil/mesin/.littlecity (diabaikan git).
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
REPO=https://github.com/yaoderek/littlecity.io.git
COMMIT=20e20eb8ad312294a5ae8ed83c65f14656f94f4d
LC="$DIR/.littlecity"
if [ ! -d "$LC/.git" ]; then git clone "$REPO" "$LC"; fi
git -C "$LC" fetch --quiet origin "$COMMIT" 2>/dev/null || true
git -C "$LC" checkout --quiet -- . && git -C "$LC" checkout --quiet "$COMMIT"
# patch kecil: super-sampling bisa diatur (ViewOptions.superSample)
git -C "$LC" apply "$DIR/entri/littlecity.patch"
[ -d "$LC/node_modules" ] || (cd "$LC" && npm install --no-audit --no-fund)
rm -rf "$LC/kota-video" && cp -r "$DIR/entri" "$LC/kota-video"
(cd "$LC" && npx vite build --config kota-video/vite.kota.config.ts)
cp "$LC/.kota-dist/kota-kecil.js" "$DIR/kota-kecil.js"
cp "$LC/LICENSE" "$DIR/LICENSE-littlecity.txt"
ls -la "$DIR/kota-kecil.js"
