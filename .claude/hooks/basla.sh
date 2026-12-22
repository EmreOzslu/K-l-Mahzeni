#!/usr/bin/env bash
# SessionStart: oturuma kısa bağlam verir (ağ yok, < 1 sn).
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
# Test araçları (qa/perf/hud) Python Playwright ister; tarayıcı /opt/pw-browsers'ta hazır. Eksikse arka planda kur.
if ! python3 -c "import playwright" 2>/dev/null; then
  V=$(node -e "try{console.log(require('playwright/package.json').version)}catch(e){}" 2>/dev/null); V=${V:+==$V}
  (pip install -q "playwright$V" >/dev/null 2>&1 &); echo "Playwright (Python) arka planda kuruluyor; qa/perf birkaç saniyede hazır."
fi
git config --get merge.regen.driver >/dev/null || bash tools/setup.sh >/dev/null 2>&1
echo "Kül Mahzeni · dal: $(git branch --show-current 2>/dev/null) · son commit: $(git log -1 --format='%h %s' 2>/dev/null | cut -c1-90)"
echo "Başlangıç: CLAUDE.md · Görev kodu varsa: python3 tools/plan.py bak KOD"
exit 0
