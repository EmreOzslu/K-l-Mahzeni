#!/usr/bin/env bash
# ship · derle + denetle + commit + görev dalına gönder. Main yalnız açık --main ve yayıncı yetkisiyle.
#   tools/ship.sh "commit mesajı"            derleme denetimi + qa --quick
#   tools/ship.sh "mesaj" --full             üç görünüm QA
#   tools/ship.sh "mesaj" --noqa             yalnız belge/araç değişikliği
#   tools/ship.sh "mesaj" --nomain           main'e itme (varsayılan)
#   KM_PUBLISH_MAIN=1 tools/ship.sh "mesaj" --main  yalnız atanmış yayıncı
#   tools/ship.sh "mesaj" --perf             60 FPS kapısı (shader, efekt, kare başı iş, sahne nesnesi eklendiyse ZORUNLU)
#   tools/ship.sh "mesaj" --gorselok         görünüşü BİLEREK değiştirdin: arayüz kapısı durdurmaz, yalnız uyarır (sonra gorsel.py --ref)
#   (otomatik, V7-13) arayüz dosyası değiştiyse (src/css, style.css, template.html, src/js/arayuz): hud.py (kalıcı çakışma 0) ve
#     ~/.cache/km-gorsel arayüz referansı varsa gorsel.py --ui; bozulmada commit yapılmaz (~7 dk; --noqa atlar)
#   (otomatik) ~/.cache/km-gorsel/beden referansı varsa ve src/js değiştiyse V6 siluet karşılaştırması: uyarı verir, engellemez
set -eo pipefail
cd "$(dirname "$0")/.."
MSG="$1"; shift || true
[ -z "$MSG" ] && { echo 'kullanım: tools/ship.sh "mesaj" [--full|--noqa] [--nomain]'; exit 2; }
QA=quick; MAIN=0; PERF=0; GOK=0
for a in "$@"; do case $a in --full) QA=full;; --noqa) QA=no;; --nomain) MAIN=0;; --main) MAIN=1;; --perf) PERF=1;; --gorselok) GOK=1;; *) echo "Bilinmeyen bayrak: $a"; exit 2;; esac; done
BR=$(git rev-parse --abbrev-ref HEAD)
[ "$BR" != main ] && [ "$BR" != master ] && [ "$BR" != HEAD ] && [ "$BR" != ops/ajan-kilitleri ] || { echo 'Görev dalı gerekli'; exit 2; }
if [ "$MAIN" = 1 ] && [ "${KM_PUBLISH_MAIN:-0}" != 1 ]; then
  echo 'Main yayını yalnız atanmış yayıncıya ait (KM_PUBLISH_MAIN=1 ve --main).'; exit 2
fi
# Optional, existing distributed lock is checked before any write/commit.
if [ -n "${KM_CLAIM:-}" ]; then python3 tools/agent.py kontrol "$KM_CLAIM"; fi
bash tools/setup.sh >/dev/null
python3 tools/build.py --check 2>&1 | tail -3
mkdir -p qa_out
python3 tools/hooks.py >/dev/null 2>&1 || true
python3 tools/kanca_gocu.py --kapi || { echo '✘ V8-02: sıcak fonksiyona yeni sarmalayıcı; ON.add kullan ya da göç sonrası --taban'; exit 1; }  # V8-02
timeout 200 node --expose-gc tools/tests/eski_kayit1118.cjs > /tmp/km_eski_kayit.log 2>&1 && echo '✔ eski sürüm kayıtları açılıyor' || { tail -6 /tmp/km_eski_kayit.log; echo '✘ eski kayıt eksik ya da açılmıyor: commit yapılmadı'; exit 1; }  # 1118
timeout 200 node tools/tests/protected1118.cjs || { echo '✘ bulut kayıt uyarısı gerilemesi: commit yapılmadı'; exit 1; }  # 1118 canonical
if awk '/Sarmalamadan üzerine yazma/{f=1;next} /^## /{f=0} f' docs/oto/HOOKS.md | grep -E '^\| `' | grep -vq '| — |$'; then  # V7-26: yalnız üzerine yazma tablosu (ON tablosu her ship'te yanlış uyarı veriyordu)
  echo '⚠ HOOKS: bir üzerine yazma önceki sarmalayıcıları siliyor (docs/oto/HOOKS.md)'; fi
if [ $QA != no ]; then
  F=$([ $QA = quick ] && echo --quick || true); T=$([ $QA = quick ] && echo 400 || echo 900)
  if ! timeout $T python3 tools/qa.py $F > qa_out/ship.log 2>&1; then grep -E '✔|✘|Error' qa_out/ship.log | head -8; echo '✘ QA geçmedi: commit yapılmadı (qa_out/ship.log)'; exit 1; fi
  grep -E '✔' qa_out/ship.log
fi
# V7-13 arayüz kapısı: yalnız arayüz dosyaları değiştiyse (hud.py ~7 dk); bozulursa commit yok, --gorselok ile yalnız uyarı
if [ $QA != no ] && { git status --porcelain src/css src/style.css src/template.html src/js/arayuz; git diff --name-only origin/main...HEAD -- src/css src/style.css src/template.html src/js/arayuz 2>/dev/null; } | grep -q .; then
  UIB=0
  timeout 900 python3 tools/hud.py > qa_out/hud.log 2>&1 && echo '✔ HUD: 7 ekranda kalıcı çakışma yok' || { grep -E 'kalıcı +[1-9]|dışarıda [1-9]|HATA|✘' qa_out/hud.log | head -6; UIB=1; }
  if ls "${KM_GORSEL:-$HOME/.cache/km-gorsel}"/masaustu/*.png >/dev/null 2>&1; then
    timeout 900 python3 tools/gorsel.py --ui > qa_out/gorsel_ui.log 2>&1 && echo '✔ görsel: arayüz referansta' || { grep -E '^✘' qa_out/gorsel_ui.log | head -6; UIB=1; }
  else echo '· görsel: arayüz referansı yok (değişiklikten önce: python3 tools/gorsel.py --ref)'; fi
  if [ $UIB = 1 ]; then
    if [ $GOK = 1 ]; then echo '⚠ arayüz kapısı bozuk ama --gorselok verildi (bilerek değişiklik); referansı yenile: gorsel.py --ref'
    else echo '✘ arayüz kapısı geçmedi: commit yapılmadı (qa_out/hud.log, qa_out/gorsel_ui.log; bilerek değiştirdiysen --gorselok)'; exit 1; fi
  fi
fi
# V6-16 görsel regresyon (uyarı, engellemez): referans varsa ve oyun kodu değiştiyse arketip siluetleri karşılaştırılır
GREF="${KM_GORSEL:-$HOME/.cache/km-gorsel}/beden/tolerans.json"
if [ $QA != no ] && [ -f "$GREF" ] && git status --porcelain src/js | grep -q .; then
  timeout 900 python3 tools/gorsel.py --beden > qa_out/gorsel.log 2>&1 && echo '✔ görsel: V6 siluetleri referansta' || { grep -E '^✘' qa_out/gorsel.log | head -6; echo '⚠ görsel: siluet değişti (qa_out/gorsel.log; bilerek ise: python3 tools/gorsel.py --ref --beden)'; }
fi
if [ $PERF = 1 ]; then timeout 600 python3 tools/perf.py 2>&1 | grep -E "✔|✘" ; [ ${PIPESTATUS[0]} = 0 ] || { echo "✘ 60 FPS şiarı: perf kapısı geçmedi, commit yapılmadı"; exit 1; }; fi
git add -A
git diff --cached --quiet && echo "· yeni değişiklik yok: daldaki commitler gönderiliyor" || git commit -q -m "$MSG

Co-Authored-By: ${KM_COAUTHOR:-Claude <noreply@anthropic.com>}${KM_SESSION:+
Claude-Session: $KM_SESSION}"
# Çoklu ajan: main başka oturumca ilerlediyse onu al ve yeniden derle (üretilen dosyalar çakışmaz; ayrıntı tools/sync.sh)
if [ "$MAIN" = 1 ]; then
  BEFORE=$(git rev-parse HEAD)
  bash tools/sync.sh
  # Validate the actual combined source, not the pre-sync branch alone.
  if [ "$BEFORE" != "$(git rev-parse HEAD)" ]; then
    python3 tools/build.py --verify --check
    python3 tools/kanca_gocu.py --kapi
    timeout 200 node --expose-gc tools/tests/eski_kayit1118.cjs
    timeout 200 node tools/tests/protected1118.cjs
    if [ "$QA" != no ]; then
      F=$([ "$QA" = quick ] && echo --quick || true)
      timeout 900 python3 tools/qa.py $F
    fi
    if [ "$PERF" = 1 ]; then timeout 600 python3 tools/perf.py; fi
  fi
fi
python3 tools/suffix_guard.py || { echo "✘ Merkezi sonek çakışması: yayın durdu"; exit 1; }
push_verified() {
  local target="$1" expected="$2" remote_sha
  for i in 1 2 3 4; do
    local track=()
    [ "$target" = "$BR" ] && track=(-u)
    if git push -q "${track[@]}" origin "HEAD:refs/heads/$target"; then
      remote_sha=$(git ls-remote --exit-code --refs origin "refs/heads/$target" | cut -f1)
      [ "$remote_sha" = "$expected" ] && return 0
      echo "Uzak $target başı değişti: yeniden doğrulama gerekiyor."; return 1
    fi
    [ "$i" -lt 4 ] && sleep $((2**i))
  done
  echo "Push başarısız: $target"; return 1
}
CANDIDATE=$(git rev-parse HEAD)
push_verified "$BR" "$CANDIDATE"
if [ "$MAIN" = 1 ]; then
  EXPECTED_BASE=$(git rev-parse origin/main)
  REMOTE_BASE=$(git ls-remote --exit-code --refs origin refs/heads/main | cut -f1)
  [ "$EXPECTED_BASE" = "$REMOTE_BASE" ] || { echo 'Main ilerledi; tekrar sync + test gerek.'; exit 1; }
  push_verified main "$CANDIDATE"
fi
git log --oneline -1
