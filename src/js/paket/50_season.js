/* ================= SEZON 1 · KÜL YAĞMURLARI ================= */
const S1IMG=n=>{const url=typeof S1DATA!=='undefined'&&S1DATA[n];return typeof url==='string'?(url.startsWith('assets/')?ASSET_BASE+url.slice(7):url):ASSET_BASE+'season/'+n+'.webp';};
PERSIST.push('s1');
function S1(){P.s1=P.s1||{kr:0,krT:0,rk:0,re:0,cl:[],shop:0};return P.s1;}
/* 1) Başlık ekranı: sezon logosu */
(function(){const st=document.querySelector('#startO>div');if(!st)return;const tag=st.querySelector('.tag');const im=document.createElement('div');im.id='s1title';im.innerHTML='<b>'+dil1084('Kül Yağmurları','Ash Rains')+'</b><span>'+dil1084('Sezon 1','Season 1')+'</span>';
 if(tag)tag.replaceWith(im);else st.prepend(im);const h=st.querySelector('h1');if(h)h.classList.add('s1h');
 const p=st.querySelector('p');if(p)p.innerHTML='<b>Sezon 1 · Kül Yağmurları</b> başladı. Zindanlarda kül fırtınaları kopuyor; fırtınada öldürdüğün her şey <b>Kül Kristali</b> bırakır. Sezon Yolculuğu’nu bitir, kalıcı ödülleri topla.';})();
/* 2) Kül Fırtınası: her zindan katında aralıklarla kopar */
const S1F={t:40,on:0,e:0,acc:0};
function s1fx(){let d=document.getElementById('s1fx');if(!d){d=document.createElement('div');d.id='s1fx';d.innerHTML='<i></i><i></i>';document.body.appendChild(d);}return d;}
XTICK.push(dt=>{if(!P||MODE!=='play')return;const ind=inDungeon()&&!P.dead;
 if(!ind){if(S1F.on){S1F.on=0;document.body.classList.remove('s1storm');}return;}
 if(!S1F.on){S1F.t-=dt;if(S1F.t<=0){S1F.on=22;S1F.e=0;document.body.classList.add('s1storm');s1fx();s1Splash();sfx('s1_storm');banner('Kül Fırtınası','22 saniye · öldürdüğün her şey Kül Kristali bırakır, ganimet bollaşır');}}
 else{S1F.on-=dt;S1F.e-=dt;if(S1F.e<=0){S1F.e=1.3;for(let i=0;i<2;i++){const an=R(0,6.28),d=R(2,7);const x=P.x+Math.cos(an)*d,z=P.z+Math.sin(an)*d;if(!blocked(x,z,.2))after(i*.3,()=>{tele({shape:'circle',x,z,r:1.3,delay:1.15,dmg:ST.maxHp*.045,el:'fire',own:'e',src:null,net:1,col:0xff5a20,onRes:()=>{smoke(x,.1,z,4,null,.3,.6,SURFACE_HAZE276);}});flashFx(x,6,z,0xff7a30,.7,.5);});}}
  if(S1F.on<=0){S1F.on=0;S1F.t=R(55,85);document.body.classList.remove('s1storm');if(S1F.acc){llPush(`<b style="color:#ff9a50">Fırtına dindi</b> · +${S1F.acc} Kül Kristali`);S1F.acc=0;}save();}}});
function s1Splash(){const d=document.createElement('div');d.className='s1splash';d.innerHTML=`<img src="${S1IMG('s1_smoke')}">`;document.body.appendChild(d);setTimeout(()=>d.remove(),3200);}
{const _ke=killEnemy;killEnemy=function(e,s,info){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&S1F.on>0&&!e.summon){const S=S1();const n=e.boss?20:e.rar>=2?5:1;S.kr+=n;S.krT+=n;S.rk++;S1F.acc+=n;sfx('crystal');if(e.rar>=2||e.boss)S.re++;
 if(chance(e.boss?1:e.rar>=2?.35:.06))dropItem(makeGear(Math.max(2,Z.alvl||P.lvl),chance(.25)?3:2),e.x,e.z);
 if(n>=5)llPush(`<b style="color:#ff9a50">+${n} Kül Kristali</b>`);}}catch(err){}return r;};}
/* 3) Sezon Yolculuğu: 10 adım */
const S1J=[
 {n:'İlk Kül',d:'Kül Fırtınasında 25 düşman öldür',v:S=>[S.rk,25],r:{g:300,wis:3}},
 {n:'Derinlere',d:'5. kata ulaş',v:()=>[P.maxFloor||1,5],r:{g:400,mat:{demir:20}}},
 {n:'Kristal Toplayıcı',d:'Toplam 60 Kül Kristali topla',v:S=>[S.krT,60],r:{g:500,gear:2}},
 {n:'Lord Avcısı',d:'Bir Kat Lordunu devir',v:()=>[Object.keys(P.lords||{}).length,1],r:{g:600,mat:{ruh:10}}},
 {n:'Fırtına Çocuğu',d:'Kül Fırtınasında 150 düşman öldür',v:S=>[S.rk,150],r:{g:800,gear:3}},
 {n:'Dökümhane Kapısı',d:'15. kata ulaş',v:()=>[P.maxFloor||1,15],r:{g:1000,wis:8,mat:{kor:3}}},
 {n:'Üç Taç',d:'3 Kat Lordunu devir',v:()=>[Object.keys(P.lords||{}).length,3],r:{g:1400,gear:3}},
 {n:'Fırtınanın Gözü',d:'Fırtınada 12 seçkin ya da patron öldür',v:S=>[S.re,12],r:{g:1800,mat:{sir:2},my:.5}},
 {n:'Katedralin Eşiği',d:'25. kata ulaş',v:()=>[P.maxFloor||1,25],r:{g:2500,gear:4}},
 {n:'Fener Taşıyıcı',d:'8 Kat Lordunu devir',v:()=>[Object.keys(P.lords||{}).length,8],r:{g:5000,myth:1,my:1,dv:.1}}];
function s1Claim(i){const S=S1(),q=S1J[i];if(S.cl.includes(i))return;const[a,b]=q.v(S);if(a<b)return;S.cl.push(i);const r=q.r;
 if(r.g)P.gold+=Math.round(r.g*(1+P.lvl*.05));if(r.wis)P.cur.wis=(P.cur.wis||0)+r.wis;if(r.mat)for(const k in r.mat)P.mats[k]=(P.mats[k]||0)+r.mat[k];
 if(r.gear)P.inv.push(makeGear(Math.max(2,P.lvl+1),r.gear));if(r.myth)P.inv.push(makeMythic(Math.max(3,P.lvl+2)));
 if(r.my||r.dv){P.qb=P.qb||{my:0,dv:0};P.qb.my=+(P.qb.my+(r.my||0)).toFixed(2);P.qb.dv=+(P.qb.dv+(r.dv||0)).toFixed(2);}
 sfx('myth');bigMsg('SEZON · '+q.n,'#ff9a50');save();renderPanel();}
const S1SHOP=[['Kül Sandığı','Seviyene göre efsanevi eşya',40,()=>P.inv.push(makeGear(Math.max(2,P.lvl+1),3))],['Sarı Sandık','Üç nadir eşya',15,()=>{for(let i=0;i<3;i++)P.inv.push(makeGear(Math.max(2,P.lvl+1),2));}],['Bilge Parşömenleri','10 tanımlama parşömeni',8,()=>{P.cur.wis=(P.cur.wis||0)+10;}],['Kor Yığını','4 kor, 10 ruh',20,()=>{P.mats.kor=(P.mats.kor||0)+4;P.mats.ruh=(P.mats.ruh||0)+10;}]];
XP.s1={t:'Sezon 1 · Kül Yağmurları',html(){const S=S1();const done=S.cl.length;
 let h=`<div class="s1p"><img class="s1hd" src="${S1IMG('s1_banner')}"><div class="s1st"><span><b>${S.kr}</b> Kül Kristali</span><span>Yolculuk <b>${done}/10</b></span><span>Fırtına öldürmesi <b>${S.rk}</b></span></div><div class="s1bar"><i style="width:${done*10}%"></i></div><div class="s1j">`;
 S1J.forEach((q,i)=>{const[a,b]=q.v(S);const ok=a>=b,cl=S.cl.includes(i);const r=q.r;const rw=[r.g?Math.round(r.g*(1+P.lvl*.05))+' altın':'',r.wis?r.wis+' parşömen':'',r.gear?['','','nadir eşya','efsanevi eşya','eşsiz eşya'][r.gear]:'',r.myth?'MİTİK eşya':'',r.mat?Object.entries(r.mat).map(([k,v])=>v+' '+k).join(', '):'',r.my?'mitik şansı +%'+r.my:'',r.dv?'ilahi şansı +%'+r.dv:''].filter(Boolean).join(' · ');
  h+=`<div class="s1q${cl?' cl':ok?' ok':''}"><em>${i+1}</em><div><b>${esc(q.n)}</b><small>${esc(q.d)} · ${Math.min(a,b)}/${b}</small><small class="rw">${rw}</small></div>${cl?'<span class="ck">✓</span>':ok?`<button class="btn sm pri" data-s1c="${i}">Al</button>`:''}</div>`;});
 h+=`</div><div class="sub">Kül Kristali Takası</div><div class="s1sh">${S1SHOP.map((x,i)=>`<button class="btn sm" data-s1s="${i}" ${S.kr<x[2]?'disabled':''}><b>${x[0]}</b><small>${x[1]}</small><i>${x[2]} kristal</i></button>`).join('')}</div></div>`;return h;},
 bind(B){B.querySelectorAll('[data-s1c]').forEach(b=>b.onclick=()=>s1Claim(+b.dataset.s1c));B.querySelectorAll('[data-s1s]').forEach(b=>b.onclick=()=>{const S=S1(),x=S1SHOP[+b.dataset.s1s];if(S.kr<x[2])return;if(invCnt()>=INV_MAX-2){msg('Çanta dolu');return;}S.kr-=x[2];x[3]();sfx('gold');save();renderPanel();});}};
addEventListener('keydown',e=>{if(MODE==='play'&&!e.repeat&&e.code==='KeyU'){if(PANEL==='x'&&XK==='s1')closePanel();else openX('s1');}});
setTimeout(()=>{try{if(!CMDS.some(c=>c[1]==='Sezon 1'))CMDS.unshift(['✹','Sezon 1','U',()=>openX('s1')]);}catch(e){}},800);
/* hazır ödül varsa küçük uyarı */
setInterval(()=>{try{if(MODE!=='play'||!P)return;const S=S1();const n=S1J.filter((q,i)=>!S.cl.includes(i)&&q.v(S)[0]>=q.v(S)[1]).length;let b=document.getElementById('s1btn');if(!b){b=document.createElement('button');b.id='s1btn';b.innerHTML=`<img src="${S1IMG('s1_full')}"><u></u>`;b.onclick=()=>openX('s1');document.body.appendChild(b);}b.querySelector('u').textContent=n||'';b.classList.toggle('rdy',n>0);}catch(e){}},1000);
/* 4) sezon açılış ekranı (bir kez) */
setTimeout(()=>{let s=null;try{s=localStorage.getItem('km_s1_seen');}catch(e){}if(s)return;const go=()=>{if(MODE!=='play'||document.getElementById('kmnew')||(typeof busy14==='function'&&busy14())){setTimeout(go,1500);return;}
 const d=document.createElement('div');d.id='s1intro';d.innerHTML=`<div class="in"><img src="${S1IMG('s1_full')}"><p>Gökyüzü yine yanıyor. Kül, zindanların içine yağmaya başladı ve mahzen her fırtınada biraz daha cömert, biraz daha acımasız.</p><ul><li><b>Kül Fırtınası</b> · Her zindan katında aralıklarla kopar. Gökten kor yağar; fırtınada öldürdüğün düşmanlar Kül Kristali ve fazladan ganimet bırakır.</li><li><b>Sezon Yolculuğu</b> · 10 adım. Son adım mitik eşya ve kalıcı mitik/ilahi şansı verir.</li><li><b>Kristal Takası</b> · Kristalleri efsanevi sandığa, parşömene ve malzemeye çevir.</li><li><b>Bulut Kayıt</b> · Ayarlar’dan GitHub ile kayıtlarını cihazlar arasında taşı.</li></ul><button class="btn pri">Fırtınaya yürü</button><small>U · Sezon paneli</small></div>`;document.body.appendChild(d);
 d.querySelector('button').onclick=()=>{d.remove();try{localStorage.setItem('km_s1_seen','1');}catch(e){}};};go();},2500);
