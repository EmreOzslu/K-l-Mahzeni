#!/usr/bin/env bash
# SessionStart: oturuma kısa bağlam verir (ağ yok, < 1 sn).
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
echo "Kül Mahzeni · dal: $(git branch --show-current 2>/dev/null) · son commit: $(git log -1 --format='%h %s' 2>/dev/null | cut -c1-90)"
echo "Kurallar: docs/AGENT_QUICK.md (yalnız onu oku). Uzmanlar: /teknik /gorsel /arayuz. Koruma kancası: .claude/hooks/koru.py"
echo "Sıradaki işler:"; python3 tools/plan.py siradaki -n 3 2>/dev/null | grep -E '^[A-Z][0-9]' | cut -c1-110
exit 0
