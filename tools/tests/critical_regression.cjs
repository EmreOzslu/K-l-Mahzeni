'use strict';
// Host-only regression gate. Every child uses synthetic data or static source;
// no real account, live endpoint, credentials, or browser is needed.
const { spawnSync } = require('node:child_process');
const { resolve } = require('node:path');
const root = resolve(__dirname, '../..');
const account = 'ops/cloudflare/account/';
const game = 'tools/tests/';
const suites = [
  account + 'auto-save-checks.mjs',
  account + 'restore-checks.mjs',
  account + 'canonical-status-checks.mjs',
  account + 'brorest-recovery-checks.mjs',
  account + 'loadout-confirmation-checks.mjs',
  account + 'forge-quote-checks.mjs',
  account + 'gear-slot-visuals-checks.mjs',
  game + 'kayit_donemi423.cjs',
  game + 'sinif278.cjs',
  game + 'settings_search26.cjs',
  game + 'settings_ux26.cjs',
  game + 'forge_appraisal786.cjs',
  game + 'build958.cjs',
  game + 'kalite1112.cjs',
  game + 'kat_sirasi950.cjs',
  game + 'hud950.cjs',
  game + 'ozellik964.cjs',
  game + 'ses965.cjs',
  game + 'settings_roundtrip_polish.cjs',
  game + 'item_integrity977.cjs',
  game + 'polish_lifecycle.cjs',
  game + 'perf45_measure.cjs',
  game + 'perf45_search120.cjs',
  game + 'asset_pressure.cjs',
  game + 'gorsel744.cjs',
  game + 'asset_ownership.cjs',
  game + 'perf45_sim_auto.cjs',
  game + 'perf45_flow_cache.cjs',
  game + 'perf45_audio_queue.cjs',
  game + 'perf45_menu_background.cjs',
  game + 'pol45_combat_transition.cjs',
  game + 'pol45_session.cjs',
  game + 'pol45_world.cjs',
  game + 'pol46_audio.cjs',
  game + 'pol46_combat_feedback.cjs',
  game + 'boss-bars.cjs',
  game + 'combat_atlas787.cjs',
  game + 'pol46_world.cjs',
  game + 'pol47_assets.cjs',
  game + 'pol47_visual_lifecycle.cjs',
  game + 'pol47_forge960.cjs',
  game + 'pol47_world.cjs',
  account + 'glb-bounds-checks.mjs',
  game + 'pol47_perf952.cjs',
  game + 'hud_memo498.cjs',
  account + 'rank-forecast.test.mjs',
  game + 'pol48_pose_sampling.cjs',
  game + 'pol48_asset_fps.cjs',
  game + 'pol48_world.cjs',
  game + 'pol48_iconperf.cjs',
  game + 'pol49_shader_scan.cjs',
  game + 'pol49_enemy.cjs',
  game + 'fps_light_color0230.cjs',
  game + 'fps_bolt_geometry0300.cjs',
  game + 'pol49_affixperf.cjs',
  game + 'v10_c1_device_report.cjs',
  game + 'v10_projectile1053.cjs',
  account + 'v10-c4-save-conflict-checks.mjs',
  account + 'economy1054.test.mjs',
  account + 'weekly1055.test.mjs',
  account + 'v10-c5-routes.test.mjs',
  account + 'character1056.test.mjs',
  account + 'generation_guard1057.test.mjs',
  game + 'crit_nested_on.cjs',
  game + 'v10_c9_switches.cjs',
];
if (new Set(suites).size !== suites.length) throw new Error('Duplicate critical regression suite');
// Do not forward tokens, authentication variables, or arbitrary NODE_OPTIONS.
const safeEnv = { TZ: 'UTC', NODE_ENV: 'test' };
for (const key of ['PATH','HOME','USERPROFILE','SystemRoot','TMP','TEMP','TMPDIR']) {
  if (process.env[key] !== undefined) safeEnv[key] = process.env[key];
}
const start = Date.now();
for (const suite of suites) {
  console.log(`\n[critical] ${suite}`);
  const result = spawnSync(process.execPath, [resolve(root, suite)], {
    cwd: root, stdio: 'inherit', env: safeEnv, timeout: 15000, killSignal: 'SIGKILL',
  });
  if (result.error || result.status !== 0) {
    console.error(`[critical] FAILED ${suite}: ${result.error?.message || result.signal || `exit ${result.status}`}`);
    process.exit(1);
  }
}
console.log(`\n[critical] ${suites.length}/${suites.length} host suites passed (${Date.now()-start} ms).`);
