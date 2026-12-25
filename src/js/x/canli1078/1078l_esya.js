/* 1078l · Eşya biyografisi: silah nerede ilk kan akıttığını, kaç can aldığını, en çok neyi öldürdüğünü ve hangi lordları bitirdiğini taşır; başka bir inişçiden kaldıysa onun adını da.
   Bir türe karşı yeterince iş görmüş silah lakap kazanır (250 ölüm ve en az üçte biri aynı tür). Yalnız kayıt ve anlatıdır, güç vermez. Eşyada: it.b78={f,g,u,e:{tür:sayı},s:[lord]}, it.sahip1078. */
const BIY1078=(()=>{
 const C=CK1078,T=C.T;
 const ad=t=>{const m=typeof ENEMY!=='undefined'&&ENEMY[t];return m&&m.n||'';};
 function enCok(b){let k='',n=0;for(const t in b.e)if(b.e[t]>n&&ad(t)){n=b.e[t];k=t;}return[k,n];}
 const lakap=it=>{const b=it&&it.b78;if(!b||!(b.u>=250))return '';const[k,n]=enCok(b);return k&&n>=b.u/3?k:'';};
 function yazK(e){const w=P&&P.eq&&P.eq.weapon;if(!C.dy()||!w||!e||e.ally||e.owner||e.dummy||e.dummy10||!inDungeon())return;let b=w.b78;if(!b||typeof b!=='object')b=w.b78={f:Z.floor||0,g:P.k1078?P.k1078.g:0,u:0,e:{},s:[]};if(!b.e)b.e={};if(!Array.isArray(b.s))b.s=[];const once=lakap(w);b.u=(b.u||0)+1;
  if(e.t){b.e[e.t]=(b.e[e.t]||0)+1;const K=Object.keys(b.e);if(K.length>8){let m=K[0];for(const k of K)if(b.e[k]<b.e[m]&&k!==e.t)m=k;delete b.e[m];}}
  if(e.boss&&e.name&&!b.s.includes(e.name)){b.s.push(String(e.name).slice(0,40));if(b.s.length>4)b.s.shift();}
  const l=b.u%10===0?lakap(w):once;if(l&&!once)msg(`<b style="color:#d4ba8a">${esc(w.name||T('Silahın','Your weapon'))}</b> · ${T(`bir lakap kazandı: “${esc(ad(l))} belası”`,`has earned a name: “Bane of the ${esc(ad(l))}”`)}`);}
 function satir(it){if(!C.dy()||!it||it.kind!=='gear'||it.unid)return '';const L=[],b=it.b78;if(it.sahip1078)L.push(T(`Önceki sahibi: ${esc(it.sahip1078)}. Geri dönmedi.`,`Previous owner: ${esc(it.sahip1078)}. They did not come back.`));
  if(b&&b.u>0){const l=lakap(it),[k,n]=enCok(b);if(l)L.push(`<b>“${T(`${esc(ad(l))} belası`,`Bane of the ${esc(ad(l))}`)}”</b>`);L.push(T(`İlk kanı ${b.f}. katta. ${b.u} can aldı${k&&n>4?`, ${n} tanesi ${esc(ad(k))}`:''}.`,`First blood on floor ${b.f}. ${b.u} lives taken${k&&n>4?`, ${n} of them ${esc(ad(k))}`:''}.`));if(b.s.length)L.push(T(`Bitirdikleri: ${b.s.map(esc).join(', ')}.`,`Ended: ${b.s.map(esc).join(', ')}.`));}
  return L.length?`<div class="biy1078">${L.join('<br>')}</div>`:'';}
 if(C.AK){ON.add('kill',yazK,-20,'biy1078');{const _t=tipHTML;tipHTML=function(it){const h=_t.apply(this,arguments);try{return h+satir(it);}catch(e){return h;}};}}
 return{lakap,satir,yazK};
})();
