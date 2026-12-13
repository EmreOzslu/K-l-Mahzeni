# XTICK denetimi (otomatik · tools/xtick_audit.py)

Toplam kanca: **221** · kısıtlı (erken dönüş/kısma): 56 · puanı > 6: 25

Puan = 3·new + 2·dizi + 1·kapanış + 3·DOM okuma + 2·DOM yazma + 1·şablon; kısıtlı kancada ÷4. Yüksek puan = kare başına çöp/DOM riski; gerçek maliyeti oyun içi profil (Ayarlar → Performans profili) ya da `tools/perf.py -v` ile doğrula.

| Puan | Dosya:satır | Kısıtlı | new | dizi | kapanış | DOM oku | DOM yaz | şablon | Boy | Baş |
|---|---|---|---|---|---|---|---|---|---|---|
| 74.0 | 65_combat2.js:28 |  | 0 | 3 | 14 | 8 | 13 | 4 | 5734 | `dt=>{if(!P¦¦!P.rig)return;const on=P.buff.ofke>0;const sx=P.rig.root.s` |
| 33.0 | 29_godhood.js:27 |  | 7 | 2 | 8 | 0 | 0 | 0 | 4297 | `dt=>{if(!P¦¦!P.rig)return;/* fps25: imza denetimi 4/sn (her karede diz` |
| 30.0 | 61_v15.js:26 |  | 0 | 0 | 0 | 4 | 9 | 0 | 1001 | `dt=>{if(!P¦¦MODE!=='play')return;STY5.idle+=dt;if(STY5.idle>2)STY5.p=M` |
| 24.0 | 37_wave1.js:54 |  | 0 | 1 | 5 | 2 | 5 | 1 | 4405 | `dt=>{if(!Z¦¦!Z.w1¦¦!P¦¦P.dead¦¦guestNet())return;W1T+=dt;
 const r=Z.r` |
| 19.0 | 99g_port10.js:4 |  | 0 | 0 | 0 | 1 | 8 | 0 | 1000 | `dt=>{if(!P¦¦MODE!=='play'¦¦typeof ST==='undefined')return;PST10.t-=dt;` |
| 17.0 | 56_flow.js:12 |  | 0 | 0 | 0 | 3 | 4 | 0 | 585 | `()=>{if(!P¦¦!P.load)return;for(let i=0;i<5;i++){const k=P.load[i];if(!` |
| 17.0 | 99h_ntf10.js:24 |  | 0 | 0 | 0 | 0 | 8 | 1 | 1071 | `dt=>{if(!NTF10.pings.length){if(NTF10.arrow)NTF10.arrow.style.display=` |
| 15.0 | 61_v15.js:67 |  | 5 | 0 | 0 | 0 | 0 | 0 | 1163 | `dt=>{if(!P¦¦!Z¦¦MODE!=='play'¦¦!SET.wisp){if(WISP&&WISP.parent)WISP.pa` |
| 15.0 | 80_mobile.js:58 |  | 0 | 0 | 0 | 3 | 3 | 0 | 551 | `dt=>{try{if(!P)return;if(P.tpBack>0){P.tpBack-=dt;if(INP.mv.x¦¦INP.mv.` |
| 15.0 | 99zzzzzzzzzzzzzz_intro27.js:277 |  | 0 | 0 | 10 | 1 | 1 | 0 | 12691 | `dt=>{if(IN27.leave>0&&IN27.guide){IN27.leave-=dt;gTick27(dt);if(IN27.l` |
| 14.0 | 63_innov.js:17 |  | 3 | 1 | 3 | 0 | 0 | 0 | 955 | `dt=>{if(!Z¦¦Z.kind==='town'¦¦!P¦¦P.dead¦¦ECZ5.busy¦¦P.lvl<30)return;EC` |
| 14.0 | 99zzz_v12.js:39 |  | 4 | 0 | 2 | 0 | 0 | 0 | 1868 | `dt=>{RF12F.t-=dt;if(RF12F.t>0¦¦!Z¦¦!P)return;RF12F.t=.12;try{
 /* deva` |
| 11.0 | 85_feel.js:62 |  | 0 | 0 | 1 | 2 | 2 | 0 | 374 | `()=>{const h=$('#bbH');if(!h)return;let t=$('#bbT10');if(!t){t=documen` |
| 11.0 | 86_net10.js:24 |  | 0 | 2 | 0 | 1 | 1 | 2 | 491 | `()=>{let h=$('#arh10');if(!Z¦¦!Z.pvp){if(h)h.remove();return;}if(!h){h` |
| 11.0 | 99zzzzzzzzzzz_ui25.js:33 |  | 3 | 0 | 0 | 0 | 1 | 0 | 567 | `()=>{if(!P)return;if(Z!==LN25.z){LN25.z=Z;LN25.on=lnOn25();document.bo` |
| 10.0 | 99zzz_di15e.js:19 |  | 0 | 0 | 0 | 2 | 2 | 0 | 907 | `dt=>{if(!P)return;if(ULT15.on>0){ULT15.on-=dt;if(ULT15.on<=0){ULT15.on` |
| 9.0 | 19_ascend.js:54 |  | 0 | 2 | 1 | 0 | 2 | 0 | 1848 | `dt=>{if(WING&&WING.parent!==(P.rig&&P.rig.yaw))WING=null;
 const wingO` |
| 9.0 | 60_final.js:218 |  | 3 | 0 | 0 | 0 | 0 | 0 | 486 | `()=>{const e=TLOCK;if(!e¦¦e.dead¦¦!Z.enemies.includes(e)){if(LKR&&LKR.` |
| 9.0 | 99zzz_di15b.js:50 |  | 3 | 0 | 0 | 0 | 0 | 0 | 667 | `()=>{const e=TG15.e;const on=e&&!e.dead&&performance.now()-TG15.t<DI15` |
| 9.0 | 99zzz_di15d.js:30 |  | 0 | 0 | 0 | 0 | 4 | 1 | 1367 | `dt=>{if(!P¦¦!Z¦¦MODE!=='play'){if(AR15.mesh){AR15.mesh.visible=false;A` |
| 9.0 | 99zzz_rk17.js:35 | ✓ | 0 | 0 | 0 | 2 | 12 | 6 | 1569 | `()=>{const now=performance.now();if(now<ML17.t¦¦!P¦¦MODE!=='play')retu` |
| 8.8 | 17_gfx.js:47 | ✓ | 0 | 0 | 0 | 6 | 8 | 1 | 685 | `dt=>{if(!inDungeon()){STY.p=0;STY.r=0;}STY.t-=dt;if(STY.t<=0)STY.p=Mat` |
| 8.0 | 63_innov.js:40 |  | 0 | 1 | 0 | 1 | 1 | 1 | 521 | `dt=>{if(!BEZ5)return;if(Z!==BEZ5.z)return;BEZ5.t-=dt;const alive=Z.ene` |
| 8.0 | 85_feel.js:53 |  | 0 | 0 | 0 | 2 | 1 | 0 | 600 | `dt=>{if(!P¦¦P.dead¦¦!ST.maxHp)return;const low=P.hp<ST.maxHp*.3;const ` |
| 8.0 | 99zzzzzzzzzzz_net25.js:58 |  | 0 | 0 | 0 | 2 | 1 | 0 | 377 | `dt=>{if(!P)return;NT25.t-=dt;if(NT25.t>0)return;const st=.5-NT25.t;NT2` |
| 6.0 | 61_v15.js:139 |  | 2 | 0 | 0 | 0 | 0 | 0 | 615 | `dt=>{if(!P¦¦!Z¦¦!P.rig)return;const tier=Math.min(6,Math.floor((P.lvl¦` |
| 6.0 | 68_guard.js:17 |  | 0 | 0 | 1 | 1 | 1 | 0 | 447 | `()=>{if(!Z¦¦!Z.inter)return;for(const it of Z.inter){if(it._cw¦¦!it.ac` |
| 5.0 | 48_ui2.js:23 |  | 0 | 0 | 0 | 1 | 1 | 0 | 193 | `()=>{const el=document.getElementById('xqt');if(!el)return;if(first&&P` |
| 5.0 | 63_innov.js:9 |  | 0 | 0 | 0 | 1 | 1 | 0 | 358 | `dt=>{if(!GHZ5)return;GHZ5.t-=dt;P.hp=Math.max(1,Math.min(P.hp,1));P.if` |
| 5.0 | 85_feel.js:55 |  | 0 | 0 | 0 | 1 | 1 | 0 | 144 | `dt=>{if(!P¦¦!P.ail)return;const o=$('#oH');if(!o)return;const dot=P.ai` |
| 5.0 | 87_portrait.js:87 |  | 0 | 0 | 0 | 1 | 1 | 0 | 268 | `()=>{if(!P¦¦!P.load¦¦HMODE!=='mob')return;for(let i=0;i<5;i++){const k` |
| 4.8 | 25_world.js:113 | ✓ | 6 | 0 | 1 | 0 | 0 | 0 | 1156 | `dt=>{if(!Z¦¦!Z.world)return;const ph=(WT.t%480)/480;const n=clamp((Mat` |
| 4.8 | 46_lords.js:88 | ✓ | 4 | 3 | 1 | 0 | 0 | 0 | 1250 | `dt=>{if(!inDungeon()¦¦!P¦¦P.dead¦¦MODE!=='play')return;LD_LPT+=dt;cons` |
| 4.0 | 15_big.js:93 |  | 0 | 1 | 2 | 0 | 0 | 0 | 922 | `dt=>{const R0=Z&&Z.rift;if(!R0¦¦P.dead)return;R0.t-=dt;const alive=Z.e` |
| 4.0 | 21_fun2.js:34 |  | 0 | 0 | 0 | 0 | 2 | 0 | 280 | `dt=>{LBT-=dt;if(inDungeon()&&!P.dead&&P.hp<ST.maxHp*.15&&LBT<=0){LBT=6` |
| 4.0 | 60_final.js:223 |  | 0 | 0 | 0 | 0 | 2 | 0 | 260 | `dt=>{if(!P¦¦!ST.maxHp)return;const f=Math.max(0,Math.min(1,P.hp/ST.max` |
| 4.0 | 99zzz_di15f.js:87 | ✓ | 0 | 0 | 0 | 2 | 5 | 0 | 908 | `()=>{const now=performance.now();if(now<LS15.t¦¦!P¦¦MODE!=='play'¦¦typ` |
| 3.2 | 76_r1.js:126 | ✓ | 0 | 0 | 0 | 3 | 1 | 2 | 469 | `dt=>{if(!QK6.on)return;if(!Z¦¦Z.kind==='town'){QK6.on=false;$('#qk6')&` |
| 3.0 | 13_content.js:227 |  | 0 | 0 | 0 | 1 | 0 | 0 | 528 | `dt=>{const c=P.cos;if(!P.rig)return;if(c.glow&&P.rig.wkey&&!String(P.r` |
| 3.0 | 14_more.js:80 |  | 1 | 0 | 0 | 0 | 0 | 0 | 1049 | `dt=>{X0();const on=P.petUnl&&P.pet!==false;if(!on¦¦!P.rig){if(PET.m){P` |
