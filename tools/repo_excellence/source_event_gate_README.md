# P9 critical ON contract gate (B52/B53 scoped)

Read-only developer gate on 18 reviewed critical literal event families, including combat, skill, floor/zone and panel. `source_event_gate.cjs` consumes the P5 AST inventory, checks exact dispatch method/arity/source file/count against the native emitter registry, verifies native dispatch capacities, rejects newly unowned critical listeners, same-event duplicate literal IDs (including within one file), and used required argument positions the emitter does not supply. Existing 3 legacy missing IDs are scoped to their exact event/file allowance. The two existing dynamic event name calls and 34 non-inline callback bodies remain unresolved; no claim that all runtime listeners are typed. Static restrictions are intentionally conservative; contract changes require explicit review.

```sh
npm --prefix tools/repo_excellence/source_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_event_gate_test.cjs
node tools/repo_excellence/source_event_gate.cjs --out /tmp/ash-event-gate.json
```

Actual baseline: 24 event names, 25 dispatch sites, 564 listeners; 18 critical event types / 19 dispatch sites, 12 actual native wrapper statements loaded into VM with source hashes. 0 static gate issues. Eight tests execute original ON object and native wrapper statements in isolation with deterministic base-function stubs, checking event ordering, identity, cancellation, successful vs failed/throwing branches, null and omitted arguments. Negative AST fixtures reject changed arity, duplicate owner, missing required arguments and new unowned listener. This is not full gameplay or physical-device testing; stubs do not verify real combat base function effects or all 564 callback side effects.

Actual event semantics deliberately preserved:
- `hit` only after positive returned damage; its optional options object is raw wrapper argument (may be undefined/null). `preHit` receives mutable multiplier/crit/nocrit/add control, with nested source flags owned by the original wrapper.
- `hurt` reduction can cancel the base invocation; attacker can be null; element/kind stay opaque. `hurtSon` reports HP+shield delta; zero or negative is not prohibited by this check.
- `kill` requires the original alive-to-dead transition. `skill` emits only for truthy success. `postSkill` is conditional on at least one `preSkill` handler; currently there are 8 preSkill handlers. On throwing base it emits with undefined result in finally. The generic core comment says every attempt but no-pre-listener fast path skips it; reported as existing conditional behavior, not silently corrected.
- `bolgeOnce` before base, `bolge` after base; first old zone can be null. `floor` follows wrapper return; seed may be undefined, and a guest request is NOT proof of floor arrival. `preFloor` and `katTohum` can provide the redirected floor and seed.
- `cost`/`die` first-result semantics distinguish false and undefined; `roll` requires actual positive roll activation; `enemies` only emits during play; `panel` emits after render.

Payload checks run only in developer VM fixtures, not in production game frames. Runtime input types beyond reviewed positions and observed branches are not guaranteed. No production source, saves, network or deployment mutation; no FPS claim.
