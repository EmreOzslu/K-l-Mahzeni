/* ================= Alfa 1.8 · DERİNLİK İTİBARI: "o adam o kadar derine inmiş" hissi =================
   Tüm zamanların DP'si kalıcı bir itibar olur ve her yerde görünür:
   (1) 20 basamaklı unvan merdiveni + ilerleme çubuğu   (2) DP ile açılan amblemler (seçilebilir)
   (3) DP ile açılan renk şemaları (--rk18)              (4) minimap satırı ve panel bu renkte parlar
   (5) Gümüş+ ayak altı itibar halkası, Elmas+ nabız atar (6) uzak oyuncunun isim plakasında amblem + unvan rengi
   (7) uzak oyuncu halkası rütbe renginde                 (8) parti çerçevesinde amblem + haftalık DP
   (9) partide "En Derin" işareti                         (10) partiye rekor duyurusu (oda sahibi aktarır)
   (11) her kademede 10 katta bir derinlik mührü          (12) mühür duvarı
   (13) rakip: haftalık tabloda hemen üstündeki arkadaş   (14) geçince afiş
   (15) "N kat daha → rakibi geçersin" ipucu              (16) son 8 haftanın geçmiş çubukları
   (17) kaleye dönüşte sefer özeti                        (18) paylaşım metni (panoya kopyala)
   (19) tabloda amblem/renk/unvan, sen ve rakibin vurgulu, son tablo yerelde saklı
   (20) minimap satırında rakip/rekor mesafesi            (21) Rekabet sekmesi açılınca bayatsa tablo kendiliğinden yenilenir
   (22) parti üyeleri de (yalnız oda sahibi değil) indikleri katın DP'sini kazanır.
   60 FPS: her şey saniyede bir ya da olayla; kare başına yalnız halka nabzı (iki sayı ataması). ================= */
const RK18={
 ti:[[0,'Yüzey Kazıcısı'],[20,'Mum Taşıyıcı'],[50,'Merdiven Sayıcı'],[100,'Merdiven Yürüyücüsü'],[150,'Mahzen Faresi'],[220,'Dehliz Avcısı'],[300,'Kemik Okuyucu'],
  [400,'Kuyu Dinleyen'],[520,'Sessiz Kat'],[700,'Kor Taşıyıcı'],[900,'Mühür Kıran'],[1150,'Derin Ses'],[1500,'Karanlığın Haritacısı'],[1900,'Kül Yemini'],
  [2400,'Dipsiz Bakış'],[3000,'Dip Lordu'],[3700,'Derinliğin Kendisi'],[4500,'Son Basamak'],[5500,'Işıksız'],[7000,'Dipsiz']],
 em:[['◆',0],['▲',50],['✦',100],['☾',300],['✶',700],['❖',900],['♜',1500],['☠',1900],['⚜',3000],['✹',4500]],
 th:[['Bakır','#b87a4a',0],['Tunç','#c8945a',100],['Gümüş','#d8dce8',300],['Altın','#ffd070',700],['Kan Ayı','#ff3a5a',1150],['Elmas','#8fe8ff',1500],['Kükürt','#3fe6c8',2400],['Dip Lordu','#ff7040',3000]],
 t:0,css:'',aura:null,auraP:0,lastAll:-1,rival:null,auto:0,pfMax:null};
PERSIST.push('dp18');
function h18(){if(!P)return null;const H=P.dp18=P.dp18||{};H.ic=H.ic||0;H.th=H.th||0;H.hist=H.hist||[];H.seal=H.seal||{};H.beat=H.beat||{};H.cw=H.cw||'';H.cb=H.cb||0;return H;}
function all18(){const D=dpX17();return D?D.all||0:0;}
function tiI18(s){let i=0;RK18.ti.forEach((x,k)=>{if(s>=x[0])i=k;});return i;}
function tiN18(s){return RK18.ti[tiI18(s)][1];}
/* seçim 0 = otomatik (açılmış en iyisi) */
function emI18(H,s){const best=RK18.em.reduce((b,x,k)=>s>=x[1]?k:b,0);const c=(H&&H.ic)?H.ic-1:best;return RK18.em[c]&&s>=RK18.em[c][1]?c:best;}
function thI18(H,s){const best=RK18.th.reduce((b,x,k)=>s>=x[2]?k:b,0);const c=(H&&H.th)?H.th-1:best;return RK18.th[c]&&s>=RK18.th[c][2]?c:best;}
function myCol18(){const H=h18(),s=all18();return RK18.th[thI18(H,s)][1];}
function myEm18(){const H=h18(),s=all18();return RK18.em[emI18(H,s)][0];}
function mlIc18(){return `<i style="color:${myCol18()};text-shadow:0 0 6px ${myCol18()}">${myEm18()}</i>`;}
function rowCol18(r){const a=r.a||r.s||0,i=r.th?r.th-1:RK18.th.reduce((b,x,k)=>a>=x[2]?k:b,0);return (RK18.th[i]&&a>=RK18.th[i][2]?RK18.th[i]:RK18.th[0])[1];}
function rowEm18(r){const a=r.a||r.s||0,i=r.ic?r.ic-1:RK18.em.reduce((b,x,k)=>a>=x[1]?k:b,0);return (RK18.em[i]&&a>=RK18.em[i][1]?RK18.em[i]:RK18.em[0])[0];}
function remDp18(r){const d=r&&r.dp18;if(!d)return null;const a=d[0]||0;return{a,b:d[1]||0,em:rowEm18({a,ic:d[2]}),col:rowCol18({a,th:d[3]}),ti:tiN18(a)};}
/* ---- CSS ---- */
(function(){const st=document.createElement('style');st.textContent=`
:root{--rk18:#b87a4a}
#ml17{border-color:color-mix(in srgb,var(--rk18) 45%,transparent)!important;box-shadow:0 0 10px color-mix(in srgb,var(--rk18) 25%,transparent)}
#ml17 .r18{color:var(--rk18);opacity:.95}
.rk18 .hd{display:flex;gap:12px;align-items:center;padding:10px;border:1px solid color-mix(in srgb,var(--rk18) 50%,transparent);border-radius:10px;background:linear-gradient(90deg,color-mix(in srgb,var(--rk18) 16%,transparent),transparent);box-shadow:0 0 16px color-mix(in srgb,var(--rk18) 20%,transparent) inset}
.rk18 .bem{font-size:40px;line-height:1;color:var(--rk18);text-shadow:0 0 14px var(--rk18);min-width:46px;text-align:center}
.rk18 .ttl{font-size:17px;font-weight:700;color:var(--rk18)}
.rk18 small{display:block;opacity:.85}
.rk18 .bar{height:6px;border-radius:3px;background:#0006;overflow:hidden;margin-top:5px}.rk18 .bar i{display:block;height:100%;background:var(--rk18)}
.rk18 h4{margin:12px 0 5px;font-size:13px;letter-spacing:.06em;opacity:.8;text-transform:uppercase}
.rk18 .pick{display:flex;flex-wrap:wrap;gap:5px}
.rk18 .pick button{min-width:34px;height:32px;border-radius:7px;border:1px solid #fff3;background:#0005;color:#eee;font-size:16px;padding:0 7px}
.rk18 .pick button.on{border-color:var(--rk18);box-shadow:0 0 8px var(--rk18)}
.rk18 .pick button.lk{opacity:.28}
.rk18 .pick .sw{width:30px;padding:0}
.rk18 .seal{display:grid;grid-template-columns:62px 1fr;gap:3px 6px;align-items:center;font-size:12px}
.rk18 .seal div{display:flex;flex-wrap:wrap;gap:2px}.rk18 .seal b{width:10px;height:10px;border-radius:2px;background:#fff1;display:inline-block}
.rk18 .seal b.on{background:var(--rk18);box-shadow:0 0 4px var(--rk18)}
.rk18 .hist{display:flex;align-items:flex-end;gap:4px;height:58px;padding:2px 0}
.rk18 .hist div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:10px;height:100%}
.rk18 .hist i{display:block;width:100%;background:color-mix(in srgb,var(--rk18) 70%,#000);border-radius:3px 3px 0 0;min-height:2px}
.rk18 .hist div.cur i{background:var(--rk18)}
.rk18 .rkl>div.riv{outline:1px dashed #ff8a5a;background:#ff8a5a14}
.rk18 .rkl>div.me{outline:1px solid var(--rk18);background:color-mix(in srgb,var(--rk18) 12%,transparent)}
.rk18 .rkl u{text-decoration:none;font-size:11px;opacity:.85;margin-left:4px}
.rk18 .riv18{padding:7px 9px;border-radius:8px;background:#ff8a5a18;border:1px solid #ff8a5a55;margin-top:8px}
.lbl.pl .rb18{font-style:normal;margin-right:3px;text-shadow:0 0 5px currentColor}
.lbl.pl .rt18{display:block;font-size:9px;opacity:.9;letter-spacing:.04em}
#pfrm .d18{display:block;font-size:10px;opacity:.95}#pfrm .d18 i{font-style:normal}
#pfrm .dp18{color:#ffd070;font-weight:700;margin-left:3px}`;document.head.appendChild(st);})();
/* ---- (16) haftalık geçmiş + (3) tema değişkeni + (5) aura: saniyede bir ---- */
function auraUp18(){const s=all18();if(!P||!P.rig||s<300){if(RK18.aura&&RK18.aura.parent)RK18.aura.parent.remove(RK18.aura);return;}
 const col=myCol18();if(!RK18.aura){RK18.aura=new THREE.Mesh(FXG.ring,fadeMat(0xffffff,.32));RK18.aura.rotation.x=-Math.PI/2;RK18.aura.position.y=.035;RK18.aura.scale.setScalar(.85);RK18.aura.renderOrder=2;}
 if(RK18.aura.userData.c!==col){RK18.aura.userData.c=col;RK18.aura.material.color.set(col);}
 if(RK18.aura.parent!==P.rig.root)P.rig.root.add(RK18.aura);RK18.auraP=s>=1500?1:0;}
XTICK.push(dt=>{const A=RK18.aura;if(A&&RK18.auraP&&A.parent){const t=performance.now()*.003;const k=Math.sin(t);A.scale.setScalar(.85+k*.07);A.material.opacity=.26+k*.1;}
 const now=performance.now();if(now<RK18.t||!P||MODE!=='play')return;RK18.t=now+1000;
 const H=h18(),D=dpX17();if(!H||!D)return;
 if(H.cw!==D.w){if(H.cw&&H.cb){H.hist.push([H.cw,H.cb]);if(H.hist.length>8)H.hist.shift();}H.cw=D.w;H.cb=0;H.beat={};}
 if(D.best>H.cb)H.cb=D.best;
 const col=myCol18();if(col!==RK18.css){RK18.css=col;document.documentElement.style.setProperty('--rk18',col);}
 auraUp18();
 /* (10) rekor duyurusu */
 if(RK18.lastAll>=0&&D.all>RK18.lastAll&&NET.on){try{bcast({k:'dp18',i:NET.pid,n:P.name,s:D.all,f:D.f,em:myEm18(),c:col});}catch(e){}}
 RK18.lastAll=D.all;
 rival18();});
/* ---- (13)(14)(15) rakip ---- */
function rival18(){const H=h18(),D=dpX17();const rows=(DPLB17.rows||[]).filter(r=>r.n!==P.name);let riv=null;
 for(const r of rows){if(r.s>D.best&&(!riv||r.s<riv.s))riv=r;}
 /* geçilenler: tabloda benden düşük olup daha önce üstümde olanlar */
 for(const r of rows){if(D.best>r.s&&H.beat[r.n]===0){H.beat[r.n]=1;banner('Geçtin: '+esc(r.n),`Bu hafta ${D.best} DP · o ${r.s} DP`);try{sfx('streak');}catch(e){}}
  else if(r.s>=D.best&&H.beat[r.n]==null)H.beat[r.n]=0;}
 RK18.rival=riv;}
function need18(target){if(!Z||Z.kind!=='dungeon'||!Z.floor)return null;const m=RK17.mult(P.tier||0)*10;const F=Math.floor(target/m)+1;return Math.max(0,F-Z.floor);}
function ml18(){try{const D=dpX17(),r=RK18.rival;if(r){const n=need18(r.s);return ` · <span class="r18">⚔ ${esc((r.n||'?').slice(0,10))}${n!=null?` ${n||1} kat`:` ${r.s}`}</span>`;}
 if(Z&&Z.kind==='dungeon'){const n=need18(D.all);if(n>0)return ` · <span class="r18">rekora ${n} kat</span>`;return ` · <span class="r18">rekor bölgesi</span>`;}
 return ` · <span class="r18">${tiN18(D.all)}</span>`;}catch(e){return'';}}
/* ---- (11) mühürler + (17) sefer özeti + (22) parti üyesi de puan alır ---- */
// Gecikmeli sefer/rekor işleri başladıkları karaktere aittir; yeni yuvaya taşınmaz.
function seal18(z,owner=P,t=owner?.tier||0){if(MODE!=='play'||P!==owner||!owner||!z||z.kind!=='dungeon'||z.kuyu||!z.floor)return;const H=h18();const top=Math.floor(z.floor/10)*10;let got=null;
 for(let f=10;f<=top;f+=10){const k=t+'_'+f;if(!H.seal[k]){H.seal[k]=Date.now();got=f;}}
 if(got)setTimeout(()=>{try{if(MODE==='play'&&P===owner&&(P.tier||0)===t){banner('Derinlik Mührü',`Kademe ${tierN17()} · ${got}. kat mühürlendi`);sfx('drop4');}}catch(e){}},2600);}
{const _sz=switchZone;let previousOwner=null;switchZone=function(z){const prev=Z,was=previousOwner;const r=_sz.apply(this,arguments);const owner=P,t=owner?.tier||0;previousOwner=owner;try{const H=h18(),D=dpX17();
  if(z&&z.kind==='dungeon'&&!z.an){if(!H.run||(prev&&prev.kind==='town')||was!==owner)H.run={f0:z.floor,a0:D.all,b0:D.best,fm:z.floor,t0:Date.now()};if(z.floor>H.run.fm)H.run.fm=z.floor;setTimeout(()=>seal18(z,owner,t),1300);
   if(NET&&NET.on&&!NET.host)setTimeout(()=>{if(MODE==='play'&&P===owner&&(P.tier||0)===t)dpClient18(z);},1250);}
  else if(z&&z.kind==='town'&&H.run&&prev&&prev.kind==='dungeon'&&was===owner){const R=H.run;H.run=null;setTimeout(()=>{if(MODE==='play'&&P===owner&&Z===z)runSum18(R);},900);}}catch(e){}return r;};}
/* oda sahibi olmayan parti üyesi: dpCheck17 onları atlıyor; aynı kuralla puanı burada yaz */
function dpClient18(z){try{if(!z||z.kind!=='dungeon'||z.kuyu||Z!==z)return;const D=dpX17(),s=dpOf17(z);if(s<=D.best)return;D.best=s;D.wf=z.floor;D.wt=P.tier||0;
 if(s>D.all){D.all=s;D.f=z.floor;D.t=P.tier||0;banner('Yeni Derinlik Rekoru',`${s} DP · ${mahzen17(z)} · parti ile`);try{sfx('streak');}catch(e){}}
 else msg(`<b style="color:#ffd070">Haftalık rekor</b> · ${s} DP`);try{save();}catch(e){}}catch(e){}}
function runSum18(R){const D=dpX17();const da=D.all-R.a0,db=D.best-R.b0,min=Math.max(1,Math.round((Date.now()-R.t0)/60000));
 msg(`<b style="color:var(--rk18)">Sefer özeti</b> · ${R.f0}→${R.fm}. kat · ${min} dk${db>0?` · hafta <b>+${db} DP</b>`:''}${da>0?` · <b style="color:#ffd070">tüm zamanlar +${da}</b>`:''}${RK18.rival?` · rakip ${esc(RK18.rival.n)}: ${RK18.rival.s} DP`:''}`);}
/* ---- (6)(7) uzak oyuncu: DP bilgisini konum paketine ekle (eski istemciler yok sayar) ---- */
{const _bc=bcast;bcast=function(m,un,except){try{if(m&&m.k==='ps'&&m.i===NET.pid&&P){const H=h18(),D=dpX17(),s=D.all||0;m.d8=[s,D.best||0,emI18(H,s)+1,thI18(H,s)+1];}}catch(e){}return _bc.apply(this,arguments);};}
function remRing18(r){const d=remDp18(r);if(!d||!r.ring18||r.ring18.userData.c===d.col)return;r.ring18.userData.c=d.col;r.ring18.material.color.set(d.col);r.ring18.material.opacity=d.a>=1500?.55:d.a>=300?.45:.35;}
{const _nb=netBuildRemote;netBuildRemote=function(r,m){const out=_nb.apply(this,arguments);try{const root=r.rig&&r.rig.root;if(root){r.ring18=null;for(const c of root.children)if(c.isMesh&&c.geometry===FXG.ring){r.ring18=c;break;}if(r.ring18)r.ring18.userData.c=null;remRing18(r);}}catch(e){}return out;};}
{const _np=netPS;netPS=function(p,m){const out=_np.apply(this,arguments);try{const r=NET.remote[m.i];if(!r||m.i===NET.pid)return out;if(Array.isArray(m.d8))r.dp18=m.d8;
  const d=remDp18(r);if(r.el&&d){const sg=r.lh+'|'+d.em+d.col+d.ti;if(r.b18!==sg){r.b18=sg;const o=r.el.querySelectorAll('.rb18,.rt18');o.forEach(x=>x.remove());
   r.el.insertAdjacentHTML('afterbegin',`<em class="rb18" style="color:${d.col}">${d.em}</em>`);r.el.insertAdjacentHTML('beforeend',`<span class="rt18" style="color:${d.col}">${esc(d.ti)} · ${d.a} DP</span>`);}}
  remRing18(r);}catch(e){}return out;};}
/* ---- (10) duyuru alımı: oda sahibi diğerlerine aktarır ---- */
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='dp18'){try{if(NET.host)bcast(m,false,p);if(m.i!==NET.pid){msg(`<b style="color:${/^#[0-9a-f]{6}$/i.test(m.c||'')?m.c:'#ffd070'}">${esc(String(m.em||'◆').slice(0,2))} ${esc(m.n||'Oyuncu')}</b> yeni derinlik rekoru: <b>${(+m.s)|0} DP</b> · ${(+m.f)|0}. kat`);try{sfx('ui_tab');}catch(e){}}}catch(e){}return;}return _nr.apply(this,arguments);};}
/* ---- (8)(9) parti çerçeveleri: yeniden kurulduğu anda süsle ---- */
{const _pf=partyFrames,rankHtml=new WeakMap();partyFrames=function(dt){const out=_pf.apply(this,arguments);try{if(PF_T!==.25)return out;const el=document.getElementById('pfrm');if(!el||el.classList.contains('hide'))return out;
  const ds=[],kids=el.children;let mx=all18(),who=-1;for(const k in NET.remote){if(!Object.prototype.hasOwnProperty.call(NET.remote,k))continue;if(ds.length===3)break;const d=remDp18(NET.remote[k]),i=ds.length;ds.push(d);if(d&&d.a>mx){mx=d.a;who=i;}}
  ds.forEach((d,i)=>{const k=kids[i];if(!k)return;const b=k.querySelector('.pfi');if(!b)return;
   const h=d?`<small class="d18" style="color:${d.col}"><i>${d.em}</i> ${esc(d.ti)}<span class="dp18">${d.b} DP</span>${i===who?' · <b style="color:#ffd070">⬇ En Derin</b>':''}</small>`:'';
   if(rankHtml.get(b)===h)return;const old=b.querySelector('.d18');if(old)old.remove();if(h)b.insertAdjacentHTML('beforeend',h);rankHtml.set(b,h);});}catch(e){}return out;};}
/* ---- (18) paylaşım ---- */
function share18(){const D=dpX17();const t=`Ashbelow · ${P.name} · ${myEm18()} ${tiN18(D.all)} · ${rank17(D.all)[1]}\nTüm zamanlar ${D.all} DP (kat ${D.f||'-'}, Kademe ${tierN17()}) · Bu hafta ${D.best} DP\nBeni geçebilir misin?`;
 const ok=()=>msg('Derinlik kartı panoya kopyalandı');try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,()=>msg(esc(t).replace(/\n/g,'<br>')));return;}}catch(e){}msg(esc(t).replace(/\n/g,'<br>'));}
/* ---- (19) son tablo yerelde ---- */
try{const c=JSON.parse(localStorage.getItem('km_dplb18')||'null');if(c&&c.w===weekNo()&&Array.isArray(c.rows)&&!DPLB17.rows.length){DPLB17.rows=c.rows;DPLB17.t=c.t||0;}}catch(e){}
{const _f=dpFetch17;dpFetch17=async function(){const r=await _f.apply(this,arguments);try{if(DPLB17.rows.length)localStorage.setItem('km_dplb18',JSON.stringify({w:weekNo(),t:DPLB17.t,rows:DPLB17.rows}));rival18();}catch(e){}return r;};}
/* ---- panel ---- */
function rkHTML18(){const H=h18(),D=dpX17(),s=D.all||0,rk=rank17(s),ti=tiI18(s),nx=RK18.ti[ti+1];const ei=emI18(H,s),hi=thI18(H,s);
 if(Date.now()-DPLB17.t>300000&&!DPLB17.busy&&!NET.room&&Date.now()-RK18.auto>300000){RK18.auto=Date.now();setTimeout(()=>{try{dpFetch17();}catch(e){}},60);}
 const pr=nx?Math.round((s-RK18.ti[ti][0])/(nx[0]-RK18.ti[ti][0])*100):100;
 let h=`<div class="rk17 rk18"><div class="hd"><div class="bem">${RK18.em[ei][0]}</div><div style="flex:1"><div class="ttl">${RK18.ti[ti][1]}</div>
  <small>Rütbe <b style="color:${rk[2]}">${rk[1]}</b> · unvan ${ti+1}/20 · tüm zamanlar <b>${s} DP</b> (kat ${D.f||'-'})</small>
  <small>Bu hafta <b>${D.best} DP</b>${nx?` · sonraki unvan <b>${nx[1]}</b>: ${nx[0]-s} DP`:' · merdivenin dibi'}</small><div class="bar"><i style="width:${pr}%"></i></div></div></div>`;
 const R=RK18.rival;h+=R?`<div class="riv18">⚔ Rakibin <b>${esc(R.n)}</b> · bu hafta ${R.s} DP (sen ${D.best})${need18(R.s)!=null?` · <b>${need18(R.s)||1} kat daha</b> inersen geçersin`:''}</div>`:(DPLB17.rows.length?'<div class="riv18">Bu hafta tablonun tepesindesin. Koru.</div>':'');
 h+=`<h4>Amblem</h4><div class="pick">${RK18.em.map((e,i)=>`<button data-rk18="ic${i}" class="${i===ei?'on':''}${s<e[1]?' lk':''}" title="${e[1]} DP">${e[0]}</button>`).join('')}</div>`;
 h+=`<h4>Renk şeması</h4><div class="pick">${RK18.th.map((e,i)=>`<button data-rk18="th${i}" class="sw${i===hi?' on':''}${s<e[2]?' lk':''}" title="${e[0]} · ${e[2]} DP" style="background:${e[1]}">${s<e[2]?'⚿':''}</button>`).join('')}</div>`;
 h+=`<div class="row"><button class="btn" data-rk18="sh">Derinlik kartını kopyala</button></div>`;
 /* geçmiş */
 const hs=H.hist.slice(-7).concat([[D.w,Math.max(H.cb,D.best)]]),mx=Math.max(1,...hs.map(x=>x[1]));
 h+=`<h4>Son haftalar</h4><div class="hist">${hs.map((x,i)=>`<div class="${i===hs.length-1?'cur':''}"><small>${x[1]||''}</small><i style="height:${Math.round(x[1]/mx*44)}px"></i><small>${i===hs.length-1?'bu':String(x[0]).slice(-2)}</small></div>`).join('')}</div>`;
 /* mühür duvarı */
 const cols=Math.min(MAXFLOOR,Math.max(50,Math.ceil(((D.f||0)+10)/10)*10))/10;
 h+=`<h4>Derinlik mühürleri</h4><div class="seal">${TIERS.map((T,t)=>{let c=0,b='';for(let k=1;k<=cols;k++){const on=!!H.seal[t+'_'+k*10];if(on)c++;b+=`<b class="${on?'on':''}" title="${k*10}. kat"></b>`;}return `<span>${(T.n||'').split('·')[0].trim()} · ${c}</span><div>${b}</div>`;}).join('')}</div>`;
 /* tablo */
 h+=`<h4>Haftalık arkadaş tablosu</h4><div class="row"><button class="btn pri" data-rk17="f">${DPLB17.busy?'Yükleniyor…':'Tabloyu yenile'}</button>${DPLB17.t?`<small style="align-self:center;opacity:.7">${Math.max(0,Math.round((Date.now()-DPLB17.t)/60000))} dk önce</small>`:''}</div><div class="rkl">`;
 h+=DPLB17.rows.length?DPLB17.rows.map((r,i)=>{const c=rowCol18(r),me=r.n===P.name,rv=R&&r.n===R.n;return `<div class="${me?'me':''}${rv?' riv':''}"><span>${i+1}.</span><i style="color:${c};text-shadow:0 0 5px ${c}">${rowEm18(r)}</i><b style="color:${c}">${esc(r.n||'?')}</b><small>${tiN18(r.a||r.s)}${rv?' · <u>⚔ rakip</u>':''} · ${CLASSES[r.c]?CLASSES[r.c].n:''} · Sv ${r.l||'?'} · kat ${r.f||'?'} · K${(r.t||0)+1}</small><em>${r.s}</em></div>`;}).join(''):'<small>Tabloyu yenile; arkadaşların bu hafta indikçe burada görünür.</small>';
 h+=`</div><p style="opacity:.75;font-size:12px">Puan = mahzen derinliği × kademe çarpanı (I ×1 · II ×1,75 · III ×2,5 · IV ×3,25). Unvan, amblem ve renkler tüm zamanların DP'siyle açılır ve kaybolmaz; tablo her hafta sıfırlanır.</p></div>`;
 return h;}
{const _rk=rkHTML17;rkHTML17=function(){try{return rkHTML18();}catch(e){console.error(e);return _rk.apply(this,arguments);}};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rk18]');if(!b)return;e.stopPropagation();const v=b.dataset.rk18,H=h18(),s=all18();
 if(v==='sh'){share18();return;}
 if(v.startsWith('ic')){const i=+v.slice(2);if(s<RK18.em[i][1]){msg(`${RK18.em[i][0]} amblemi ${RK18.em[i][1]} DP'de açılır`);return;}H.ic=i+1;}
 else if(v.startsWith('th')){const i=+v.slice(2);if(s<RK18.th[i][2]){msg(`${RK18.th[i][0]} şeması ${RK18.th[i][2]} DP'de açılır`);return;}H.th=i+1;}
 RK18.t=0;ML17.s='';try{sfx('ui_tab');save();}catch(e){}renderPanel();},true);
