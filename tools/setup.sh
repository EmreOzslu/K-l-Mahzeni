#!/usr/bin/env bash
# setup · bu klon için git ayarları (zararsız, tekrar çalıştırılabilir; sync.sh ve ship.sh kendiliğinden çağırır)
#   merge.regen   index.html gibi ÜRETİLEN dosyalar birleşirken "bizimkini tut" (çakışma çıkmaz); ardından yeniden derlenir
#   rerere        aynı çakışmayı ikinci kez çözdürmez
cd "$(dirname "$0")/.."
git config merge.regen.name "Üretilen dosya: bizimkini tut, sonra tools/build.py ile yeniden üret"
git config merge.regen.driver "true"
git config rerere.enabled true
git config pull.rebase false
echo "git ayarları tamam (merge.regen, rerere)"
