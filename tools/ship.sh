#!/usr/bin/env bash
# ship · derle + denetle + (isteğe bağlı QA) + commit + main'i al + dala ve main'e push. Tek komut, kısa çıktı.
#   tools/ship.sh "commit mesajı"            derleme denetimi + qa --quick
#   tools/ship.sh "mesaj" --full             üç görünüm QA
#   tools/ship.sh "mesaj" --noqa             yalnız belge/araç değişikliği
#   tools/ship.sh "mesaj" --nomain           main'e itme
#   tools/ship.sh "mesaj" --perf             60 FPS kapısı (shader, efekt, kare başı iş, sahne nesnesi eklendiyse ZORUNLU)
set -eo pipefail
cd "$(dirname "$0")/.."
MSG="$1"; shift || true
[ -z "$MSG" ] && { echo 'kullanım: tools/ship.sh "mesaj" [--full|--noqa] [--nomain]'; exit 2; }
QA=quick; MAIN=1; PERF=0
for a in "$@"; do case $a in --full) QA=full;; --noqa) QA=no;; --nomain) MAIN=0;; --perf) PERF=1;; esac; done
BR=$(git rev-parse --abbrev-ref HEAD)
python3 tools/build.py --check 2>&1 | tail -3
mkdir -p qa_out
python3 tools/hooks.py >/dev/null 2>&1 || true
if grep -q '| — |' docs/oto/HOOKS.md && awk '/Sarmalamadan üzerine yazma/,/En çok sarılanlar/' docs/oto/HOOKS.md | grep -E '^\| `' | grep -vq '| — |$'; then
  echo '⚠ HOOKS: bir üzerine yazma önceki sarmalayıcıları siliyor (docs/oto/HOOKS.md)'; fi
if [ $QA != no ]; then
  F=$([ $QA = quick ] && echo --quick || true); T=$([ $QA = quick ] && echo 400 || echo 900)
  if ! timeout $T python3 tools/qa.py $F > qa_out/ship.log 2>&1; then grep -E '✔|✘|Error' qa_out/ship.log | head -8; echo '✘ QA geçmedi: commit yapılmadı (qa_out/ship.log)'; exit 1; fi
  grep -E '✔' qa_out/ship.log
fi
if [ $PERF = 1 ]; then timeout 600 python3 tools/perf.py 2>&1 | grep -E "✔|✘" ; [ ${PIPESTATUS[0]} = 0 ] || { echo "✘ 60 FPS şiarı: perf kapısı geçmedi, commit yapılmadı"; exit 1; }; fi
git add -A
git commit -q -m "$MSG

Co-Authored-By: ${KM_COAUTHOR:-Claude <noreply@anthropic.com>}${KM_SESSION:+
Claude-Session: $KM_SESSION}"
# Çoklu ajan: main başka oturumca ilerlediyse önce onu al. Üretilen dosyalardaki (index.html, docs/oto/) çakışma
# yeniden derlemeyle çözülür; kaynakta çakışma varsa durur (elle çöz ya da `git merge --abort`).
if [ $MAIN = 1 ] && git fetch -q origin main && ! git merge-base --is-ancestor origin/main HEAD; then
  if ! git merge -q --no-edit origin/main; then
    C=$(git diff --name-only --diff-filter=U)
    if echo "$C" | grep -vqE '^(index\.html|docs/oto/)'; then echo "✘ main ile kaynak çakışması, elle çöz: $C"; exit 1; fi
    git checkout --ours -- $C
  fi
  python3 tools/build.py >/dev/null; python3 tools/hooks.py >/dev/null 2>&1 || true
  git add -A
  if [ -f "$(git rev-parse --git-dir)/MERGE_HEAD" ]; then git commit -q --no-edit
  elif ! git diff --cached --quiet; then git commit -q -m "main ile birleştirme sonrası yeniden derleme"; fi
  echo "↻ origin/main alındı ve yeniden derlendi"
fi
for i in 1 2 3 4; do git push -q -u origin "$BR" && break || sleep $((2**i)); done
[ $MAIN = 1 ] && for i in 1 2 3 4; do git push -q origin "$BR:main" && break || sleep $((2**i)); done
git log --oneline -1
