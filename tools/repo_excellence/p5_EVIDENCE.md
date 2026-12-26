# Repository Excellence 200 · P5 verification

Exact source baseline: `4b5c78fe9ffe306b6a71cd92373797b991c50f56`. Local independent copies; no game source modifications, no real account, no live/staging network writes.

## E94 — Partial: native listener census
Command: `KM_CHROMIUM=/path/to/chromium python3 tools/repo_excellence/p5_listener_lifecycle.py`.
Real Chromium native EventTarget plus CDP DOMDebugger.getEventListeners; actual account/audio-wake.js. Audio context state deliberately synthetic (not hardware). Subtract preexisting Playwright instrumentation listener count.
128 sequential context swaps; 2,688 auWake calls; old 127 each zero retained statechange listeners, current exactly one, none after detach. Dispatch old contexts: zero stale resume calls. 32 simulated pagehide/pageshow pairs: exactly one save each. Each of eight window event kinds plus document visibilitychange registered exactly once; counts unchanged after repeat lifecycle; zero page errors. This is a scoped listener audit, not a full-game heap/resource leak audit.

## H145 — Extended scoped: acknowledgement ordering and retained draft protection
Command: `node --test tools/repo_excellence/p5_save_ack.test.mjs`.
Actual account/client.mjs, intentionally synthetic fetch transport and in-memory storage. 3/3 tests passed, including both orders of two same-revision pagehide requests; late stale ACK never clears different newer exact serialized bytes, ACK for current exact bytes clears it. Wrong account response, incorrect revision and HTTP500 retain pending data; confirmed server read with exact matching data/revision reconciles without extra PUT. bfcache pagehide and mismatched creation identity never send, stale server revision does not overwrite newer remote. No two-device, real-network, or full canonical save service claim. P1/P2 cover separate real local Worker server checks.

## E89 — Actual reproducibility gap, not passed
Existing deterministic browser replay harness, unmodified. Chromium headless SwiftShader, loopback local exact emitted `index.html` and assets; all external network and WebSocket routes blocked by existing harness.
Command: `KM_CHROMIUM=/path/to/chrome-headless-shell python3 tools/tests/v10_c2_replay.py --clocked --hero cadi --seed 85401 --record /tmp/new-cadi-replay.json`.
Host trace validation PASS. Two fresh browser contexts entered actual Witch floor 1 and drained native decor work with no gameplay state changes. Fixed synthetic startup epoch, second run 3-second delay. Both terminal OK and same RNG count at first differing checkpoint:
- Checkpoint 69, action 4, frame 68, RNG 4138 each.
- Expected digest `d6ff6c7c0897133762454412d9bfcd4dc8b6a05c2d804d9ff40141dd91ad0e58`.
- Actual digest `ff2c5823dd57de0a317366e50fded67eaefaaf13914c710f42b65ebf70a53661`.
- 123 checkpoints in first run; terminal OK; frame 120 RNG 13004, digest `d018f535e89138194103bf87a0b3289ff1490a3e1640b18c9071edf1dd909818`.
Harness correctly returned failure and did not create record. No gameplay crash claimed. The existing checkpoint digest does not identify which field differs; field-level diagnostic needed before attributing cause. Native replay cannot be marked complete, and no minimization claim is made.

Field-level diagnostic added: `KM_CHROMIUM=/path/to/chrome-headless-shell python3 tools/repo_excellence/p5_replay_diagnose.py`. The utility uses the unchanged C2 native replay runner and retains synthetic raw checkpoint states in local process memory, comparing field paths at the first mismatch. It uses the same seed and 0/3000 ms delay. Observed second pair: 123/123 checkpoints, first_divergence:null, exit 0. Therefore the initial failure is intermittent, and the second pair cannot attribute a field or establish determinism. Both outcomes are recorded; E89 remains partial. The original first divergent action/frame is a localization, not a minimized independent failure trace.

A separate proposed native synthetic VM direct-hit fixture returned zero damage against the newly spawned fixture enemy, and was not accepted as evidence of a gameplay regression or delivered as a passing test. E93 therefore receives no new completion claim from P5.
