/* ================= Alfa 1.2 · İçerik
   • Düşman çeşitliliği: aynı türün her örneği belirlenimci ton/boy farkı alır; 100. kattan sonra "kadim" varyant (koyu gövde, kor gözler, +%10 boy)
   • Müzik çeşitliliği: mahzen müziği bölgeye göre farklı tempo/perde ve süzgeçle çalar (5 bölge, açık dünya, gece)
   • Sinematik prolog: anlatıcı ve kapı anlarında sinema bantları + yakın kamera
   • Beceri gücü tablosu (Kodeks → Beceri gücü): sınıfın tüm becerilerinin mevcut donanımla tahmini vuruş/sn karşılaştırması (meta dışı build ölçümü)
   • 3 yeni görev veren: Oduncu Kerrick (kaynak topla), Simyacı Ysolt (tezgâhta işlem), Avcı Dorn (açık dünyada av) ================= */
/* ---- düşman çeşitliliği ---- */
const VAR12={c:new THREE.Color(),h:{h:0,s:0,l:0}};
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(!e||e.boss||!e.rig||!z||z.kind!=='dungeon')return e;
  const h1=hash2(Math.floor(x*13),Math.floor(y*13),(z.floor|0)+7),h2=hash2(Math.floor(y*11),Math.floor(x*17),(z.floor|0)+3);const kad=(z.floor|0)>=100&&h1<.22;
  const sc=(kad?1.1:1)*(.93+h2*.14);if(!isFinite(sc)||!isFinite(h1))return e;e.rig.root.scale.multiplyScalar(sc);
  const m=e.rig.mats&&e.rig.mats[0];if(m&&m.color){m.color.getHSL(VAR12.h);m.color.setHSL((VAR12.h.h+(h1-.5)*.06+1)%1,clamp(VAR12.h.s*(.85+h2*.3),0,1),clamp(VAR12.h.l*(kad?.55:.88+h1*.24),0,1));}
  if(kad){e.kad12=1;if(e.rig.eye&&e.rig.eye.color)e.rig.eye.color.setHex(0xff6a1a);e.name='Kadim '+(e.name||'');e.max*=1.25;e.hp=e.max;}}catch(x){}return e;};}
/* ---- müzik çeşitliliği ---- */
const MV12={act:[[1,18000],[.96,9000],[.92,6000],[1.04,12000],[.88,4200]],k:''};
setInterval(()=>{try{if(typeof MU6==='undefined'||!MU6.d||!AU.ctx)return;let r=1,f=18000;
 if(Z&&Z.world){r=.94;f=(typeof WT!=='undefined'&&WT.night)?2600:7000;}else if(Z&&Z.kind==='dungeon'){const a=MV12.act[clamp(Z.act|0,0,4)];r=a[0];f=a[1];}
 const k=r+'|'+f;if(k===MV12.k)return;MV12.k=k;MU6.d.preservesPitch=false;MU6.d.mozPreservesPitch=false;MU6.d.webkitPreservesPitch=false;MU6.d.playbackRate=r;
 if(typeof DMF!=='undefined'&&DMF&&DMF.frequency)DMF.frequency.setTargetAtTime(f,AU.ctx.currentTime,1.2);}catch(e){}},1500);
/* ---- sinematik prolog ---- */
{const _ps=proStart10;proStart10=function(){const r=_ps.apply(this,arguments);try{cine(5.5);document.body.classList.add('cine11');setTimeout(()=>document.body.classList.remove('cine11'),5500);}catch(e){}return r;};}
{const _pg=proGate10;proGate10=function(){const r=_pg.apply(this,arguments);try{cine(3);}catch(e){}return r;};}
/* ---- beceri gücü tablosu ---- */
{const _cx=XP.codex;_cx.tabs.push(['sk12','Beceri gücü']);const _h=_cx.html;_cx.html=function(){if((PTAB||'c')!=='sk12')return _h.apply(this,arguments);
 const L=[];for(const k of(CLASSES[P.cls].sk||[])){const sk=SKILLS[k];if(!sk)continue;let s;try{s=skillInst(k);}catch(e){continue;}let h=0;for(const el of ELS)h+=s.pk[el]||0;
  const cr=Math.min(1,(s.crit||0)/100),hit=h*(1+cr*((ST.critM||1.5)-1));const per=s.atk?1/(1.45*s.rate):1/(s.rate||1);const cyc=Math.max(per,(sk.cd||0)*(s.cdM||1)*(1-(ST.cdr||0)/100));
  const area=/area|aoe/.test((sk.tags||[]).join(','))||['arc','circle','cone','ground','line'].includes(sk.a);L.push({n:sk.n,lv:sk.lvl||1,hit,dps:hit/cyc,cost:s.cost||0,area,own:P.load.includes(k)});}
 L.sort((a,b)=>b.dps-a.dps);const mx=L.length?L[0].dps:1;
 return`<div class="cdx10"><h3>Beceri gücü (mevcut donanım ve pasiflerle)</h3><p>Vuruş/sn = vuruş × kritik ortalaması ÷ max(saldırı süresi, bekleme). Alan becerileri kalabalıkta kat kat artar. Takılı olanlar ●.</p>
 <table style="width:100%;font-size:12px;border-collapse:collapse"><tr style="opacity:.7"><td>Beceri</td><td>Sv</td><td>Vuruş</td><td>Vuruş/sn</td><td></td></tr>${L.map(x=>`<tr><td>${x.own?'● ':''}${esc(x.n)}${x.area?' <small>(alan)</small>':''}</td><td>${x.lv}</td><td>${fmtN7?fmtN7(Math.round(x.hit)):Math.round(x.hit)}</td><td>${Math.round(x.dps)}</td><td style="width:30%"><i style="display:block;height:6px;background:#ffb060;width:${Math.round(x.dps/mx*100)}%"></i></td></tr>`).join('')}</table></div>`;};}
/* ---- yeni görev verenler ---- */
Object.assign(QG10,{
 kerem:{n:'Oduncu Kerrick',sub:'Odun deposu',col:0x5a3a20,skin:0xc09070,pads:0x6a4a2a,wpn:'axe',x:31,y:30,need:p=>40+Math.min(60,p.n*10),goal:'açık dünyada odun/taş topla',ev:'gather',
  intro:['Kalenin ocakları sönmesin diye odun lazım. Dışarıdaki ağaçlar kül tutmuş ama yanar. Topla, getir.'],run:['Balta sallamadan odun olmaz.'],end:['Bu kış ocaklar yanacak. Üssüne de iyi bak.']},
 sevda:{n:'Simyacı Ysolt',sub:'Kül simyası',col:0x3a2a4a,skin:0xd0a888,hood:0x2a1e3a,x:17,y:22,need:p=>3,goal:'Üretim Tezgâhı\'nda işlem yap',ev:'craft',
  intro:['Kül her şeyi bozar ama doğru elde her şeyi de dönüştürür. Tezgâhta üç iş çıkar, eline bakayım.'],run:['Sabır. Kor acele edeni yakar.'],end:['Elin yatkın. Bu formülleri sakla.']},
 dogan:{n:'Avcı Dorn',sub:'Bozkır avcısı',col:0x4a4a2a,skin:0xb88a60,hood:0x3a3a1e,wpn:'bow',x:35,y:26,need:p=>25+Math.min(50,p.n*5),goal:'açık dünyada canavar avla',ev:'wkill',
  intro:['Bozkır her gece daha kalabalık. Kalenin kapısına dayanmadan sürüyü incelt.'],run:['Rüzgârı arkana al, sessiz yürü.'],end:['Bu gece kapıda daha az uluma var. Al, hakkın.']}});
try{tq10();}catch(e){}
{const _g=gather11;gather11=function(nd){const cd=nd&&nd.cd>0;const m0=(P.mats.odun||0)+(P.mats.tas||0);const r=_g.apply(this,arguments);try{if(!cd)qgEvent10('gather',(P.mats.odun||0)+(P.mats.tas||0)-m0);}catch(e){}return r;};}
{const _td=tzDone;tzDone=function(t){const r=_td.apply(this,arguments);try{qgEvent10('craft');}catch(e){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&e.dead&&Z&&Z.world&&!e.pvp)qgEvent10('wkill');}catch(x){}return r;};}
