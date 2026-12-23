/* HASAR262 · V8-03 · Gerçek hasar dökümü
 HUD'daki DPS yazısına dokun (ya da Ayarlar → Hasar dökümü): son 15 sn'de GERÇEKTEN verilen hasar.
 Beceri bazında pay, element dağılımı, gerçekleşen kritik oranı ve "ek çarpan" = verilen hasar / çıplak formül
 (beceri hasarı × direnç × durum çarpanı × kritik). Ek çarpan, beceri katsayısı + set/buff/yükseliş gibi zincirdeki tüm gizli bonusların toplamıdır.
 Kayıt ON.add('hit') ile (yeni sarmalayıcı yok); önceden ayrılmış diziler, vuruş başına ayırma yok. Kare başına iş: yok. */
const HSR262={N:2048,i:0,n:0,t:new Float64Array(2048),d:new Float32Array(2048),x:new Float32Array(2048),c:new Uint8Array(2048),el:new Uint8Array(2048),k:new Uint16Array(2048),keys:[],ki:new Map(),win:15000,owner:null,mode:null};
function hsrOwner262(){const H=HSR262;if(H.owner===P&&H.mode===MODE)return;H.owner=P;H.mode=MODE;H.i=H.n=0;H.keys.length=0;H.ki.clear();}
function hsrKey262(k){k=k||'?';let i=HSR262.ki.get(k);if(i===undefined){i=HSR262.keys.length;HSR262.keys.push(k);HSR262.ki.set(k,i);}return i;}
ON.add('hit',(e,s,dmg,crit)=>{hsrOwner262();if(MODE!=='play'||!P||!s||s.cosm||!s.pk||!e||!e.res||!Number.isFinite(dmg)||dmg<=0)return;const A=e.ail||{};let more=1;if(A.shock>0)more*=1.2;if(A.curse>0)more*=1.25;if(A.vuln>0)more*=1.2;if(A.stunned>0)more*=1.3;
 let base=0,top=0,tv=-1;for(let j=0;j<ELS.length;j++){const el=ELS[j],v=(s.pk[el]||0)*(1-clamp(e.res[el]||0,-100,90)/100);base+=v;if(v>tv){tv=v;top=j;}}
 base*=more*(crit?(ST.critM||1):1);const H=HSR262,i=H.i;H.t[i]=performance.now();H.d[i]=dmg;H.x[i]=base;H.c[i]=crit?1:0;H.el[i]=top;H.k[i]=hsrKey262(s.key);H.i=(i+1)%H.N;if(H.n<H.N)H.n++;},-100,'hasar262');
function hsrSum262(){hsrOwner262();const H=HSR262,now=performance.now(),o={hits:0,dmg:0,base:0,crit:0,el:[0,0,0,0],sk:{},t0:now};
 for(let j=0;j<H.n;j++){const i=(H.i-1-j+H.N)%H.N;if(now-H.t[i]>H.win)break;o.hits++;o.dmg+=H.d[i];o.base+=H.x[i];o.crit+=H.c[i];o.el[H.el[i]]+=H.d[i];const k=H.keys[H.k[i]];o.sk[k]=(o.sk[k]||0)+H.d[i];o.t0=H.t[i];}
 o.sec=Math.max(1,(now-o.t0)/1000);return o;}
function hsrOpen262(){const o=hsrSum262(),en=typeof LANG12!=='undefined'&&LANG12==='en',pc=v=>o.dmg?Math.round(v/o.dmg*100)+'%':'—';
 const elN=en?['Physical','Fire','Cold','Lightning']:['Fiziksel','Ateş','Soğuk','Yıldırım'];
 const sk=Object.entries(o.sk).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>`<div class="li"><span>${esc(k!=='?'&&SKILLS[k]?SKILLS[k].n:(en?'Other':'Diğer'))}</span><span>${fmtN(v)} · ${pc(v)}</span></div>`).join('');
 const el=o.el.map((v,j)=>v>0?`<div class="li"><span>${elN[j]}</span><span>${pc(v)}</span></div>`:'').join('');
 const body=o.hits?`<h3>${fmtN(o.dmg/o.sec)} DPS · ${o.hits} ${en?'hits':'vuruş'} / ${o.sec.toFixed(0)} sn</h3>
 <div class="li"><span>${en?'Crit rate (actual)':'Kritik oranı (gerçekleşen)'}</span><span>${Math.round(o.crit/o.hits*100)}%</span></div>
 <div class="li"><span>${en?'Extra multiplier (skill coef. + hidden bonuses)':'Ek çarpan (beceri katsayısı + gizli bonuslar)'}</span><span>×${o.base>0?(o.dmg/o.base).toFixed(2):'—'}</span></div>
 <small>${en?'BY SKILL':'BECERİ'}</small>${sk}<small>${en?'BY ELEMENT':'ELEMENT'}</small>${el}`
 :`<h3>${en?'No damage in the last 15 s':'Son 15 sn içinde hasar yok'}</h3><span>${en?'Fight for a moment, then open again.':'Biraz savaş, sonra yeniden aç.'}</span>`;
 modal(`<div class="rcw hsr262"><small>${en?'DAMAGE BREAKDOWN · LAST 15 S':'HASAR DÖKÜMÜ · SON 15 SN'}</small>${body}<div class="row"><button class="btn" data-h262="x">${en?'Close':'Kapat'}</button></div></div>`,
  m=>{const b=m.querySelector('[data-h262]');if(b)b.onclick=()=>modalClose();});}
let hsrOpenTimer262=0;
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.xc.dp,[data-hsr262]');if(!t)return;if(t.dataset.hsr262){try{closePanel();}catch(x){}}
 const p=P,z=Z,mode=MODE,panel=PANEL,old=$('#rcO'),card=old?.firstElementChild,hide=old?.classList.contains('hide');
 clearTimeout(hsrOpenTimer262);hsrOpenTimer262=setTimeout(()=>{hsrOpenTimer262=0;const o=$('#rcO');
  if(P!==p||Z!==z||MODE!==mode||PANEL!==panel||p?.dead||o!==old&&(o&&!o.classList.contains('hide'))||o===old&&o&&(o.firstElementChild!==card||o.classList.contains('hide')!==hide))return;
  hsrOpen262();},t.dataset.hsr262?300:0);});
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T16('Hasar dökümü (son 15 sn, gerçek)','Damage breakdown (last 15 s, actual)')}</span><button class="btn sm" data-hsr262="1">${T16('Aç','Open')}</button></div>`;};}
{const st=document.createElement('style');st.textContent='.hsr262 .li{display:flex;justify-content:space-between;gap:12px}.hsr262 small{display:block;margin-top:8px}';document.head.appendChild(st);}
