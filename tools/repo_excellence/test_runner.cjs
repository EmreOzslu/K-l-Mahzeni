#!/usr/bin/env node
'use strict';
// Explicit, audited local-only suite registry. This runner never downloads
// tools, accepts arbitrary commands, or starts a live login/load test.
const fs=require('node:fs'), path=require('node:path'), cp=require('node:child_process');
const root=path.resolve(__dirname,'../..');
const A='ops/cloudflare/account/',T='tools/tests/',R='tools/repo_excellence/';
const suite=(id,file,tags,mode='host',timeout=120000,args=[])=>Object.freeze({id,file,tags:Object.freeze(tags),mode,timeout,args:Object.freeze(args)});
const suites=Object.freeze([
 suite('R200-test-runner',R+'test_runner.test.cjs',['harness','quick']),
 suite('R200-save-properties',R+'save_properties.test.mjs',['save','schema','privacy','replay','quick']),
 suite('R200-save-migration-backup',R+'save_migration_backup.test.mjs',['save','migration','db','quick']),
 suite('R200-critical',T+'critical_regression.cjs',['critical','regression'],'host',1200000),
 suite('R200-class-lock',T+'sinif278.cjs',['class','combat','quick']),
 suite('R200-item-integrity',T+'item_integrity977.cjs',['loot','inventory','quick']),
 suite('R200-projectile',T+'v10_projectile1053.cjs',['combat','projectile','quick']),
 suite('R200-life',T+'polish_lifecycle.cjs',['lifecycle','quick']),
 suite('R200-settings',T+'settings_roundtrip_polish.cjs',['ui','settings','quick']),
 suite('R200-save-auto',A+'auto-save-checks.mjs',['save','lifecycle','quick']),
 suite('R200-save-restore',A+'restore-checks.mjs',['save','migration','quick']),
 suite('R200-save-status',A+'canonical-status-checks.mjs',['save','canonical','quick']),
 suite('R200-save-conflict',A+'v10-c4-save-conflict-checks.mjs',['save','privacy','replay','quick']),
 suite('R200-save-scope',A+'scope-checks.mjs',['save','privacy','quick']),
 suite('R200-save-runtime',A+'v10-p45-save-runtime.test.mjs',['save','canonical'],'browser',300000),
 suite('R200-save-old',T+'eski_kayit1118.cjs',['migration','legacy'],'synthetic-game',300000),
 suite('R200-economy',A+'economy1054.test.mjs',['economy','idempotency','db'],'host',180000),
 suite('R200-weekly',A+'weekly1055.test.mjs',['leaderboard','idempotency','db'],'host',180000),
 suite('R200-character',A+'character1056.test.mjs',['character','db','save']),
 suite('R200-generation',A+'generation_guard1057.test.mjs',['character','db','save']),
 suite('R200-routes',A+'v10-c5-routes.test.mjs',['api','economy','privacy']),
 suite('R200-local-d1',A+'v10-d1-local.test.mjs',['db','api'],'host',300000),
 suite('R200-online-sync',A+'online-sync-checks.mjs',['network','party','quick']),
 suite('R200-brorest-recovery',A+'brorest-recovery-checks.mjs',['network','party','quick']),
 suite('R200-floor-order',T+'kat_sirasi950.cjs',['floor','quick']),
 suite('R200-input-life', 'tools/test_input_lifecycle.cjs',['input','lifecycle','quick']),
 suite('R200-mqtt-wire',R+'p4_mqtt_wire.test.cjs',['network','replay','quick']),
 suite('R200-save-ack',R+'p5_save_ack.test.mjs',['save','replay','quick']),
 suite('R200-claim-scope',R+'test_coordination.py',['coordination','quality']),
 suite('R200-merge-candidate',R+'test_merge_candidate.py',['coordination','quality']),
 suite('R200-serial-queue',R+'test_queue_policy_bisect.py',['coordination','quality']),
 suite('R200-android-attestation',R+'test_android_attestation.py',['android','quality']),
 suite('R200-security-history',R+'test_history_secret_evidence.py',['security','quality']),
 suite('R200-dependency-inventory',R+'test_dependency_inventory.py',['security','quality']),
 suite('R200-dependency-scan',R+'test_dependency_scan_evidence.py',['security','quality']),
 suite('R200-ktx-fixtures',R+'assets_ktx2_test.py',['assets','quality']),
 suite('R200-normal-audit',R+'assets_normal_audit_test.py',['assets','quality']),
 suite('R200-phase-profile',R+'perf_phase_profile_test.py',['performance','quality']),
 suite('R200-natural-gate',R+'perf_natural10_v2_gate_test.py',['floor','quality']),
 suite('R200-natural-route',R+'perf_natural_well_test.py',['floor','quality']),
 suite('R200-combat-idempotency',R+'p7_combat_idempotency.cjs',['combat','quality','quick']),
 suite('R200-loot-roll-idempotency',R+'p7_loot_roll_idempotency.cjs',['loot','quality','quick']),
 suite('R200-pickup-idempotency',R+'p7_pickup_idempotency.cjs',['loot','quality','quick']),
 suite('R200-doc-link-inventory',R+'test_docs_inventory_links.py',['docs','quality']),
 suite('R200-workflow-matrix',R+'workflow_matrix_shell_test.py',['security','quality']),
 suite('R200-branch-inventory',R+'test_branch_full_inventory.py',['coordination','quality']),
 suite('R200-bitmap-fixtures',R+'assets_bitmap_decode_test.py',['assets','quality']),
 suite('R200-fence-fixtures',R+'perf_fence_probe_test.cjs',['performance','quality']),
 suite('R200-event-gate',R+'source_event_gate_test.cjs',['combat','quality','quick']),
 suite('R200-codeql-evidence',R+'test_codeql_local_evidence.py',['security','quality']),
 suite('R200-kiyamet-meshopt',R+'assets_kiyamet_meshopt_test.py',['assets','quality']),
 suite('R200-late-program',R+'perf_late_program_test.cjs',['performance','quality']),
 suite('R200-workflow-integrity',R+'test_workflow_integrity_contract.py',['coordination','quality']),
 suite('R200-settings-boot',R+'source_settings_boot_guard_test.cjs',['settings','quality','quick']),
 suite('R200-settings-security',R+'source_settings_boot_security_test.cjs',['security','settings','quality','quick']),
 suite('R200-rig-contract',R+'assets_rig_contract_test.cjs',['assets','quality']),
 suite('R200-readme-url-contract',R+'test_readme_live_contract.py',['docs','quality']),
 suite('R200-retry-quarantine',R+'test_retry_quarantine.py',['quality','harness']),
 suite('R200-motion-contact',R+'assets_motion_contact_test.cjs',['assets','quality']),
 suite('R200-floor-topology',R+'floor_topology_native_test.cjs',['floor','quality']),
 suite('R200-authored-floor',R+'floor_topology_authored_test.cjs',['floor','quality']),
 suite('R200-toolchain',R+'test_toolchain_contract.py',['quality','harness']),
 suite('R200-decision-index',R+'test_decision_source_index.py',['docs','quality']),
 suite('R200-measurement-index',R+'test_measurement_index.py',['quality','harness']),
 suite('R200-beta-overlay',A+'firebase-checks.mjs',['quality','release','regression']),
 suite('R200-particle-range-overlay',A+'particle-range-checks.cjs',['quality','performance','release']),
 suite('R200-motion-retention',R+'assets_motion_retention_test.cjs',['assets','quality']),
 suite('R200-save-legacy-native',R+'save_legacy_native_test.cjs',['save','quality']),
 suite('R200-artifact-retention',R+'test_artifact_retention_audit.py',['quality','release']),
 suite('R200-artifact-inventory',R+'test_artifact_metadata_inventory.py',['quality','release']),
 suite('R200-tele-mutation',R+'p12_tele_mutation.cjs',['combat','quality','quick']),
 suite('R200-tooltip-lifecycle',R+'p13_tooltip_lifecycle.cjs',['ui','quality','quick']),
 suite('R200-atlas-contract',R+'assets_atlas_test.py',['assets','quality']),
 suite('R200-qa-replay-card',R+'test_qa_replay_card.py',['quality','replay']),
 suite('R200-weekly-board-integrity',R+'weekly_board_integrity_test.cjs',['leaderboard','quality']),
 suite('R200-renovate-evidence',R+'test_renovate_extract_evidence.py',['quality','security']),
 suite('R200-party-browser',T+'v10_c7_party_web.py',['party','network'],'browser',360000),
 suite('R200-mobile-browser','tools/qa_mobile_first.py',['mobile','ui'],'browser',900000),
 suite('R200-class-browser',T+'class_creator_web.py',['class','ui'],'browser',180000),
 suite('R200-floor-browser',T+'kat_sirasi950_web.py',['floor'],'browser',240000),
 suite('R200-browser-matrix',R+'test_browser_matrix.py',['ui','class','matrix'],'browser',900000),
]);
function validSeed(x){return /^\d{1,10}$/.test(String(x))&&Number(x)<=0xffffffff;}
function parse(argv){
 const opts={ids:[],tags:[],seed:'314159',list:false,browser:false,report:null,help:false};
 for(let i=0;i<argv.length;i++){
  const a=argv[i];
  if(a==='--list')opts.list=true;
  else if(a==='--help'||a==='-h')opts.help=true;
  else if(a==='--include-browser')opts.browser=true;
  else if(['--suite','--tag','--seed','--report'].includes(a)){
    const v=argv[++i];if(!v||v.startsWith('--'))throw Error('Eksik değer: '+a);
    if(a==='--suite')opts.ids.push(v);
    else if(a==='--tag')opts.tags.push(v);
    else if(a==='--seed')opts.seed=v;
    else opts.report=v;
  }else throw Error('Bilinmeyen parametre: '+a);
 }
 if(!validSeed(opts.seed))throw Error('Seed uint32 olmalı');
 return opts;
}
function select(opts,registry=suites){
 for(const id of opts.ids)if(!registry.some(s=>s.id===id))throw Error('Bilinmeyen test: '+id);
 for(const tag of opts.tags)if(!registry.some(s=>s.tags.includes(tag)))throw Error('Bilinmeyen etiket: '+tag);
 let selected=registry.filter(s=>opts.ids.length||opts.tags.length?opts.ids.includes(s.id)||opts.tags.some(t=>s.tags.includes(t)):opts.list||s.tags.includes('quick'));
 if(!opts.browser&&!opts.list){
  if(opts.ids.some(id=>registry.find(s=>s.id===id).mode==='browser'))throw Error('Tarayıcı için --include-browser gerekir');
  selected=selected.filter(s=>s.mode!=='browser');
 }
 if(!selected.length)throw Error('Seçilen kapsam boş');
 return selected;
}
function safeEnv(seed,source=process.env){
 const env={TZ:'UTC',NODE_ENV:'test',KM_TOHUM:String(seed),KM_TARIH:'2026-12-24',PYTHONDONTWRITEBYTECODE:'1'};
 for(const k of ['PATH','HOME','USERPROFILE','SystemRoot','TMP','TEMP','TMPDIR','PLAYWRIGHT_BROWSERS_PATH','KM_CHROMIUM','KM_CHROME','CHROME_PATH','KM_D1_DEPS','DISPLAY'])
   if(source[k]!==undefined)env[k]=String(source[k]);
 return env;
}
function command(s){
 if(s.file.endsWith('.py'))return ['python3',[s.file,...s.args]];
 if(s.file.endsWith('.test.cjs')||s.file.endsWith('.test.mjs'))return [process.execPath,['--test',s.file,...s.args]];
 return [process.execPath,[s.file,...s.args]];
}
// Report only a bounded diagnostic tail; keep synthetic tests' logs local,
// redact common accidental credential/email patterns, never upload automatically.
function diagnostic(out){
 return String(out||'').replace(/(authorization|cookie|token|password|secret|api[_-]?key)\s*[:=]\s*[^,\r\n ]+/gi,'$1=[redacted]')
 .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,'[redacted-email]')
 .replace(/https?:\/\/[^\s"']+/gi,'[url]').slice(-2400);
}
function runSuite(s,opts,execute=cp.spawnSync){
 const started=Date.now(),[exe,args]=command(s);
 const replay=`node tools/repo_excellence/test_runner.cjs --suite ${s.id} --seed ${opts.seed}${s.mode==='browser'?' --include-browser':''}`;
 if(!fs.existsSync(path.join(root,s.file)))return {id:s.id,mode:s.mode,tags:s.tags,status:'failed',ms:0,reason:'suite_missing',replay};
 let r;
 try{r=execute(exe,args,{cwd:root,env:safeEnv(opts.seed),encoding:'utf8',timeout:s.timeout,maxBuffer:4*1024*1024,killSignal:'SIGKILL'});}
 catch(e){r={error:e,status:null};}
 const passed=r.status===0&&!r.error;
 const result={id:s.id,mode:s.mode,tags:s.tags,status:passed?'passed':'failed',ms:Date.now()-started,exit:r.status??null,replay};
 if(!passed){result.reason=r.error?.code||r.signal||'nonzero_exit';result.diagnostic=diagnostic((r.stdout||'')+'\n'+(r.stderr||'')+'\n'+(r.error?.message||''));}
 return result;
}
function sourceState(exec=cp.spawnSync,repo=root){
 const args={cwd:repo,encoding:'utf8',timeout:30000,maxBuffer:4*1024*1024};
 let rev,st;
 try{rev=exec('git',['rev-parse','HEAD'],args);st=exec('git',['status','--porcelain=v1','-z','--untracked-files=all'],args);}
 catch(_){return {commit:null,clean:false};}
 const commit=rev?.status===0&&!rev.error&&/^[a-f0-9]{40}$/.test(String(rev.stdout).trim())?String(rev.stdout).trim():null;
 return {commit,clean:!!commit&&st?.status===0&&!st.error&&typeof st.stdout==='string'&&st.stdout.length===0};
}
function main(argv){
 const opts=parse(argv);
 if(opts.help){console.log('node tools/repo_excellence/test_runner.cjs [--list] [--suite ID] [--tag ETIKET] [--seed UINT32] [--include-browser] [--report /local/report.json]');return 0;}
 if(new Set(suites.map(s=>s.id)).size!==suites.length)throw Error('Tekrarlanan test ID');
 const selected=select(opts);
 if(opts.list){for(const s of selected)console.log([s.id,s.mode,s.tags.join(','),s.file].join('\t'));return 0;}
 const before=sourceState(),commit=before.commit;
 const started=new Date().toISOString(),results=[];
 for(const s of selected){
   const result=runSuite(s,opts);results.push(result);
   console.log(`${result.status==='passed'?'PASS':'FAIL'} ${s.id} · ${result.mode} · ${result.ms} ms`);
   if(result.status==='failed')console.error(result.reason+'\n'+(result.diagnostic||'')+'\nTekrar: '+result.replay);
 }
 const passed=results.filter(x=>x.status==='passed').length;
 const after=sourceState(),worktree_clean=before.clean&&after.clean&&before.commit===after.commit;
 const report={schema:1,commit,worktree_clean,commit_after:after.commit,started,seed:Number(opts.seed),scope:'local synthetic; browser != physical device',passed,failed:results.length-passed,results};
 if(opts.report){fs.writeFileSync(opts.report,JSON.stringify(report,null,2)+'\n',{mode:0o600,flag:'w'});}
 console.log(JSON.stringify({passed,failed:report.failed,seed:report.seed,commit,worktree_clean,report:!!opts.report}));
 return Number(report.failed>0);
}
module.exports={suites,parse,select,safeEnv,diagnostic,command,runSuite,sourceState,main};
if(require.main===module){try{process.exitCode=main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=2;}}
