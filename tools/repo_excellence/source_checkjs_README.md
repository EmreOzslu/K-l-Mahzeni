# P8 TypeScript checkJs pilot (B51)

Pinned real TypeScript 5.9.3 checks actual six standalone service/game patch ESM modules under `ops/cloudflare/account`: `cache-policy`, `health-notice`, `notice-priority`, `target-resistance`, `bulk-sale-guard`, `floor2-routes`. This is a developer-only scope, not a migration of the concatenated game or D1/weekly server.

```sh
npm --prefix tools/repo_excellence/source_type_tools ci --ignore-scripts --no-audit --no-fund
node --test tools/repo_excellence/source_checkjs_test.cjs
node tools/repo_excellence/source_checkjs.cjs --out /tmp/ash-checkjs.json
```

Strict `checkJs`, `allowJs`, `noEmit`, `skipLibCheck:false`, ES2022/DOM, NodeNext. No blanket any, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck` or weakened strict flags. No automatic addition of ambient package types. Six actual original files yielded 31 TS7006 (implicit parameter typing) diagnostics. Six files with 16 explicit virtual JSDoc contracts yielded zero strict diagnostics, and comment-stripped emitted JS was byte-identical for all six. Source files remain untouched, including functions copied into game patches by `toString()`. Contract anchors are unique, newly introduced module imports/references or TypeScript suppression comments fail closed, and each original source SHA-256 is recorded. The independent tests exercise the actual modules, positive/negative typed call sites, an implementation type regression, changed anchors and native Worker cache behavior. Additional native notice queue, route and 32-state HUD checks were run successfully.

Limitations: The virtual annotations describe supported caller types, not newly enforced runtime validation. The compiler sees embedded generated game code as strings. D1/weekly contracts, global browser game modules and dynamic state are **not** considered covered. This is a scoped checkJs adoption, not complete project-wide type safety. No game code/generated assets/deployed endpoint changes.
