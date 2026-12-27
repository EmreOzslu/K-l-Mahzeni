# P14 weekly leaderboard integrity (B154 scoped)

Actual `createV10C5Routes`, native `weekly1055` and real in-memory SQLite using only fabricated identities/context and server-clock fixture. Seven LIMIT prefixes over tied scores: deterministic score descending, finish time ascending, account ID last (private tie-break never projected to viewer). Current UTC week only, nine exact receipt replays, no rewards, formula-only marking, five malformed query variants and unauthenticated requests rejected. Existing UPDATE/DELETE history controls reject four direct mutations. This is not proof of gameplay or advanced anti-cheat; no live requests/records or deployed D1 changes.

```sh
node --test tools/repo_excellence/weekly_board_integrity_test.cjs
node tools/repo_excellence/weekly_board_integrity.cjs --out /tmp/ash-weekly-integrity.json
```

Privileged/local DB advisory: with SQLite `recursive_triggers=OFF` (fixture explicitly tests this), existing DELETE history triggers may not see the implicit deletion by `INSERT OR REPLACE`. Five isolated valid-formula replacement probes (same week, global attempt ID and cross-week request collisions) can mutate original rows in baseline. Each probe uses a savepoint and rolls back exactly. The native Worker only uses guarded ordinary INSERT; this is **not** a demonstrated remote attack or claim about live D1 settings. Proposed additive migration (separate staged candidate only) adds two BEFORE INSERT uniqueness collision guards. On a fresh SQLite DB, five replacement mutations become five rejections; all board outputs match. On pre-existing synthetic 8-attempt/8-result DB, applying migration twice preserves row bytes and schema after first apply, `integrity_check=ok`, and all eight existing native HTTP finish receipts replay identically; next week valid writes still work. Existing native weekly suite 5/5 passed against candidate including shared-file 8-way concurrent reserve/finish/replay races. No production migration authorized or executed.

Optional staging check for an independently reviewed candidate SQL (not part of required runtime schema):

```sh
ASH_WEEKLY_CANDIDATE=/absolute/path/to/staged-weekly1055.sql node --test tools/repo_excellence/weekly_board_integrity_test.cjs
node tools/repo_excellence/weekly_board_integrity.cjs --candidate /absolute/path/to/staged-weekly1055.sql --out /tmp/ash-weekly-candidate.json
```

The candidate test is intentionally skipped without an explicitly provided candidate; the two base checks always run. Current B154 is scoped; it does not establish verified gameplay, anti-cheat, real account eligibility or physical device behavior.
