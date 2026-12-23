/* ================= HAFTALIK SEFER · çevrimiçi skor tablosu (GitHub Issues) ================= */
const SF_REPO='EmreOzslu/K-l-Mahzeni',SF_BASE=Date.UTC(2026,0,5);
function sfWeek(t){return Math.floor(((t||Date.now())-SF_BASE)/604800000)+1;}
function sfLeft(){const w=sfWeek();const end=SF_BASE+w*604800000;const s=Math.max(0,(end-Date.now())/1000);const d=Math.floor(s/86400),h=Math.floor(s%86400/3600);return d?`${d} gün ${h} sa`:`${h} sa ${Math.floor(s%3600/60)} dk`;}
function sfFloor(w){return 8+((w*3)%9);}function sfSeed(w){return w*7919+1337;}
PERSIST.push('sf');function SFS(){P.sf=P.sf||{w:0,best:0,runs:0,part:0,claimed:{},wins:0};if(P.sf.w!==sfWeek()){P.sf.w=sfWeek();P.sf.best=0;P.sf.runs=0;P.sf.part=0;}return P.sf;}
/* --- koşu --- */
let SFR=null;
function sfStart(){if(NET.on&&NET.peers.length){msg('Haftalık Sefer tek başına oynanır');return;}const w=sfWeek();closePanel();enterFloor(sfFloor(w),sfSeed(w));
 const tot=Z.enemies.filter(e=>!e.dead&&!e.summon).length;SFR={w,z:Z,t0:performance.now(),dmg:0,kills:0,deaths:0,tot:Math.max(1,tot),fin:0};Z.sefer=1;
 banner('Haftalık Sefer · Hafta '+w,'Herkes aynı zindanda · hız, temizlik, hasar · ölüm puan yakar');sfx('vo_win');sfHud();}
function sfT(){return SFR?(performance.now()-SFR.t0)/1000:0;}
function sfScore(){if(!SFR)return null;const t=sfT(),clr=Math.min(1,SFR.kills/SFR.tot),dps=SFR.dmg/Math.max(10,t);
 const pc=Math.round(clr*6000),pt=Math.round(clr*clr*Math.max(0,900-t)*9),pd=Math.round(Math.min(4000,Math.sqrt(dps)*40)),mul=Math.pow(.82,SFR.deaths);
 return{t,clr,dps,pc,pt,pd,mul,sc:Math.round((pc+pt+pd)*mul)};}
function sfHud(){let h=document.getElementById('sfhud');if(!SFR){if(h)h.remove();return;}if(!h){h=document.createElement('div');h.id='sfhud';h.innerHTML='<b>SEFER</b><span></span><button>Bitir</button>';h.querySelector('button').onclick=()=>sfFinish('el');document.body.appendChild(h);}
 const s=sfScore();h.querySelector('span').innerHTML=`${Math.floor(s.t/60)}:${String(Math.floor(s.t%60)).padStart(2,'0')} · %${Math.round(s.clr*100)} · ☠${SFR.deaths} · <em>${s.sc}</em>`;}
XTICK.push(()=>{if(!SFR)return;if(Z!==SFR.z){sfFinish('çıkış');return;}if(SFR.kills>=SFR.tot)sfFinish('temiz');});
setInterval(()=>{try{sfHud();}catch(e){}},500);
{const _dh=dealHit;dealHit=function(e,s,mult,o){const h0=e&&e.hp;const r=_dh.apply(this,arguments);try{if(SFR&&e&&Z===SFR.z){const d=Math.max(0,h0-e.hp);if(d>0&&d<1e9)SFR.dmg+=d;}}catch(x){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);if(was&&SFR&&Z===SFR.z&&!e.summon)SFR.kills++;return r;};}
{const _pd=playerDie;playerDie=function(){if(SFR&&Z===SFR.z&&!P.dead){SFR.deaths++;P.dead=true;P.hp=0;sfx('p_die');shake(.5);P.rig.root.visible=false;msg('<b style="color:#ff6a5a">Sefer · öldün</b> · puan ×0,82');
  after(1.6,()=>{P.dead=false;P.rig.root.visible=true;calcStats();P.hp=ST.maxHp;P.es=ST.maxEs;P.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};P.x=Z.start.x;P.z=Z.start.z;P.ifr=2;updateCamera(0,true);});return;}return _pd.apply(this,arguments);};}
{const _ds=descend;descend=function(){if(SFR&&Z===SFR.z){sfFinish('merdiven');return;}return _ds.apply(this,arguments);};}
function sfFinish(why){if(!SFR||SFR.fin)return;SFR.fin=1;const s=sfScore();const S=SFS();S.runs++;const nb=s.sc>S.best;if(nb)S.best=s.sc;let rw='';
 if(!S.part&&s.clr>=.5){S.part=1;const k=S1();k.kr+=30;k.krT+=30;P.gold+=500+P.lvl*30;rw='Haftalık katılım ödülü: 30 Kül Kristali, '+(500+P.lvl*30)+' altın';}
 const run=SFR;SFR=null;sfHud();save();
 const d=document.createElement('div');d.id='sfres';d.innerHTML=`<div class="in"><h2>Sefer Bitti</h2><div class="sfbig">${s.sc}</div>${nb?'<div class="nb">YENİ HAFTALIK REKOR</div>':''}
 <table><tr><td>Temizlik %${Math.round(s.clr*100)}</td><td>+${s.pc}</td></tr><tr><td>Hız ${Math.floor(s.t/60)}:${String(Math.floor(s.t%60)).padStart(2,'0')}</td><td>+${s.pt}</td></tr><tr><td>Hasar ${Math.round(s.dps)} DPS</td><td>+${s.pd}</td></tr><tr><td>Ölüm ${run.deaths}</td><td>×${s.mul.toFixed(2)}</td></tr></table>
 ${rw?`<p class="rw">${rw}</p>`:''}<p id="sfsend">${CL.tok?'Skor tabloya gönderiliyor…':'Skoru tabloya göndermek için Ayarlar → Bulut Kayıt’tan GitHub anahtarı bağla.'}</p><div class="row"><button class="btn pri" data-sfx="ok">Tamam</button><button class="btn" data-sfx="lb">Skor tablosu</button></div></div>`;
 document.body.appendChild(d);d.querySelector('[data-sfx=ok]').onclick=()=>d.remove();d.querySelector('[data-sfx=lb]').onclick=()=>{d.remove();openX('sefer');};
 if(CL.tok&&nb)sfSubmit(s,run).then(()=>{const e=document.getElementById('sfsend');if(e)e.textContent='Skor tabloya gönderildi ✓';SFLB.t=0;}).catch(er=>{const e=document.getElementById('sfsend');if(e)e.textContent='Gönderilemedi: '+er.message;});
 else if(CL.tok&&!nb){const e=document.getElementById('sfsend');if(e)e.textContent='Haftalık rekorun daha yüksek ('+S.best+'), tablo değişmedi.';}}
/* --- GitHub: her hafta bir başlık, her skor bir yorum --- */
async function sfGH(path,opt={}){const h={'Accept':'application/vnd.github+json'};if(CL.tok&&opt.auth!==false)h.Authorization='Bearer '+CL.tok;if(opt.body)h['Content-Type']='application/json';const r=await fetch('https://api.github.com'+path,{method:opt.method||'GET',headers:h,body:opt.body});
 if(!r.ok)throw new Error(r.status===403||r.status===404?'anahtarda "public_repo" izni yok ya da sınır aşıldı':'GitHub '+r.status);return r.json();}
const SFI={};async function sfIssue(w,create){if(SFI[w])return SFI[w];const L=await sfGH(`/repos/${SF_REPO}/issues?state=all&per_page=100&labels=sefer`,{auth:false}).catch(()=>sfGH(`/repos/${SF_REPO}/issues?state=all&per_page=100&labels=sefer`));
 const t='Haftalık Sefer · Hafta '+w;const f=L.find(i=>i.title===t);if(f)return SFI[w]=f.number;if(!create)return null;
 const n=await sfGH(`/repos/${SF_REPO}/issues`,{method:'POST',body:JSON.stringify({title:t,body:'Ashbelow haftalık sefer skorları. Oyun içinden otomatik yazılır.',labels:['sefer']})});return SFI[w]=n.number;}
async function sfSubmit(s,run){const n=await sfIssue(run.w,true);const o={v:1,w:run.w,n:P.name,c:P.cls,l:P.lvl,sc:s.sc,t:Math.round(s.t),clr:Math.round(s.clr*100),dps:Math.round(s.dps),d:run.deaths,b:(typeof sfBuild8==='function'?sfBuild8():null)};
 await sfGH(`/repos/${SF_REPO}/issues/${n}/comments`,{method:'POST',body:JSON.stringify({body:'```kmsefer\n'+JSON.stringify(o)+'\n```'})});}
const SFLB={t:0,w:0,rows:[],err:'',last:null};
async function sfBoard(w){const n=await sfIssue(w,false);if(!n)return[];let all=[];for(let p=1;p<=3;p++){const L=await sfGH(`/repos/${SF_REPO}/issues/${n}/comments?per_page=100&page=${p}`,{auth:false});all=all.concat(L);if(L.length<100)break;}
 const best={};for(const c of all){const m=/```kmsefer\n(.+?)\n```/s.exec(c.body||'');if(!m)continue;try{const o=JSON.parse(m[1]);if(o.w!==w||!(o.sc>0)||o.sc>60000)continue;o.u=c.user.login;if(!best[o.u]||o.sc>best[o.u].sc)best[o.u]=o;}catch(e){}}
 return Object.values(best).sort((a,b)=>b.sc-a.sc);}
async function sfLoad(force){if(!force&&Date.now()-SFLB.t<120000&&SFLB.w===sfWeek())return;SFLB.t=Date.now();SFLB.w=sfWeek();SFLB.err='';
 try{SFLB.rows=await sfBoard(sfWeek());SFLB.last=await sfBoard(sfWeek()-1);}catch(e){SFLB.err=e instanceof TypeError?T16('Bağlantı yok, sonra yenile','No connection, refresh later'):e.message;}if(PANEL==='x'&&XK==='sefer')renderPanel();sfClaimCheck();}
let SF_ME=null;async function sfMe(){if(SF_ME||!CL.tok)return SF_ME;try{SF_ME=(await sfGH('/user')).login;}catch(e){}return SF_ME;}
async function sfClaimCheck(){const L=SFLB.last;if(!L||!L.length||!P)return;const me=await sfMe();if(!me)return;const S=SFS();const pw=sfWeek()-1;if(S.claimed[pw])return;const rank=L.findIndex(r=>r.u===me);if(rank<0||rank>2)return;
 S.claimed[pw]=1;const R3=[{n:'1.',my:1,kr:150,g:6000,leg:3},{n:'2.',my:0,kr:80,g:3000,leg:2},{n:'3.',my:0,kr:50,g:1500,leg:1}][rank];
 S1().kr+=R3.kr;P.gold+=R3.g;for(let i=0;i<R3.leg;i++)P.inv.push(makeGear(Math.max(2,P.lvl+2),3));if(R3.my)P.inv.push(makeMythic(Math.max(3,P.lvl+2)));if(rank===0)S.wins=(S.wins||0)+1;
 sfx('myth');bigMsg('HAFTANIN '+R3.n+'Sİ','#ffd070');banner(`Hafta ${pw} · ${R3.n} sıra`,`${R3.g} altın, ${R3.kr} Kül Kristali, ${R3.leg} efsanevi${R3.my?', 1 MİTİK':''} · çantanda`);save();}
XP.sefer={t:'Haftalık Sefer',html(){const w=sfWeek(),S=SFS();sfLoad();const rows=SFLB.rows||[];
 let h=`<div class="sfp"><div class="sfh"><div><b>Hafta ${w}</b><small>Bitişe ${sfLeft()} · ${sfFloor(w)}. kat düzeni · herkes aynı zindan</small></div><button class="btn pri" data-sfgo="1">Sefere başla</button></div>
 <div class="sfi"><span>Haftalık rekorun <b>${S.best||'—'}</b></span><span>Deneme <b>${S.runs}</b></span><span>Şampiyonluk <b>${S.wins||0}</b></span></div>
 <small class="sfr">Puan: temizlik (en çok 6000) + hız (temizlikle çarpılır) + hasar (DPS, en çok 4000) · her ölüm ×0,82. Merdivenden inmek ya da “Bitir” seferi kapatır. Haftanın ilk 3’ü: 1. MİTİK + 3 efsanevi + 6000 altın + 150 kristal · 2. 2 efsanevi · 3. 1 efsanevi. Ödül, yeni hafta oyuna girince otomatik gelir.</small>
 <div class="sub">Bu haftanın tablosu ${SFLB.err?'· <span style="color:#ff6a5a">'+esc(SFLB.err)+'</span>':''}</div><div class="sflb">`;
 if(!rows.length)h+=`<small style="opacity:.7">${SFLB.err?'':SFLB.t?'Henüz skor yok. İlk sen ol.':'Yükleniyor…'}</small>`;
 rows.slice(0,25).forEach((r,i)=>{h+=`<div class="sfrow${i<3?' t'+i:''}"><em>${i+1}</em><b>${esc(r.n)}</b><small>${esc((CLASSES[r.c]||{}).n||r.c)} · Sv ${r.l} · @${esc(r.u)}</small><span>%${r.clr} · ${Math.floor(r.t/60)}:${String(r.t%60).padStart(2,'0')} · ☠${r.d}</span><i>${r.sc}</i></div>${i<10&&r.b?`<details class="sfb8"><summary>Build'i incele</summary><div><b>Beceriler:</b> ${(r.b.sk||[]).map(esc).join(' · ')}</div><div>${(r.b.eq||[]).map(q=>`<span class="${rarCls({rar:q.r,kind:'gear'})}">${esc(q.n)}</span>`).join(' · ')}</div></details>`:''}`;});
 h+=`</div>${SFLB.last&&SFLB.last[0]?`<div class="sub">Geçen hafta şampiyonu</div><div class="sfrow t0"><em>1</em><b>${esc(SFLB.last[0].n)}</b><small>@${esc(SFLB.last[0].u)}</small><span></span><i>${SFLB.last[0].sc}</i></div>`:''}
 ${CL.tok?'':`<small class="sfr">Skor göndermek için GitHub anahtarı lazım (Ayarlar → Bulut Kayıt). <a href="https://github.com/settings/tokens/new?scopes=gist,public_repo&description=Kul%20Mahzeni" target="_blank" rel="noopener">gist + public_repo izinli anahtar oluştur</a>. Tabloyu görmek için gerekmez.</small>`}<button class="btn sm" data-sfre="1">Yenile</button></div>`;return h;},
 bind(B){const g=B.querySelector('[data-sfgo]');if(g)g.onclick=sfStart;const r=B.querySelector('[data-sfre]');if(r)r.onclick=()=>{SFLB.rows=[];sfLoad(true);renderPanel();};}};
setTimeout(()=>{try{if(!CMDS.some(c=>c[1]==='Haftalık Sefer'))CMDS.unshift(['⚔','Haftalık Sefer','',()=>openX('sefer')]);}catch(e){}},900);
setTimeout(()=>{try{if(CL.tok)sfLoad();}catch(e){}},8000);
/* kasabada Sefer Ustası */
function sfSpawn(z){if(!z||z.sfN)return;z.sfN=1;const fp=freeSpot(z,40,30);const rig=buildRig({rig:'hum',col:0x5a1a10,skin:0xb88868,eye:0x222222,cloak:0x2a0a06});rig.root.position.set(fp.x,0,fp.z);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});
 z.labels.push({x:fp.x,y:2.2,z:fp.z,t:'Sefer Ustası Rhovan',sub:'Haftalık Sefer'});z.inter.push({kind:'npc3',x:fp.x,z:fp.z,r:1.8,label:'Rhovan · Haftalık Sefer',g:rig.root,act(){rig.yaw.rotation.y=Math.atan2(P.x-fp.x,P.z-fp.z);sfx('ui_tab');openX('sefer');}});}
try{if(TOWN)sfSpawn(TOWN);}catch(e){}
