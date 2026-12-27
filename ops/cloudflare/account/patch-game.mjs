import {patchAshCatalogLooks1200} from './ashcatalog/ashcatalog-looks.mjs';
import {patchAshLayoutCommon} from './ashlayout-common.mjs';
import {patchAshLayoutWell} from './ashlayout-well.mjs';
import {patchAshLayoutClass} from './ashlayout-class.mjs';
import {patchAshRigBeta} from './ashrig-bundle.mjs';
import {patchGreatswordImpact098} from './greatsword-impact-098.mjs';
import {patchDescentNine} from './descent-nine.mjs';
import {patchDescentMastery} from './descent-mastery.mjs';
import {patchBestiaryPortraits} from './bestiary-portfolio.mjs';
import {patchAscensionArt} from './ascension-art-portfolio.mjs';
import {patchOffscreenAudio6043} from './offscreen-audio-6043b.mjs';
import {patchCorridorFinisher13} from './corridor-finisher-6013.mjs';
import {patchTruthfulLoot6050} from './loot-copy-6050a.mjs';
import {patchNoticePriority046} from './notice-priority.mjs';
import {patchGamepadNeutral045} from './gamepad-neutral.mjs';
import {patchWellLockHelp044} from './well-lock-help.mjs';
import {patchCoveredFirstFrame043} from './loading-first-frame.mjs';
import {patchRemoteSkillIdentity041} from './remote-skill-identity.mjs';
import {patchPartyReadiness040} from './party-readiness.mjs';
import {patchForgeLesson035} from './forge-lesson.mjs';
import {patchLoadoutConfirmation033} from './loadout-confirmation.mjs';
import {patchForgeQuote032} from './forge-quote.mjs';
import {patchGearSlotVisuals031} from './gear-slot-visuals.mjs';
import {patchGearArchetypes030} from './gear-archetypes.mjs';
import {patchBossIdentity028} from './boss-identity.mjs';
import {patchTierTactics026} from './tier-tactics.mjs';
import {patchCheckpointFive025} from './checkpoint-five.mjs';
import {patchVerticalLink024} from './vertical-link.mjs';
import {patchTrapLesson023} from './trap-lesson.mjs';
import {patchFloor2Routes022} from './floor2-routes.mjs';
import {patchThyraContact021} from './thyra-contact.mjs';
import {patchDeathRecap020} from './death-recap.mjs';
import {patchRestSafety019} from './rest-safety.mjs';
import {patchBossGate018} from './boss-gate.mjs';
import {patchBossPhase017} from './boss-phase.mjs';
import {patchHaskRhythm016} from './hask-rhythm.mjs';
import {patchRangedSight015} from './ranged-sight.mjs';
import {patchHeavyLanes014} from './heavy-lanes.mjs';
import {patchEliteGuard013} from './elite-guard.mjs';
import {patchDangerFootprint012} from './danger-footprint.mjs';
import {patchPackRoles011} from './pack-roles.mjs';
import {patchStarterRhythm010} from './starter-rhythm.mjs';
import {patchTargetResistance009} from './target-resistance.mjs';
import {patchInputIntent008} from './input-intent.mjs';
import {patchSkillEconomy007} from './skill-economy.mjs';
import {patchShieldLane006} from './shield-lane.mjs';
import {patchChainTarget005} from './chain-target.mjs';
import {patchFrostExit004} from './frost-exit.mjs';
import {patchFireballCenter003} from './fireball-center.mjs';
import {patchStaffCharge002} from './staff-charge.mjs';
import {patchYarmaOpening001} from './yarma-opening.mjs';
import {patchCloudCanonical} from './canonical-game.mjs';
import {patchCombatBalance642} from './combat-balance.mjs';
import {patchSteadyRender} from './steady-render.mjs';
import {patchHitLabelWrites1440} from './hit-label-writes.mjs';
import {patchReadableWellFloors1452} from './readable-well-floors.mjs';
import {patchLoadingArt1452,patchLoadingArtCss1452} from './loading-art.mjs';
import {patchEarlyBalance} from './early-balance.mjs';
import {patchPickupDistance35} from './pickup-distance.mjs';
import {patchLightRank33} from './light-rank.mjs';
import {patchTutorialFocus} from './tutorial-focus.mjs';
import {patchLootCopy50} from './loot-copy.mjs';
import {patchBulkSalvageGuard47} from './bulk-salvage-guard.mjs';
import {patchResizeBudget} from './resize-budget.mjs';
import {patchRestTipFold} from './rest-tip-fold.mjs';
import {patchAshPayoutCopy50} from './ash-payout-copy.mjs';
import {patchMineTrace20} from './mine-trace.mjs';
import {patchAtomicLoadout47} from './atomic-loadout.mjs';
import {patchSearchMenu} from './menu-search.mjs';
import {patchWellApproach} from './well-route.mjs';
import {patchSlotArchiveView} from './slot-archive.mjs';
import {patchWarmWalk} from './warm-walk.mjs';
import {patchRestNote19} from './rest-note.mjs';
import {patchEnemyDistance36} from './enemy-distance.mjs';
import {patchAllyTargetDistance} from './ally-target.mjs';
import {patchBridgeWater4} from './bridge-water.mjs';
import {patchGreatswordFoley6} from './greatsword-foley.mjs';
import {patchWitchWeapon6} from './witch-weapon.mjs';
import {patchAllyTarget1410} from './enemy-ally-target.mjs';
import {patchSilhouette25} from './staff-silhouette.mjs';
import {patchBulkSaleGuard} from './bulk-sale-guard.mjs';
import {patchVisualPriority37} from './visual-priority.mjs';
import {patchMaterialImpact} from './material-impact.mjs';
import {patchDecorationBudget39} from './decor-budget.mjs';
import {patchFairRetry} from './fair-retry.mjs';
import {patchDeathCause53} from './death-cause.mjs';
import {patchSeasonStorm} from './season-storm.mjs';
import {patchTownDistance28} from './town-distance.mjs';
import {patchMobileLootRows35} from './mobile-loot-rows.mjs';
import {patchCageReturn} from './cage-return.mjs';
import {patchTierPatrol8} from './tier-patrol.mjs';
import {patchAllyDust58} from './ally-dust.mjs';
import {patchEdrunVerse} from './edrun-verse.mjs';
import {patchPartyProgress} from './party-progress.mjs';
import {patchRestRetreat18} from './rest-retreat.mjs';
import {patchWellEcho26} from './well-echo.mjs';
import {patchAncestralAnvil30} from './ancestral-anvil.mjs';
import {patchRestNext28} from './rest-next-floor.mjs';
import {patchChapelReading29} from './chapel-reading.mjs';
import {patchCageLandmark16} from './cage-landmark.mjs';
import {patchCampStory19} from './rest-camp-story.mjs';
import {patchVorhKeepsake} from './vorh-keepsake.mjs';
import {patchVorhPreview} from "./boss-preview.mjs";
import {patchDepremContact45} from "./deprem-contact.mjs";
import {patchLandscapeBag} from "./bag-layout.mjs";
import {patchArmorStyle} from "./armor-style.mjs";
import {patchSkillRole21} from "./skill-role.mjs";
import {patchAspectLoadout7} from "./aspect-loadout.mjs";
import {patchRankForecast} from "./rank-forecast.mjs";
import {patchGroundLabels46} from "./ground-labels.mjs";
import {patchBenchReview} from "./bench-review.mjs";
import {patchSkillAffix49} from "./skill-affix.mjs";
import {patchAshBed} from "./ashbed.mjs";
import {patchChestBreath} from "./chest-breath.mjs";
import {patchMineTide} from "./mine-tide.mjs";
import {patchForkSign5} from "./fork-sign.mjs";
import {patchChapelBrazier14} from "./chapel-brazier.mjs";
import {patchGatehouseCover} from "./gatehouse-cover.mjs";
import {patchOffscreenDanger} from "./offscreen-danger.mjs";
import {patchExitRoute55} from "./exit-route.mjs";
import {patchSparkChain} from "./spark-chain.mjs";
import {patchChargeFoley15} from "./charge-foley.mjs";
import {patchHaskFlank} from "./hask-flank.mjs";
import {patchGuardBreach} from "./guard-breach.mjs";
import {patchCastRelease44} from "./cast-release.mjs";
import {patchSkillBuffer631} from "./skill-buffer.mjs";
import {patchDodgeBuffer} from "./dodge-buffer.mjs";
import {patchFramePacing} from "./frame-pacing.mjs";
import {patchTouchTargets} from './touch-targets.mjs';
import {patchDropRarity} from './drop-rarity.mjs';
import {patchActionCues} from './action-cues.mjs';
import {patchHealthNotice} from './health-notice.mjs';
import fs from 'node:fs';
import {patchGearCompare} from './gear-compare.mjs';
import {patchTextureScan} from './texture-scan.mjs';
import {patchGlbBounds} from './glb-bounds.mjs';
import {patchZoneResources} from './zone-resources.mjs';
import {patchCrowdContact} from './crowd-contact.mjs';
const audioWake=fs.readFileSync(new URL('./audio-wake.js',import.meta.url),'utf8');
const settingsHome=fs.readFileSync(new URL('./settings-home.js',import.meta.url),'utf8');
const frameBudget=fs.readFileSync(new URL('./frame-budget.js',import.meta.url),'utf8');
const frameRules=[["const hpLabel=fmtN(Math.ceil(P.hp))","const hpLabel=ashHudFmt(0,Math.ceil(P.hp))"],["fmtN(P.mp);\n const resource=","ashHudFmt(1,P.mp);\n const resource="],["setT('#gold',fmtN(P.gold));setT('#pxy'","setT('#gold',ashHudFmt(2,P.gold));setT('#pxy'"],["const xf=(P.lvl>=100?(P.ilah>=9?100:(P.ixp||0)/ilahNeed()*100):P.xp/xpNeed(P.lvl)*100).toFixed(1)+'%';","const xf=ashHudXp(P);"],["f>0?`conic-gradient(from 0deg,rgba(255,200,120,.0) 0,rgba(0,0,0,.72) 0 ${(f*360).toFixed(0)}deg,transparent 0)`:'none'","ashHudMask(f,false)"],[" setS('#sR','--hg-lv',Math.min(1,P.rollCd/.6).toFixed(2));setS('#sR .cd','background',P.rollCd>0?`conic-gradient(rgba(0,0,0,.66) ${(P.rollCd/.6*360).toFixed(0)}deg,transparent 0)`:'none');"," setS('#sR','--hg-lv',Math.min(1,P.rollCd/.6).toFixed(2));setS('#sR .cd','background',ashHudMask(P.rollCd>0?P.rollCd/.6:0,true));"],["const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;tg=e;}","const dx=e.x-P.x,dz=e.z-P.z;if(Math.abs(dx)>=bd||Math.abs(dz)>=bd)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;tg=e;}"],["&&dist(e.x,e.z,P.x,P.z)<18){mmc.fillStyle=","&&ashHudDistCheck(e.x-P.x,e.z-P.z,18)){mmc.fillStyle="],["  const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz)||.001;const vis=d<36||e.boss;e.rig.root.visible=vis;if(!vis)continue;","  const dx=P.x-e.x,dz=P.z-e.z;if(!e.boss&&(Math.abs(dx)>37||Math.abs(dz)>37)){e.rig.root.visible=e.boss;continue;}const d=Math.hypot(dx,dz)||.001;const vis=d<36||e.boss;e.rig.root.visible=vis;if(!vis)continue;"],["  if(ai==='summoner'){e.tm.sum=(e.tm.sum==null?R(1,3):e.tm.sum)-dt;if(e.tm.sum<=0&&d<11){e.tm.sum=R(6,8);const mine=Z.enemies.filter(o=>o.owner===e&&!o.dead).length;if(mine<4){enemyAct(e,'cast',.9);e.sumNow=1;sfx('summon');","  if(ai==='summoner'){e.tm.sum=(e.tm.sum==null?R(1,3):e.tm.sum)-dt;if(e.tm.sum<=0&&d<11){e.tm.sum=R(6,8);if(!enemyCountAtLeast07(Z.enemies,e,4)){enemyAct(e,'cast',.9);e.sumNow=1;sfx('summon');"],["  case'summon':{if(Z.enemies.filter(o=>o.summon&&!o.dead).length>7)return false;enemyAct(e,'cast',1);const n=e.ph2?4:3;","  case'summon':{if(enemyCountAtLeast07(Z.enemies,null,8))return false;enemyAct(e,'cast',1);const n=e.ph2?4:3;"],["function teleHits(o,x,z,r){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);r=r||.3;\n if(o.shape==='circle')return d<o.r+r;if(o.shape==='ring')return d<o.r+r&&d>o.r2-r;\n if(o.shape==='cone')return d<o.r+r&&Math.abs(angDiff(Math.atan2(dx,dz),o.ang))<o.arc/2+.1;\n const al=dx*Math.sin(o.ang)+dz*Math.cos(o.ang),pe=Math.abs(dx*Math.cos(o.ang)-dz*Math.sin(o.ang));return al>-r&&al<o.len+r&&pe<o.w/2+r;}\n","function teleHits(o,x,z,r){const dx=x-o.x,dz=z-o.z;r=r||.3;\n if(o.shape==='circle'||o.shape==='ring'||o.shape==='cone'){const span=o.r+r;\n  // Generous broad phase: every borderline result still uses the original hypot.\n  if(Math.abs(dx)>span*2||Math.abs(dz)>span*2)return false;\n  const d=Math.hypot(dx,dz);if(o.shape==='circle')return d<span;if(o.shape==='ring')return d<span&&d>o.r2-r;\n  return d<span&&Math.abs(angDiff(Math.atan2(dx,dz),o.ang))<o.arc/2+.1;\n }\n const al=dx*Math.sin(o.ang)+dz*Math.cos(o.ang),pe=Math.abs(dx*Math.cos(o.ang)-dz*Math.sin(o.ang));return al>-r&&al<o.len+r&&pe<o.w/2+r;}\n"],["function fgApply(){try{","const FG_SIZE69=new THREE.Vector2();\nfunction fgApply(){try{"],["  renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);if(composer){composer.setPixelRatio&&composer.setPixelRatio(pr);composer.setSize(innerWidth,innerHeight);}","  const w=innerWidth,h=innerHeight;const size=renderer.getSize(FG_SIZE69);if(renderer.getPixelRatio()!==pr)renderer.setPixelRatio(pr);if(size.x!==w||size.y!==h)renderer.setSize(w,h,false);if(composer){if(composer.setPixelRatio&&composer._pixelRatio!==pr)composer.setPixelRatio(pr);if(composer._width!==w||composer._height!==h)composer.setSize(w,h);}"]];
const particleRange=[" update(dt){this.sparkCount=0;if(dt<=0)return;\n  const range=this.geo.drawRange;\n  // Include newly expired slots so a later wrap cannot reveal stale pixels.\n  if(range.count)this.syncSlots(range.start,range.start+range.count,false);\n  if(!this.alive){if(range.count)this.geo.setDrawRange(0,0);return;}\n  const fade=typeof PA!=='undefined'&&this===PA&&activeContrast610(),cx=fade?camera.position.x:0,cy=fade?camera.position.y:0,cz=fade?camera.position.z:0;\n  const vx=fade?P.x-cx:0,vy=fade?.94-cy:0,vz=fade?P.z-cz:0;\n  const inv=fade?1/Math.max(.01,vx*vx+vy*vy+vz*vz):0;\n  // The live-slot swap order and every Float32 write remain the same.\n  // Cache the fixed typed-array references within this synchronous step.\n  const p=this.p,v=this.v,l=this.l,ml=this.ml,g=this.g,d=this.d,sz=this.s,s0=this.s0,gr=this.gr,alpha=this.a,base=this.baseAlpha,slots=this.liveSlots,index=this.slotIndex;\n  let alive=this.alive,j=0,lo=this.n,hi=-1;while(j<alive){const k=slots[j];l[k]-=dt;const k3=k*3;\n   if(l[k]<=0){p[k3+1]=-999;alpha[k]=0;const tail=slots[--alive];this.alive=alive;if(j<alive){slots[j]=tail;index[tail]=j;}index[k]=-1;continue;}\n   j++;if(k<lo)lo=k;if(k>hi)hi=k;\n   v[k3+1]-=g[k]*dt;const dr=1-d[k]*dt;v[k3]*=dr;v[k3+1]*=dr;v[k3+2]*=dr;p[k3]+=v[k3]*dt;p[k3+1]+=v[k3+1]*dt;p[k3+2]+=v[k3+2]*dt;\n   const t=l[k]/ml[k];const a=base[k];sz[k]=s0[k]*(1+gr[k]*(1-t));\n   alpha[k]=Math.abs(a)*Math.min(1,t*2.2)*(fade&&a<0?obscuringSpark610(p[k3],p[k3+1],p[k3+2],sz[k],cx,cy,cz,vx,vy,vz,inv):1);}\n  this.geo.setDrawRange(alive?lo:0,alive?hi-lo+1:0);\n }\n"," update(dt){this.sparkCount=0;if(dt<=0)return;\n  const range=this.geo.drawRange;\n  if(!this.alive){if(range.count)this.geo.setDrawRange(0,0);return;}\n  const fade=typeof PA!=='undefined'&&this===PA&&activeContrast610(),cx=fade?camera.position.x:0,cy=fade?camera.position.y:0,cz=fade?camera.position.z:0;\n  const vx=fade?P.x-cx:0,vy=fade?.94-cy:0,vz=fade?P.z-cz:0;\n  const inv=fade?1/Math.max(.01,vx*vx+vy*vy+vz*vz):0;\n  const p=this.p,v=this.v,l=this.l,ml=this.ml,g=this.g,d=this.d,sz=this.s,s0=this.s0,gr=this.gr,alpha=this.a,base=this.baseAlpha,slots=this.liveSlots,index=this.slotIndex,attrs=this.geo.attributes;\n  let alive=this.alive,j=0,lo=this.n,hi=-1,pl=this.n,ph=-1,al=this.n,ah=-1,sl=this.n,sh=-1;\n  while(j<alive){const k=slots[j];l[k]-=dt;const k3=k*3;\n   if(k<pl)pl=k;if(k>ph)ph=k;\n   if(l[k]<=0){\n    p[k3+1]=-999;if(alpha[k]!==0){alpha[k]=0;if(k<al)al=k;if(k>ah)ah=k;}\n    const tail=slots[--alive];this.alive=alive;if(j<alive){slots[j]=tail;index[tail]=j;}index[k]=-1;continue;\n   }\n   j++;if(k<lo)lo=k;if(k>hi)hi=k;\n   v[k3+1]-=g[k]*dt;const dr=1-d[k]*dt;v[k3]*=dr;v[k3+1]*=dr;v[k3+2]*=dr;p[k3]+=v[k3]*dt;p[k3+1]+=v[k3+1]*dt;p[k3+2]+=v[k3+2]*dt;\n   const t=l[k]/ml[k],f=Math.min(1,t*2.2);\n   if(gr[k]!==0){\n    sz[k]=s0[k]*(1+gr[k]*(1-t));if(k<sl)sl=k;if(k>sh)sh=k;\n   }\n   const a=base[k],next=Math.fround(Math.abs(a)*f*(fade&&a<0?obscuringSpark610(p[k3],p[k3+1],p[k3+2],sz[k],cx,cy,cz,vx,vy,vz,inv):1));\n   if(next!==alpha[k]){alpha[k]=next;if(k<al)al=k;if(k>ah)ah=k;}\n  }\n  if(ph>=pl)PSys.dirty(attrs.position,pl*3,(ph+1)*3);\n  if(ah>=al)PSys.dirty(attrs.alpha,al,ah+1);\n  if(sh>=sl)PSys.dirty(attrs.size,sl,sh+1);\n  const start=alive?lo:0,count=alive?hi-lo+1:0;\n  if(range.start!==start||range.count!==count)this.geo.setDrawRange(start,count);\n }\n"];
const particleEmit=["function smoke(x,y,z,n,col,size,life,opacity=1){\n if(Z?.kind==='dungeon'&&y<=.22&&opacity===SURFACE_HAZE276){col=GROUND_DUST_WHITE334;opacity=.11;}\n for(let i=0;i<qn(n);i++)PN.emit(x+R(-.3,.3),y+R(0,.3),z+R(-.3,.3),R(-.4,.4),R(.4,1.2),R(-.4,.4),life*R(.7,1.2),size*R(.7,1.2),col||[.08,.07,.07],-.3,1,2.2,opacity);}\nfunction blood(x,y,z,n,dir){for(let i=0;i<qn(n);i++){const a=(dir==null?R(0,6.28):dir+R(-.8,.8)),s=R(1.5,4.5);PN.emit(x,y,z,Math.cos(a)*s,R(1,3.5),Math.sin(a)*s,R(.35,.7),R(.08,.16),[R(.35,.55),.02,.02],12,1,0);}}\n","const ASH_SMOKE_DARK=[.08,.07,.07],ASH_BLOOD_TINT=[.45,.02,.02];\nfunction smoke(x,y,z,n,col,size,life,opacity=1){\n if(Z?.kind==='dungeon'&&y<=.22&&opacity===SURFACE_HAZE276){col=GROUND_DUST_WHITE334;opacity=.11;}\n const count=qn(n),shade=col||ASH_SMOKE_DARK;\n for(let i=0;i<count;i++)PN.emit(x+R(-.3,.3),y+R(0,.3),z+R(-.3,.3),R(-.4,.4),R(.4,1.2),R(-.4,.4),life*R(.7,1.2),size*R(.7,1.2),shade,-.3,1,2.2,opacity);}\nfunction blood(x,y,z,n,dir){const count=qn(n);for(let i=0;i<count;i++){const a=(dir==null?R(0,6.28):dir+R(-.8,.8)),s=R(1.5,4.5);PN.emit(x,y,z,Math.cos(a)*s,R(1,3.5),Math.sin(a)*s,R(.35,.7),R(.08,.16),(ASH_BLOOD_TINT[0]=R(.35,.55),ASH_BLOOD_TINT),12,1,0);}}\n"];
const drawBudget=fs.readFileSync(new URL('./draw-budget.js',import.meta.url),'utf8');
const mapBudget=fs.readFileSync(new URL('./map-budget.js',import.meta.url),'utf8');
const firstFive=['floor1','floor2','middle','floor5'].map(name=>fs.readFileSync(new URL('./first-five/'+name+'.js',import.meta.url),'utf8')).join('\n');
// Authored early-floor beats reuse the existing seeded, host-authoritative plan.
const curatedFloors=[["if(chance(.75)){take(o);const kind=pick(['iki','uzak','zaman']);","if(z.floor===3||chance(.75)){take(o);const kind=pick(['iki','uzak','zaman']);"],["if(c.kar&&chance(.2+.35*gd)){","if(c.kar&&(z.floor===4||chance(.2+.35*gd))){"],["if(heavy&&chance(.25+.2*gd)){","if(z.floor!==4&&heavy&&chance(.25+.2*gd)){"],["else if(chance(.2+.15*gd)){const o=free(o=>o.a>=60)[0];","else if(z.floor===4||chance(.2+.15*gd)){const o=free(o=>o.a>=60)[0];"],["if(chance(.45)){const o=pick(L);const q=o&&edgeSpot(z,o.r);","if(z.floor===3||z.floor===4||chance(.45)){const o=pick(L);const q=o&&edgeSpot(z,o.r);"]];
const sideNotices=fs.readFileSync(new URL('./side-notices.js',import.meta.url),'utf8');
const quietTown=fs.readFileSync(new URL('./quiet-town.js',import.meta.url),'utf8');
const quietMenu=fs.readFileSync(new URL('./quiet-menu.js',import.meta.url),'utf8');
const occlusionCutout=fs.readFileSync(new URL('./occlusion-cutout.js',import.meta.url),'utf8');
const townNeighborhoods=fs.readFileSync(new URL('./town-neighborhoods.js',import.meta.url),'utf8');
const sync=fs.readFileSync(new URL('./online-sync.js',import.meta.url),'utf8');
const partyQuality=fs.readFileSync(new URL('./party-quality.js',import.meta.url),'utf8');
const brorestGame=fs.readFileSync(new URL('./brorest-game.js',import.meta.url),'utf8');
const [input,output]=process.argv.slice(2);if(!input||!output||input===output)throw new Error('Usage: node patch-game.mjs original.html candidate.html');
let s=patchCrowdContact(patchZoneResources(patchGlbBounds(patchTextureScan(fs.readFileSync(input,'utf8')))));
s=patchFramePacing(s);
const once=(re,label)=>{const n=[...s.matchAll(new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g'))];if(n.length!==1)throw new Error(label+' occurred '+n.length+' times');return n[0];};
// Replace only the WebAudio lifecycle. Keep the game's graph, volume and track state.
const oldWake=once(/const wake10=\{page:false,native:false,job:null,retry:0,attempts:0\};[\s\S]*?(?=\/\* ---------- boot ---------- \*\/)/,'WebAudio lifecycle');
s=s.replace(oldWake[0],()=>audioWake+'\n');
for(const needle of ["banner(T16('Görev tamamlandı','Quest complete'),esc(questTitle13(q))+T16(` · +${g} altın`,` · +${g} gold`));","banner('Haftalık görevler tamam','+30 Kül Kristali');"]){
 if(s.split(needle).length!==2)throw new Error('Expected one secondary quest notice');
 s=s.replace(needle,()=>needle.replace('banner(', 'ashSideNotices.post('));
}
const head=once(/<head\s*>/i,'head');const body=once(/<\/body>/i,'body end');
if(/<script\b/i.test(s.slice(0,head.index+head[0].length)))throw new Error('Game script before save scoping bootstrap');
for(const [search,label] of [[/\bfunction slotKey\(i\)/,'slotKey'],[/\bfunction showTitle\(/,'showTitle'],[/\bMODE='title'/,'title state'],[/\bid="bCont"/,'continue button']])if(!search.test(s))throw new Error('Missing '+label);

const xpPlaque=once(/<b id="lvN"><\/b><small id="lvC"><\/small><small id="lvS"><\/small><div id="pXp"><i><\/i><\/div>/,'character EXP rail');
s=s.replace(xpPlaque[0],'<b id="lvN"></b><div id="pXp" role="progressbar" aria-label="EXP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><small id="lvC"></small><small id="lvS"></small>');
const xpFill=once(/setS\('#pXp i','width',xf\);/,'existing EXP percentage');
s=s.replace(xpFill[0],()=>xpFill[0]+"const xpPlaque=$('#pXp'),xpShown=String(Math.max(0,Math.min(100,Number.parseFloat(xf)||0)));if(xpPlaque&&xpPlaque.getAttribute('aria-valuenow')!==xpShown)xpPlaque.setAttribute('aria-valuenow',xpShown);");
const xpStyles='<style id="ashXpPlaque">html body #hud #plate #pTx #pXp{display:block!important;position:relative!important;inset:auto!important;flex:none!important;align-self:flex-start!important;box-sizing:border-box!important;width:clamp(56px,8vw,96px)!important;max-width:100%!important;height:2px!important;min-height:0!important;margin:2px 0 3px!important;border:0!important;border-radius:2px!important;overflow:hidden!important;background:#a88c5c52!important;box-shadow:none!important;pointer-events:none}html body #hud #plate #pXp i{display:block!important;height:100%!important;max-width:100%!important;border-radius:inherit;background:linear-gradient(90deg,#8e6536,#e3c78f)!important;box-shadow:none!important}html body #hud #plate.god #pXp i{background:linear-gradient(90deg,#6a967e,#d0e1b5)!important}</style>';
const before='<!--KM_PRIVATE_SAVE_BOOTSTRAP-->';
if(s.includes(before))throw new Error('Already integrated');
// Disable the legacy account subsystem before it can inspect an isolated
// partition or send data. This modifies only the beta build.
const cfg=once(/const FB5=\{apiKey:'[^']*',projectId:'[^']*'\};/,'legacy Firebase configuration');
s=s.replace(cfg[0],"const FB5={apiKey:'',projectId:''};");
s=s.replace(head[0],head[0]+before+xpStyles+
 '<style id="kmMobileAutoTip">#labels .kmNpcName:not(.pl){filter:opacity(.8);transform-origin:50% 100%;}#labels .kmDistrictGuide{background:#18140eed!important;border:1px solid #9c83566b;border-inline-start:3px solid var(--kmDistrictTone,#aa8c5d);padding:4px 7px!important;border-radius:3px;color:#f5e8ca!important;line-height:1.25;text-shadow:0 1px 3px #000}#labels .kmDistrictGuide span{color:#e0c998!important}html body:is(.mob,.hud-mob) #xtip#xtip{display:none!important;pointer-events:none!important}@media (hover:none) and (pointer:coarse){html body #xtip#xtip{display:none!important;pointer-events:none!important}}</style>');
// Brorest is a display name only: never use it as an account or save key.
const start=once(/<div class="ov" id="startO">\s*<div>/,'main menu');
s=s.replace(start[0],start[0]+'<span id="kmBrorest" style="position:fixed;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));z-index:7;margin:0;padding:5px 8px;border:1px solid #ffffff26;border-radius:4px;background:#121514dd;color:#ded6bf;font:600 10px/1.2 system-ui,sans-serif;letter-spacing:.09em;pointer-events:none">SUNUCU · BROREST</span>');

// Split out a cosmetic-only remote store in the generated beta game.
// Existing party code continues using the default store, including co-op combat.
for(const [a,b] of [
 ['function netPS(p,m){if(m.i===NET.pid)return;let r=NET.remote[m.i];','function netPS(p,m,rs=NET.remote){if(m.i===NET.pid)return;let r=rs[m.i];'],
 ['if(!r){r=NET.remote[m.i]={i:m.i,','if(!r){r=rs[m.i]={i:m.i,'],
 ["setTimeout(()=>renderPanelIf('net'),50);","if(rs===NET.remote)setTimeout(()=>renderPanelIf('net'),50);"],
 ['function dropRemote(i){const r=NET.remote[i];','function dropRemote(i,rs=NET.remote){const r=rs[i];'],
 ['if(r.el)r.el.remove();delete NET.remote[i];}','if(r.el)r.el.remove();delete rs[i];}'],
 ['function updateRemotes(dt){const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];','function updateRemotes(dt,rs=NET.remote){const zk=zoneKey();for(const k in rs){const r=rs[k];'],
 ['function nearestPlayerFor(e){','const brorestRender=updateRemotes,brorestReceive=netPS,brorestDrop=dropRemote;\nfunction nearestPlayerFor(e){']
]){
 if(s.split(a).length!==2)throw new Error('Brorest game hook changed: '+a);
 s=s.replace(a,b);
}

// Hooks are exact by design: a moved game path fails packaging rather than
// deploying a mixed party/presence protocol silently.
for(const [a,b] of [
 ["r.via=p;snapPush(r,m);", "if(r.zk&&r.zk!==m.zk){r.buf=[];r.ts18=null;r.off18=null;r.jit18=null;r.la=null;r.va0='';r.ashMT=null;r.ashPose=null;r.ashFxId=null;remReset(r);}\n r.via=p;snapPush(r,m);"],
 ["if(m.ro>0&&!(r.rl>0)&&!r.rlDone){r.rl=.34*(1-m.ro);}if(!(m.ro>0))r.rlDone=0;", "AshSync.accept(r,m);r.rl=0;"],
 ["const sig=r.lkS||(m.c+'|'+m.q);", "const sig=m.c+'|'+(r.lkS||m.q);"],
 ["if(!r.rig||now-(r.rb||0)>700){r.sig=sig;r.rb=now;netBuildRemote(r,m);}","if(!r.rig||now-(r.rb||0)>700){r.rb=now;netBuildRemote(r,m);if(r.rig)r.sig=sig;}"],
 ["const far=here&&P&&Math.hypot(r.x-P.x,r.z-P.z)>30;", "const far=here&&P&&!AshSync.within(Math.hypot(r.tx-P.x,r.tz-P.z),!!r.rig?.root.visible,rs===NET.remote);"],
 ["else if(B.rotation.x&&!(r.ty>.05)){B.rotation.x=0;}", "else if(B.rotation.x&&!(r.ty>.05)){B.rotation.x=0;}AshSync.motion(r,dt);"],
 ["const[sx,sy,v]=toScreen(r.x,2.3+(r.y||0),r.z);", "if(!far&&here)AshSync.render(r,dt);\n  const[sx,sy,v]=toScreen(r.x,2.3+(r.y||0),r.z);if(!v&&r.el)r.el.style.display='none';"],
 ["d:P.act?(P.actDur||.45):0,zk:zoneKey(),n:P.name,l:P.lvl,c:P.cls,q:sg,my:P.mythic?1:0,dead:P.dead?1:0};bcast(pm,true);","d:P.act?(P.actDur||.45):0,zk:zoneKey(),n:P.name,l:P.lvl,c:P.cls,q:sg,my:P.mythic?1:0,dead:P.dead?1:0};\n  const pair=NET.peers.some(p=>p.open),ph=AshSync.source(P,pm.zk,pair);if(pair)Object.assign(pm,ph);\n  const edge=pair&&(NET.ashMotion!==ph.mt[0]||NET.ashZone!==pm.zk||NET.ashAct!==pm.as);\n  NET.ashMotion=ph.mt[0];NET.ashZone=pm.zk;NET.ashAct=pm.as;if(edge){pm.ashKey=1;if(!pm.lk)pm.lk=netLook();}bcast(pm,!edge);"],
 ["bcast(m,m.k==='ps',p);", "bcast(m,m.k==='ps'&&!m.ashKey,p);"],
 ["now-NET.remote[k].t>8000","now-NET.remote[k].t>14000"],
 ["if(c&&c.readyState==='open')try{c.send(typeof m==='string'?m:JSON.stringify(m));}","if(c&&c.readyState==='open'&&(!un||c.bufferedAmount<24576))try{c.send(typeof m==='string'?m:JSON.stringify(m));}"]
]){
 if(s.split(a).length!==2)throw new Error('AshSync game hook changed: '+a);
 s=s.replace(a,b);
}
// The blue first-encounter card is disabled on touch layouts, not the codex,
 // guided opening sequence, interaction notices or combat warnings.
const tip=once(/function tip\(k,t\)\{/,'blue first-encounter hint');
s=s.replace(tip[0],tip[0]+"if(document.body.classList.contains('mob')||document.body.classList.contains('hud-mob')||matchMedia('(hover:none) and (pointer:coarse)').matches)return;");
for(const [a,b] of [
 ['function signTex21(){if(SIGN21)return SIGN21;', 'function signTex21(){return kmTownSignAtlas()||unusedSignTex21();}\nfunction unusedSignTex21(){if(SIGN21)return SIGN21;'],
 ['const hw=.48,hh=.48,y=2.55','const hw=1.06,hh=.39,y=2.55'],
 ['uv.push(...U[k]);nor.push(sn*face,0,c*face);','uv.push(...U[face>0?k:[1,0,3,2][k]]);nor.push(sn*face,0,c*face);'],
 ["L.el.className='lbl npc';L.el.innerHTML=esc(L.t)", "L.el.className='lbl npc';if(L.kmGuide){L.el.classList.add('kmDistrictGuide');L.el.style.setProperty('--kmDistrictTone',L.kmTone);}else if(kmIsNpcName(Z,L)){L.el.classList.add('kmNpcName');}L.el.innerHTML=esc(L.t)"]
]){
 if(s.split(a).length!==2)throw new Error('Town signage hook changed: '+a);
 s=s.replace(a,b);
}
for(const [a,b] of [
 ['function updateLabels(){if(!Z)return;const used=labelXY08;', 'function updateLabels(){if(!Z)return;quietTown.select(Z,P);const used=labelXY08;'],
 ['for(const L of Z.labels){if(!L.el){', 'for(const L of Z.labels){if(!quietTown.show(Z,L)){if(L.el)labelShow08(L.el,false);continue;}if(!L.el){']
]){
 if(s.split(a).length!==2)throw new Error('Local town labels hook changed: '+a);
 s=s.replace(a,b);
}
for(const [draft,authored] of curatedFloors){
 if(s.split(draft).length!==2)throw new Error('First-five planner hook changed: '+draft);
 s=s.replace(draft,authored);
}
const safeFour=once(/if\(p\.safe\)safe268\(z\);if\(p\.donum\)donum268\(z\);/,'fourth-floor safe room');
s=s.replace(safeFour[0],'if(p.safe||n===4)safe268(z);if(p.donum)donum268(z);');
// Ready flash now restarts in shared source without forcing layout. Keep the
// other protected HUD frame rules, and fail closed if the shared hook drifts.
if(s.split("if(was&&cd<=0){readyFlash09(el);sfx('ready');}").length!==2)throw new Error('Shared ready flash hook changed');
for(const [prior,next] of frameRules){
 if(s.split(prior).length!==2)throw new Error('Performance hook changed: '+prior.slice(0,72));
 s=s.replace(prior,()=>next);
}
if(s.split(particleRange[0]).length!==2)throw new Error('Particle update hook changed');
s=s.replace(particleRange[0],()=>particleRange[1]);
if(s.split(particleEmit[0]).length!==2)throw new Error('Particle emitter hook changed');
s=s.replace(particleEmit[0],()=>particleEmit[1]);
// Keep HUD nodes local to this draw; layout replacement on a later frame still works.
const ashCooldownRules=[["cd>0?(cd>=3?Math.ceil(cd):(Math.ceil(cd*10)/10).toFixed(1)):''","ashHudCooldown(cd)"]];
for(const [before,after] of ashCooldownRules){if(s.split(before).length!==2)throw Error('HUD cooldown label anchor changed: '+before);s=s.replace(before,()=>after);}
const ashMiniRules=[[" mmc.strokeStyle='rgba(20,12,6,.9)';mmc.lineWidth=1;"," mmc.strokeStyle='rgba(20,12,6,.9)';mmc.lineWidth=1;\n const ashMiniClip=ashMiniClipMarkers(mmc,Z.inter);"],["  mmc.save();mmc.translate(X,Y);mmc.rotate(Math.PI/4);mmc.fillRect(-3.5,-3.5,7,7);","  if(ashMiniClip&&(X< -8||Y< -8||X>mmc.canvas.width+8||Y>mmc.canvas.height+8)&&Number.isFinite(X)&&Number.isFinite(Y))continue;\n  mmc.save();mmc.translate(X,Y);mmc.rotate(Math.PI/4);mmc.fillRect(-3.5,-3.5,7,7);"]];
// Source P45 owns the same guarded clip; do not install a redundant protected-only pass.
const nativeMiniClip=s.includes('const clipMarks=clipCanvas&&Z.inter.length>=12;')&&s.includes('if(clipMarks&&(X< -8||Y< -8||X>mmc.canvas.width+8||Y>mmc.canvas.height+8)&&Number.isFinite(X)&&Number.isFinite(Y))continue;');
if(!nativeMiniClip){for(const [before,after] of ashMiniRules){if(s.split(before).length!==2)throw Error('Minimap marker clip anchor changed: '+before);s=s.replace(before,()=>after);}}
const ashBuffRules=[["function buffSlot09(row,index,name,col,t,mx){\n let node=row.children[index];\n if(!node){\n  node=document.createElement('div');node.className='bf';\n  node.innerHTML='<img alt=\"\"><i></i><u></u><b></b><span></span>';\n  node.firstChild.src=HUDIMG.FB;row.appendChild(node);\n }","// This row is text/icon only; detach expired status slots from layout, then reuse up to twelve.\nconst ashBuffPools=new WeakMap(),ashBuffOwned=new WeakSet();\nfunction ashTrimBuffRow(row,count){\n let pool=ashBuffPools.get(row);\n while(row.childElementCount>count){\n  const node=row.lastElementChild;node.remove();\n  if(!ashBuffOwned.has(node))continue;\n  if(!pool){pool=[];ashBuffPools.set(row,pool);}\n  if(pool.length<12)pool.push(node);\n }\n}\nfunction buffSlot09(row,index,name,col,t,mx){\n let node=row.children[index];\n if(!node){\n  node=ashBuffPools.get(row)?.pop();\n  if(!node){\n   node=document.createElement('div');node.className='bf';\n   node.innerHTML='<img alt=\"\"><i></i><u></u><b></b><span></span>';\n   node.firstChild.src=HUDIMG.FB;ashBuffOwned.add(node);\n  }\n  row.appendChild(node);\n }"],["for(const k in P.buff){if(P.buff[k]>0){const n=P.buffN[k]||{n:k,c:'#ddd'};HC['bmx'+k]=Math.max(HC['bmx'+k]||0,P.buff[k]);buffSlot09(buffRow,buffN++,n.n,n.c,P.buff[k],HC['bmx'+k]);}else HC['bmx'+k]=0;}","for(const k in P.buff){const t=P.buff[k],kMax='bmx'+k;if(t>0){const n=P.buffN[k];const max=HC[kMax]=Math.max(HC[kMax]||0,t);buffSlot09(buffRow,buffN++,n?n.n:k,n?n.c:'#ddd',t,max);}else HC[kMax]=0;}"],["while(buffRow.childElementCount>buffN)buffRow.lastElementChild.remove();","ashTrimBuffRow(buffRow,buffN);"]];
for(const [before,after] of ashBuffRules){if(s.split(before).length!==2)throw Error('Status HUD anchor changed: '+before.slice(0,55));s=s.replace(before,()=>after);}
const ashOrbRules=[["function orbSet(id,f,prev){const o=$(id);","function orbSet(id,f,o=$(id)){"],[" orbSet('#oH',hpFrac);"," const ashLifeOrb=$('#oH');orbSet('#oH',hpFrac,ashLifeOrb);"],["$('#oH').classList.toggle('low',low);$('#mbH').classList.toggle('low',low);$('#oH').classList.toggle('heal',P.hot>0);","ashLifeOrb.classList.toggle('low',low);lifeBar.classList.toggle('low',low);ashLifeOrb.classList.toggle('heal',P.hot>0);"],["orbSet('#oM',mf);","const ashManaOrb=$('#oM');orbSet('#oM',mf,ashManaOrb);"],[" $('#oM').classList.toggle('heal',P.mot>0);"," ashManaOrb.classList.toggle('heal',P.mot>0);"],["HC.orbCls=P.cls;$('#oM').style.setProperty","HC.orbCls=P.cls;ashManaOrb.style.setProperty"]];
for(const [before,after] of ashOrbRules){if(s.split(before).length!==2)throw Error('HUD node reuse anchor changed: '+before);s=s.replace(before,()=>after);}
const bossBarsOriginal="const hp=Number.isFinite(tg.hp)&&Number.isFinite(tg.max)&&tg.max>0?clamp(tg.hp/tg.max,0,1):0,hf=(hp*100).toFixed(1)+'%';setS('#bbH','width',hf);HC.bbg=Math.max(parseFloat(hf),(Number.isFinite(HC.bbg)?HC.bbg:100)-dt*18);if(HC.bbt!==tg){HC.bbt=tg;HC.bbg=parseFloat(hf);}setS('#bbG','width',HC.bbg.toFixed(1)+'%');setS('#bbS','width',(clamp(Number.isFinite(tg.ail?.stunB)?tg.ail.stunB:0,0,1)*100).toFixed(1)+'%');";
if(s.split(bossBarsOriginal).length!==2)throw new Error('Boss bars hook changed');
s=s.replace(bossBarsOriginal,()=>"ashBossBars(HC,tg,dt,setS);");
const mapReveal=once(/const cx=Math\.floor\(P\.x\),cz=Math\.floor\(P\.z\);if\(Z\.seen\)for\(let a=-8;a<=8;a\+\+\)for\(let b=-8;b<=8;b\+\+\)\{[^\n]+?Z\.seen\[j\*Z\.W\+i\]=1;\}/,'map visibility stencil');
s=s.replace(mapReveal[0],()=> 'ashRevealMap(Z,P.x,P.z);');
const lootRadius=once(/Math\.abs\(o\.x-P\.x\)>23\|\|Math\.abs\(o\.z-P\.z\)>23\|\|dist\(o\.x,o\.z,P\.x,P\.z\)>23/,'loot label radius');
s=s.replace(lootRadius[0],'ashLabelBeyond(o.x-P.x,o.z-P.z,23,false)');
const labelLoop=once(/for\(const L of Z\.labels\)\{if\(!quietTown\.show\(Z,L\)\)\{[^\n]+\n[^\n]+\n[^\n]+\n[^\n]+/, 'dungeon labels visibility order');
const oldLabelBlock=labelLoop[0];
const firstLine=oldLabelBlock.split('\n')[0];
const labelCreate=firstLine.slice(firstLine.indexOf('if(!L.el){'));
const labelHead=firstLine.slice(0,firstLine.indexOf('if(!L.el){'));
if(!labelCreate.startsWith('if(!L.el){')||!labelCreate.endsWith('LBL.appendChild(L.el);}'))throw new Error('Unexpected label creation');
s=s.replace(oldLabelBlock,()=>labelHead+`
  if(ashLabelBeyond(L.x-P.x,L.z-P.z,22,true)){if(L.el)labelShow08(L.el,false);continue;}
  toScreen(L.x,L.y,L.z,labelProjection08);const sx=labelProjection08[0],sy0=labelProjection08[1],v=labelProjection08[2];
  if(!v){if(L.el)labelShow08(L.el,false);continue;}
  ${labelCreate}const el=L.el;`);
const heavyRules=[
 ["let FLOW=null,flowT=0,flowQueue07=null;","let FLOW=null,flowT=0,flowQueue07=null,ashFlowUsed=0;"],
 ["if(!FLOW||FLOW.length!==W*H)FLOW=new Int16Array(W*H);FLOW.fill(9999);","if(!FLOW||FLOW.length!==W*H){FLOW=new Int16Array(W*H);FLOW.fill(9999);}else if(ashFlowUsed>FLOW.length/4){FLOW.fill(9999);}else{for(let i=0;i<ashFlowUsed;i++)FLOW[flowQueue07[i]]=9999;}ashFlowUsed=0;"],
 ["FLOW[n]=d+1;q[t++]=n;}}}", "FLOW[n]=d+1;q[t++]=n;}}ashFlowUsed=t;}"],
 ["const d=dist(e.x,e.z,from.x,from.z);if(d<bd){bd=d;best=e;}","if(Math.abs(e.x-from.x)>=bd||Math.abs(e.z-from.z)>=bd)continue;const d=dist(e.x,e.z,from.x,from.z);if(d<bd){bd=d;best=e;}"],
 ["if(!o.dead&&o!==hitE&&dist(o.x,o.z,p.x,p.z)<1.6)","if(!o.dead&&o!==hitE&&Math.abs(o.x-p.x)<1.6&&Math.abs(o.z-p.z)<1.6&&dist(o.x,o.z,p.x,p.z)<1.6)"]
];
for(const [prior,next] of heavyRules){
 if(s.split(prior).length!==2)throw new Error('Heavy combat hook changed: '+prior.slice(0,72));
 s=s.replace(prior,()=>next);
}
const drawRules=[
 ["for(let i=0;i<A.length;i++){const im=A[i];im.visible=im.count>0;if(im.count)im.instanceMatrix.needsUpdate=true;}","for(let i=0;i<A.length;i++){const im=A[i];im.visible=im.count>0;ashDrawPrefix(im);}"],
 ["for(const g of G.values())if(g.used){g.pool.visible=true;g.pool.instanceMatrix.needsUpdate=true;}}","for(const g of G.values())if(g.used){g.pool.visible=true;ashDrawPrefix(g.pool);}}"],
 ["s.im.count=n;s.im.instanceMatrix.needsUpdate=true;n0+=n;","s.im.count=n;ashDrawPrefix(s.im);n0+=n;"],
 ["const PFO={on:false,ft:[],el:null,last:performance.now()};","const PFO={on:false,el:null,last:performance.now()};"],
 ["(function loop(){const now=performance.now();const d=now-PFO.last;PFO.last=now;if(MODE==='play'&&d<500){PFO.ft.push(d);if(PFO.ft.length>240)PFO.ft.shift();}if(PFO.on)pfoDraw();requestAnimationFrame(loop);})();","document.addEventListener('visibilitychange',()=>{ashFrameWindow.reset();PFO.last=performance.now();});requestAnimationFrame(function ashPfoLoop(now){const d=now-PFO.last;PFO.last=now;ashFrameWindow.sample(d,Z,!document.hidden,MODE==='play'&&!LOADCARD297.paused());if(PFO.on)pfoDraw();requestAnimationFrame(ashPfoLoop);});"],
 [" return {register};\n})();\n\n/* REF800", " return {register,paused};\n})();\n\n/* REF800"],
 ["const a=PFO.ft.slice();if(a.length<30)","const a=ashFrameWindow.read();if(a.length<30)"],
 ["const a=PFO.ft.slice(-120);a.forEach","const a=ashFrameWindow.read(120);a.forEach"],
 ["PFO.ft=[];setTimeout(()=>{const S=pfoStats();","ashFrameWindow.reset();setTimeout(()=>{const S=pfoStats();"]
];
for(const [old,next] of drawRules){
 if(s.split(old).length!==2)throw new Error('Draw buffer hook changed: '+old.slice(0,72));
 s=s.replace(old,()=>next);
}
const androidQualityPair=[" function tick474(now,fps,goal){\n  if(now<AND474.hold)return 0;\n  const step=AND474.step,d=devicePixelRatio||1;\n  // Düşük/kararsız rAF'lerde kaliteyi yükseltme. Tek yavaş örnek düşüş sayılmaz.\n  if(fps<(goal>65?goal*.94:56.5)){\n   AND474.good=0;\n   if(++AND474.bad<2||step===AND474.budget.length-1)return 0;\n   const w=innerWidth,h=innerHeight,limit=dpr474(step,w,h,d)-.01;\n   let n=step+1;\n   while(n<AND474.budget.length&&dpr474(n,w,h,d)>=limit)n++;\n   if(n>=AND474.budget.length)return 0;\n   if(AND474.up&&now-AND474.up<20000)AND474.wait=Math.min(60000,AND474.wait*2);\n   AND474.step=n;AND474.bad=0;AND474.hold=now+720;return -1;\n  }\n  AND474.bad=0;\n  if(!step||FGOV.lv>0||fps<(goal>65?goal*.98:59)){AND474.good=0;return 0;}\n  if(++AND474.good*400<AND474.wait)return 0;\n  AND474.step--;AND474.good=0;AND474.up=now;AND474.hold=now+2400;return 1;\n }", " function tick474(now,fps,goal){\n  if(now<AND474.hold)return 0;\n  const step=AND474.step,d=devicePixelRatio||1;\n  // Düşük/kararsız rAF'lerde kaliteyi yükseltme. Tek yavaş örnek düşüş sayılmaz.\n  if(fps<(goal>65?goal*.94:56.5)){\n   AND474.good=0;\n   if(++AND474.bad<2||step===AND474.budget.length-1)return 0;\n   const w=innerWidth,h=innerHeight,limit=dpr474(step,w,h,d)-.01;\n   let n=step+1;\n   while(n<AND474.budget.length&&dpr474(n,w,h,d)>=limit)n++;\n   if(n>=AND474.budget.length)return 0;\n   if(AND474.up&&now-AND474.up<20000)AND474.wait=Math.min(60000,AND474.wait*2);\n   AND474.step=n;AND474.bad=0;AND474.hold=now+720;return -1;\n  }\n  AND474.bad=0;\n  if(!step||FGOV.lv>0||fps<(goal>65?goal*.98:59)){AND474.good=0;return 0;}\n  // If the browser DPR already caps the whole curve, recovery is logical only.\n  // Do not mark a false upscale (which could double the next recovery wait).\n  const current=dpr474(step,innerWidth,innerHeight,d);\n  if(current===dpr474(0,innerWidth,innerHeight,d)){\n   AND474.step=0;AND474.good=0;return 0;\n  }\n  if(++AND474.good*400<AND474.wait)return 0;\n  AND474.step--;AND474.good=0;AND474.up=now;AND474.hold=now+2400;return 1;\n }"];
if(s.split(androidQualityPair[0]).length!==2)throw new Error('Android quality hook changed');
s=s.replace(androidQualityPair[0],()=>androidQualityPair[1]);
const oldDrawer="b.setAttribute('aria-label','Menü');b.textContent='☰';\n  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drwToggle10();});";
if(s.split(oldDrawer).length!==2)throw new Error('HUD drawer entry changed');
s=s.replace(oldDrawer,()=>"b.setAttribute('aria-label',T16('Menü','Menu'));b.type='button';b.innerHTML='<svg class=\"m81\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M2.5 4h11M2.5 8h11M2.5 12h11\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>';\n  const label=document.createElement('span');label.className='ashDrawerLabel';label.setAttribute('aria-hidden','true');label.textContent=T16('Menü','Menu');b.append(label);\n  b.addEventListener('pointerdown',e=>e.stopPropagation());\n  b.addEventListener('click',e=>{e.stopPropagation();drwToggle10();});");
const oldHome=once(/const up=\(\)=>b\.classList\.toggle\('on',PANEL==='set'\);/,'panel home visibility');
s=s.replace(oldHome[0],"const up=()=>b.classList.toggle('on',PANEL==='set'||(PANEL==='x'&&XK==='hub26'));");
const labelMove=once(/function labelPlace08\(el,x,y\)\{[^\n]+?\s*;\}/,'stable nameplate positioning');
s=s.replace(labelMove[0],labelMove[0].replace('translate(-50%,-100%)`','translate(-50%,-100%)`+(el.classList.contains("kmNpcName")?" scale(.8)":"")'));
// Replace only the legacy obstruction aura; combat auras and rings are untouched.
const oldAura=once(/\/\* Emre 2026-12-10: karakter bir nesnenin arkasında kalınca aura[\s\S]*?s\.position\.set\(P\.x\+v\.x,1\.05\+v\.y,P\.z\+v\.z\);\}catch\(e\)\{\}\}\);/,'legacy obstruction aura');
s=s.replace(oldAura[0],'');
// slotKey, SLOT and MODE are private to the enclosing game bundle.
const endGame=once(/\n\}\)\(\);\s*<\/script>\s*<\/body>/i,'final game closure');
s=s.replace(endGame[0],`
function kmIsNpcName(z,l){
 const name=String(l.t||'').trim();
 if(!name||l.kmGuide||name.startsWith('Işınlanma Taşı')||name.startsWith('Teleport Stone'))return false;
 return z.inter.some(it=>{
  if(!['npc','npc2','npc3','selvi'].includes(it.kind)||Math.abs(it.x-l.x)>.9||Math.abs(it.z-l.z)>.9)return false;
  const key=String(it.label||'').split(' · ')[0].trim();
  return key.length>=3&&(name===key||name.includes(key)||key.includes(name));
 });
}
if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');
// Move only after 73_front has established its menu wrapper.
const roomLabel=document.getElementById('kmBrorest');
if(roomLabel)document.getElementById('startO').appendChild(roomLabel);
Object.defineProperty(window, '__kmCloudSaveGame', {value:Object.freeze({
 keyForSlot:i=>slotKey(i), selected:()=>SLOT, inPlay:()=>MODE==='play',
 refresh:()=>{if(MODE!=='play')showTitle(true);}
})});
`+townNeighborhoods+sync+brorestGame+occlusionCutout+quietTown+quietMenu+settingsHome+partyQuality+'\n'+frameBudget+mapBudget+drawBudget+'\n'+fs.readFileSync(new URL('./boss-bars.js',import.meta.url),'utf8')+'\n'+firstFive+'\n'+sideNotices+'\n'+fs.readFileSync(new URL('./thyra-focus.js',import.meta.url),'utf8')+ '\n'+fs.readFileSync(new URL('./631_hedef_kilidi.js',import.meta.url),'utf8')+endGame[0]);
s=s.replace(body[0],'<script src="/gameplay-save.mjs" type="module"></script>'+body[0]);
const earlyStaffGesture631='if(staff&&ready(q)){';
if(s.split(earlyStaffGesture631).length!==2)throw new Error('Staff aim gesture hook changed');
s=s.replace(earlyStaffGesture631,'if(staff&&i===0&&ready(q)){');
s=patchGuardBreach(s);
s=patchHaskFlank(s);
s=patchChargeFoley15(s);
s=patchExitRoute55(s);
s=patchOffscreenDanger(s);
s=patchGatehouseCover(s);
s=patchChapelBrazier14(s);
s=patchForkSign5(s);
s=patchMineTide(s);
s=patchChestBreath(s);
s=patchAshBed(s);
s=patchBenchReview(s);
s=patchGroundLabels46(s);
s=patchRankForecast(s);
s=patchSkillRole21(s);
s=patchAspectLoadout7(s);
s=patchArmorStyle(s);
s=patchLandscapeBag(s);
s=patchDepremContact45(s);
s=patchVorhPreview(s);
s=patchRestRetreat18(s);
s=patchWellEcho26(s);
s=patchAncestralAnvil30(s);
s=patchRestNext28(s);
s=patchChapelReading29(s);
s=patchCageLandmark16(s);
s=patchCampStory19(s);
s=patchRestNote19(s);
s=patchVorhKeepsake(s);
s=patchSparkChain(patchCastRelease44(patchSkillBuffer631(patchDodgeBuffer(patchSkillAffix49(patchGearCompare(patchTouchTargets(patchDropRarity(patchActionCues(patchHealthNotice(s))))))))));
s=patchPartyProgress(s);
s=patchTierPatrol8(s);
s=patchAllyDust58(s);
s=patchEdrunVerse(s);
s=patchCageReturn(s);
s=patchTownDistance28(s);
s=patchMobileLootRows35(s);
s=patchVisualPriority37(s);
s=patchMaterialImpact(s);
s=patchDecorationBudget39(s);
s=patchFairRetry(s);
s=patchDeathCause53(s);
s=patchSeasonStorm(s);
s=patchBulkSaleGuard(s);
s=patchPickupDistance35(s);
s=patchLightRank33(s);
s=patchTutorialFocus(s);
s=patchLootCopy50(s);
s=patchBulkSalvageGuard47(s);
s=patchResizeBudget(s);
s=patchRestTipFold(s);
s=patchAshPayoutCopy50(s);
s=patchMineTrace20(s);
s=patchAtomicLoadout47(s);
s=patchSearchMenu(s);
s=patchWellApproach(s);
s=patchSlotArchiveView(s);
// P45-03 native warm17 already has one shared walk and restores scissor state.
const nativeWarmWalk03="lights17();const hid=[],fc=[],kes=renderer.getScissor(new THREE.Vector4()),kesAc=renderer.getScissorTest();\n  try{scene.traverse(o=>{if(o.visible===false&&o!==scene){hid.push(o);o.visible=true;}if(o.frustumCulled&&(o.isMesh||o.isPoints||o.isLine||o.isSprite)){fc.push(o);o.frustumCulled=false;}});";
const warmWalkCount03=s.split(nativeWarmWalk03).length-1;
if(warmWalkCount03>1)throw Error('Unexpected native warm17 traversal anchors');
if(!warmWalkCount03)s=patchWarmWalk(s);
s=patchEnemyDistance36(s);
s=patchAllyTargetDistance(s);
s=patchBridgeWater4(s);
s=patchGreatswordFoley6(s);
s=patchWitchWeapon6(s);
s=patchAllyTarget1410(s);
s=patchSilhouette25(s);
s=patchEarlyBalance(s);
s=patchSteadyRender(s);
s=patchHitLabelWrites1440(s);
s=patchReadableWellFloors1452(s);
s=patchLoadingArtCss1452(patchLoadingArt1452(s));
s=patchCombatBalance642(s);
s=patchCloudCanonical(s);
s=patchYarmaOpening001(s);
s=patchStaffCharge002(s);
s=patchFireballCenter003(s);
s=patchFrostExit004(s);
s=patchChainTarget005(s);
s=patchShieldLane006(s);
s=patchSkillEconomy007(s);
s=patchInputIntent008(s);
s=patchTargetResistance009(s);
s=patchStarterRhythm010(s);
s=patchPackRoles011(s);
s=patchDangerFootprint012(s);
s=patchEliteGuard013(s);
s=patchHeavyLanes014(s);
s=patchRangedSight015(s);
s=patchHaskRhythm016(s);
s=patchBossPhase017(s);
s=patchBossGate018(s);
s=patchRestSafety019(s);
s=patchDeathRecap020(s);
s=patchThyraContact021(s);
s=patchFloor2Routes022(s);
s=patchTrapLesson023(s);
s=patchVerticalLink024(s);
s=patchCheckpointFive025(s);
s=patchTierTactics026(s);
s=patchBossIdentity028(s);
s=patchGearArchetypes030(s);
s=patchGearSlotVisuals031(s);
s=patchForgeQuote032(s);
s=patchLoadoutConfirmation033(s);
s=patchForgeLesson035(s);
s=patchPartyReadiness040(s);
s=patchRemoteSkillIdentity041(s);
s=patchCoveredFirstFrame043(s);
s=patchWellLockHelp044(s);
s=patchGamepadNeutral045(s);
s=patchNoticePriority046(s);
s=patchTruthfulLoot6050(s);
s=patchCorridorFinisher13(s);
s=patchOffscreenAudio6043(s);
s=patchAscensionArt(s);
s=patchBestiaryPortraits(s,JSON.parse(fs.readFileSync(new URL('./bestiary-portfolio.json',import.meta.url),'utf8')));
s=patchDescentMastery(s);
s=patchDescentNine(s);
s=patchGreatswordImpact098(s);
s=patchAshRigBeta(s);
s=patchAshLayoutCommon(s);
s=patchAshLayoutWell(s);
s=patchAshLayoutClass(s);
s=patchAshCatalogLooks1200(s);
fs.writeFileSync(output,s,{flag:'wx'});

