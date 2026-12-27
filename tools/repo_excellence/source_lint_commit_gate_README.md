# P7 exact-commit source correctness gate

`source_lint_commit_gate.cjs` compares only committed regular `src/js` files plus `tools/srcmap.py` from **explicit full Git commit SHAs**, not the current worktree. Each Git blob is checked byte-for-byte against its object ID. The source tree manifest gets its own SHA-256. Both snapshots use the same pinned ESLint 10.17.0 and Biome 2.6.12 implementations/rules. Both source maps must byte-match the reviewed analyzer checkout; an intentional source-map change requires separate review rather than silently changing coverage. The tracked numbered-module inventory must agree with the source map. Embedded data is consistently excluded. No source is executed except the reviewed Python inventory module; no runtime/game change.

Existing same-engine/file/rule/message diagnostics with unchanged line bytes and column are accepted even if the line number moves. Changed diagnostic lines are conservatively new; a newly added duplicate cannot be hidden by removing an earlier duplicate with the same rule/file signature. Full scan, no fatal parser errors, no skipped/truncated results, exact source map, and valid diagnostic locations are required. Engine findings are not unique bugs; this is a narrow correctness gate, not replacement for build and gameplay tests.

```sh
npm --prefix tools/repo_excellence/source_lint_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_lint_commit_gate_test.cjs
node tools/repo_excellence/source_lint_commit_gate.cjs --base "$(git rev-parse HEAD^)" --head "$(git rev-parse HEAD)" --out /tmp/ash-lint-commit-gate.json
```

Exit codes: 0 pass, 1 new findings, 2 invalid/incomplete snapshot or analyzer error. Reports are exclusive-create (no overwrite). The CI workflow candidate (not a separate workflow) fetches only exact base commit if absent; on PR it compares base tip against the checked-out synthetic merge commit. Push uses event `before`; new branch/manual fallback is first parent, explicitly reported in SHA fields. Use full Git history or make exact base commit available when shallow checkout cannot find it. Existing source analyzer installation must precede this step. The gate does not make external/network writes itself and the workflow must remain read-only.
