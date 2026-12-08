#!/usr/bin/env bash
# sync · origin/main'i bu dala al, üretilen dosyaları yeniden derle. PUSH ETMEZ.
#   Oturumun başında ve her ship'ten önce çalıştır: dal main'den ne kadar az kopuksa o kadar az çakışma.
#   Üretilen dosyalar (index.html, editor/index.html, docs/oto/CHANGELOG.md) çakışmaz: bizimkini tutar, yeniden derler.
#   Kaynak dosyada (src/, tools/, docs/) çakışma varsa durur; elle çöz, sonra tekrar çalıştır.
set -eo pipefail
cd "$(dirname "$0")/.."
bash tools/setup.sh >/dev/null
git fetch -q origin main
if git merge-base --is-ancestor origin/main HEAD; then echo "✓ dal main ile güncel"; exit 0; fi
if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "✘ commit edilmemiş değişiklik var: önce commit et (ya da git stash), sonra tools/sync.sh"; exit 1; fi
if ! git merge -q --no-edit origin/main >/dev/null 2>&1; then
  C=$(git diff --name-only --diff-filter=U)
  [ -z "$C" ] && { echo "✘ birleştirme başarısız (çakışma dışı bir sebep): git merge origin/main çıktısına bak"; git merge --abort 2>/dev/null || true; exit 1; }
  BAD=$(echo "$C" | grep -vE '^(index\.html|editor/index\.html|docs/oto/(CHANGELOG|HOOKS|MODULES)\.md)$' || true)
  if [ -n "$BAD" ]; then echo "✘ kaynakta çakışma, elle çöz (sonra tools/sync.sh tekrar):"; echo "$BAD"; exit 1; fi
  git checkout --ours -- $C
  git add -- $C
fi
python3 tools/build.py >/dev/null; python3 tools/hooks.py >/dev/null 2>&1 || true
git add -A -- index.html editor docs/oto/CHANGELOG.md docs/oto/HOOKS.md docs/oto/MODULES.md
if [ -f "$(git rev-parse --git-dir)/MERGE_HEAD" ]; then git commit -q --no-edit
elif ! git diff --cached --quiet; then git commit -q -m "main ile birleştirme sonrası yeniden derleme"; fi
echo "↻ origin/main alındı, yeniden derlendi"
