# Jet — agent delivery acceleration (local pilot)

Ten bounded capabilities, layered on existing Ashbelow gates. **No global publisher activation, no automatic deployment, no skipping release tests.** A cache hit avoids a repeated generated build, not arbitrary changed-module compilation; the artifact promotion is to a verified local destination, not Cloudflare or Android. Remote publication is still through the existing authorized publisher and CI. No measured 50× overall speedup claim.

| Goal | Entry point |
|---|---|
| Central publishing admission | `python tools/jet/queue_gate.py admission --queue /path/to/queue.json` (existing serial_queue evidence, one ready exact candidate, recheck immediately before push) |
| Content-addressed generated build | `python tools/jet/build_once.py --cache /tmp/km-jet-cache build` |
| Shared Git checkout / new task | `python tools/jet/station.py worktree jet/task-name --parent /path/to/workspaces` |
| Bounded agent context | `python tools/jet/context_pack.py src/js/cekirdek/01_util.js --symbol clamp --budget 6000` |
| Impact-aware local development tests | `python tools/jet/impact_plan.py --path src/js/cekirdek/01_util.js --graph` |
| Build-once verified artifact copy | `python tools/jet/build_once.py --cache /tmp/km-jet-cache promote /tmp/km-jet-output` (destination must not exist) |
| Production overlay contract | `python tools/jet/overlay_gate.py` (real patcher in temp directory, no publish) |
| Seeded failure handoff | `python tools/jet/failure_handoff.py /path/to/runner-report.json` |
| Per-agent ownership | `python tools/jet/queue_gate.py ownership origin/dot/task --agent codex` |
| One-command delivery | `KM_CLAIM=YOUR_CLAIM python tools/jet/station.py deliver 'Task message'` (plan only by default; `--execute` delegates to existing full `ship.sh`, `--main` additionally requires `KM_PUBLISH_MAIN=1`) |

Use a clean worktree on exact current main before developing; reserve paths with existing `tools/agent.py`; after advancing main regenerate and verify the exact combined candidate. Local worktree objects are shared; separate app build products are still needed. Test plan is advisory only; queue admission is read-only and refuses stale leases. Do not treat any cache receipt as external authorization. Actual web/APK release verification remains in existing CI and deployment tooling. Do not push generated worktree changes not owned by your claim.

Fast local fixtures: `PYTHONDONTWRITEBYTECODE=1 python -m unittest discover -s tools/jet -p 'test_*.py'`.
