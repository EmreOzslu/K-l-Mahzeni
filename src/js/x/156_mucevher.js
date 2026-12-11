/* ===== x156 · Mücevher yuvaları (V2-06): tavan 3, doğal yuva, sök, kayıt göçü ===== */
const SOCKMAX156=3;
function natSock156(it){if(!it||it.sock!==undefined||typeof it.rar!=='number')return it;let n=0;const r=it.rar;
 if(r===1)n=chance(.08)?1:0;else if(r===2)n=chance(.15)?1:0;else if(r===3){if(chance(.3))n=chance(.3)?2:1;}else if(r>=4)n=chance(.1)?1:0;
 if(n>0)it.sock=n===2?[null,null]:[null];return it;}
{const _mg=makeGear;makeGear=function(){const it=_mg.apply(this,arguments);try{natSock156(it);}catch(e){}return it;};}
/* sök: taş P.gems'e (t+l), bedel 100×l */
function gemOut156(it,i){if(!it||!Array.isArray(it.sock))return false;const g=it.sock[i];if(!g)return false;const c=100*(g.l|0);
 if(P.gold<c){msg('Sökmek için '+c+' altın gerek');return false;}
 P.gold-=c;P.gems=P.gems||{};const k=g.t+g.l;P.gems[k]=(P.gems[k]||0)+1;it.sock[i]=null;calcStats();save();return true;}
function sockMig156(p){if(!p)return;p.gems=p.gems&&typeof p.gems==='object'?p.gems:{};
 const fix=it=>{if(!it||typeof it!=='object'||it.sock===undefined)return;if(!Array.isArray(it.sock)){delete it.sock;return;}
  const a=it.sock;for(let j=0;j<a.length;j++){const g=a[j];if(g&&(typeof g!=='object'||!GEMT[g.t])){a[j]=null;}}
  while(a.length>SOCKMAX156){const g=a.pop();if(g){const k=g.t+(g.l|0);p.gems[k]=(p.gems[k]||0)+1;}}};
 if(p.eq)for(const s in p.eq)fix(p.eq[s]);
 for(const k of ['inv','stash','bank'])if(Array.isArray(p[k]))p[k].forEach(fix);}
{const _sg=startGame;startGame=function(p){try{sockMig156(p);}catch(e){}return _sg.apply(this,arguments);};}
/* arayüz: Mücevher sekmesinde yuva kartları (Sök düğmesi), çanta ipucu yuva satırı */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const x=document.querySelector('#pBody .xen .xsk');
 if(x&&typeof ENS!=='undefined'&&ENS){const s=ENS.sock||[];let h='';
  for(let i=0;i<SOCKMAX156;i++){const g=s[i];
   if(g&&GEMT[g.t])h+=`<div class="xs1 f" style="--c:${GEMT[g.t].c}"><i class="xdot"></i><b>${GEMT[g.t].n}</b><em>sv ${g.l}</em><button class="btn sm" data-gout="${i}">${T16("Sök","Remove")} · ${100*(g.l|0)} altın</button></div>`;
   else if(i<s.length)h+=`<div class="xs1 e"><i class="xdot"></i><b>boş yuva</b></div>`;
   else h+=`<div class="xs1 l"><i class="xdot"></i><b>kilitli</b></div>`;}
  x.innerHTML=h;
  x.querySelectorAll('[data-gout]').forEach(b=>b.onclick=()=>{if(gemOut156(ENS,+b.dataset.gout)){try{sfx('anvil');}catch(e){}renderPanel();}});}
 }catch(e){}return r;};}
{const _tp=tipHTML;tipHTML=function(it){let h=_tp(it);try{if(it&&it.kind==='gear'&&it.sock&&it.sock.length)h=h.replace(/<span class="e">boş yuva<\/span>/g,'<span class="e xb">boş yuva</span>').replace(/◆ /g,'<i class="xdot"></i>');}catch(e){}return h;};}
