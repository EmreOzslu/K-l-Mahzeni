/* 731 · V9-B21 · Hız koşusu: beş katlık parkur, günün tohumu herkeste aynı. Yanında kendi en iyi koşunun hayaleti koşar.
   Kat kurulurken Math.random da tohumlanır: haritadan sonra eklenen düşman ve olaylar da aynı çıkar.
   Hayalet: 0,2 sn'de bir konum (kat başına ≤ 3000 nokta, km_hiz731), tek çizim çağrısı, çarpışmaz. Süre oyun saatidir; duraklatınca durur. Kapatma: ?c731=0 */
const HIZ731=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(731)&&acik710(730),KEY='km_hiz731',N=5,AD=.2;
 const gun=()=>Math.floor(Date.now()/864e5);
 const PARK=[1,11,21,31,41];/* parkurun ilk katı */
 const tohum=(g,f)=>(Math.imul(g*1009+f*31+7,2654435761)>>>1)%1e9+1;
 let D={};try{D=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){D={};}
 const yaz=()=>{try{for(const k in D)if(D[k].g!==gun())delete D[k].iz;localStorage.setItem(KEY,JSON.stringify(D));}catch(e){try{for(const k in D)delete D[k].iz;localStorage.setItem(KEY,JSON.stringify(D));}catch(_){}}};
 const sure=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1).replace('.',T(',','.'));};
 const fark=d=>`<b style="color:${d<=0?'#9fd88a':'#ff8a6a'}">${d<=0?'−':'+'}${Math.abs(d).toFixed(1).replace('.',T(',','.'))}</b>`;
 const S={r:null,t:0,kt:0,iz:null,n:0,ara:[],g:null,gt:0,son:null};
 const key=(c,f)=>c+f;
 const run=(f0,g)=>({ad:'hiz',f0,g,kat:i=>({f:f0+i,seed:tohum(g,f0+i),ad:T('Hız koşusu','Speed run')+` · ${i+1}/${N}`}),lanet:()=>[],
  girdi(i,z){S.kt=0;S.iz=[];S.n=0;S.z=z;hayalet(z,i);after(.5,()=>{if(Z===z)msg(`<b style="color:#e8c890">${T('Hız koşusu','Speed run')} ${i+1}/${N}</b> · ${sure(S.t)}${S.best?' · '+T('en iyin','your best')+' '+sure(S.best.t):''}`);});},
  gecti(i){S.izler[i]=S.iz;S.ara[i]=S.t;const b=S.best&&S.best.ara&&S.best.ara[i];msg(`${T('Kat','Floor')} ${i+1} · ${sure(S.t)} ${b?fark(S.t-b):''}`);},
  sonraki(i){if(i<N-1)return true;bitir();return false;},
  bitti(n){sil();if(n!=='bitti'&&n!=='yeni')msg(T('Hız koşusu yarıda kaldı.','Speed run abandoned.'));S.r=null;}});
 function bitir(){const r=S.r,k=key(P.cls,r.f0),o=D[k],t=S.t,ilk=!o||o.g!==r.g,yeni=ilk||t<o.t;S.son={t,f0:r.f0,yeni,eski:ilk?null:o.t};if(yeni){D[k]={t,g:r.g,ara:S.ara.slice(),iz:S.izler.map(x=>x||[]),en:Math.min(t,o&&o.en||1e9)};yaz();TABLO730.yaz('hiz'+r.f0,{t:Math.round(t*10)/10,g:r.g,f:r.f0});}
  if(ilk){const a=Math.round(60+P.lvl*20);P.gold+=a;}
  YOL730.son('bitti');sfx('vo_win');goTown();save();const s=S.son;after(1,()=>modal(`<div class="rcw iki719"><small>${T('Hız koşusu bitti','Speed run finished')} · ${r.f0}–${r.f0+N-1}</small><h3>${sure(s.t)}</h3><p>${s.eski?fark(s.t-s.eski)+' '+T('günün en iyine göre','against today’s best'):T('Günün ilk süresi. Bir dahaki koşuda hayaletin yanında olacak.','First time of the day. Your ghost runs beside you next time.')}</p><p>${S.ara.map((x,i)=>`${i+1}. ${sure(x-(S.ara[i-1]||0))}`).join(' · ')}</p><div class="row"><button class="btn pri" data-h731="1">${T('Yeniden koş','Run again')}</button><button class="btn" data-h731="0">${T('Kapat','Close')}</button></div></div>`,o=>o.querySelectorAll('[data-h731]').forEach(b=>b.onclick=()=>{modalClose();if(b.dataset.h731==='1')basla(r.f0);})));}
 function acikMi(f0){return f0===1||(P.maxFloor||1)>=f0+N-1;}
 function basla(f0){if(!AK)return false;if(NET.on){msg(T('Hız koşusu tek kişiliktir.','The speed run is solo.'));return false;}if(!acikMi(f0)){msg(T('Bu parkurun son katına önce bir kez inmelisin.','Reach the last floor of this course once first.'));return false;}
  if(YOL730.var)YOL730.son('yeni');const r=run(f0,gun());S.r=r;S.t=0;S.ara=[];S.izler=[];const o=D[key(P.cls,f0)];S.best=o&&o.g===r.g?o:null;const ok=YOL730.git(r,0);if(!ok)S.r=null;return ok;}
 /* ---------- hayalet ---------- */
 let geo=null,mat=null;
 function hayalet(z,i){sil();const b=S.best&&S.best.iz&&S.best.iz[i];if(!b||b.length<4)return;if(!geo){const p=[[0,1.82],[.13,1.78],[.17,1.62],[.12,1.5],[.3,1.36],[.27,1],[.24,.8],[.36,.1],[.34,.04]].map(q=>new THREE.Vector2(q[0],q[1]));geo=new THREE.LatheGeometry(p,12);mat=new THREE.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide});}
  const m=new THREE.Mesh(geo,mat);m.renderOrder=3;z.group.add(m);S.g=m;S.gi=b;m.position.set(b[0]/10,0,b[1]/10);}
 function sil(){if(S.g&&S.g.parent)S.g.parent.remove(S.g);S.g=null;S.gi=null;}
 /* kat kurulurken tohumlu rastgelelik */
 let mr=null;const geri=()=>{if(mr){Math.random=mr;mr=null;}};
 if(AK){
  ON.add('preFloor',(f,seed)=>{if(YOL730.S.want&&(YOL730.S.want.r.ad==='hiz'||YOL730.S.want.r.ad==='hafta')&&!mr){mr=Math.random;Math.random=mulberry((seed|0)+77);setTimeout(geri,0);}return undefined;},1e7,'hiz731');
  ON.add('floor',(n,seed)=>{if(mr)Math.random=mulberry(((Z&&Z.seed)|0)+78);},-1e6,'hiz731');/* kat olayları da aynı tohumdan; kare bitmeden geri verilir */
  XTICK.push(dt=>{const r=S.r;if(!r||YOL730.var!==r||Z!==S.z||P.dead)return;S.t+=dt;S.kt+=dt;while(S.kt>=S.n*AD&&S.iz.length<6000){S.iz.push(Math.round(P.x*10),Math.round(P.z*10));S.n++;}
   const g=S.g;if(g){const q=S.kt/AD,i=Math.floor(q),L=S.gi,m=L.length/2-1;if(i>=m){g.visible=false;return;}const f=q-i,x0=L[i*2],z0=L[i*2+1],x1=L[i*2+2],z1=L[i*2+3];g.position.x=(x0+(x1-x0)*f)/10;g.position.z=(z0+(z1-z0)*f)/10;g.visible=dist(g.position.x,g.position.z,P.x,P.z)>.7;}});}
 function pano(){const rows=(TABLO730.c['hiz'+(S.sec||1)]||[]).filter(x=>x.g===gun()).sort((a,b)=>a.t-b.t).slice(0,8);
  modal(`<div class="rcw iki719"><small>${T('Bugünün tohumu herkese aynı','Today’s seed is the same for everyone')}</small><h3>${T('Hız Koşusu','Speed Run')}</h3><div class="iki719s">${PARK.map(f=>{const o=D[key(P.cls,f)],b=o&&o.g===gun();return `<button class="iki719o" data-p731="${f}" ${acikMi(f)?'':'disabled'}><b>${f}–${f+N-1}</b><span>${b?T('bugün','today')+' '+sure(o.t):T('bugün koşulmadı','not run today')}</span><em>${o&&o.en?T('en iyi','best')+' '+sure(o.en):''}</em></button>`;}).join('')}</div>
   <div class="rkl">${rows.map((x,i)=>`<div class="${x.n===P.name?'me':''}"><span>${i+1}.</span><b>${esc(x.n)}</b><small>${CLASSES[x.c]?CLASSES[x.c].n:''} · Sv ${x.l}</small><em>${sure(x.t)}</em></div>`).join('')}</div><div class="row"><button class="btn" data-p731="tab">${T('Bugünün tablosu','Today’s board')}</button><button class="btn" data-p731="x">${T('Kapat','Close')}</button></div></div>`,
   o=>o.querySelectorAll('[data-p731]').forEach(b=>b.onclick=async()=>{const k=b.dataset.p731;if(k==='tab'){b.disabled=true;const L=await TABLO730.oku('hiz'+(S.sec||1));if(!document.body.contains(b))return;modalClose();if(!L)msg(T('Tabloya ulaşılamadı.','The board could not be reached.'));pano();return;}modalClose();if(+k){S.sec=+k;basla(+k);}}));}
 return{S,D,PARK,tohum,gun,basla,bitir,pano,sure,run,acikMi,get N(){return N;}};})();
