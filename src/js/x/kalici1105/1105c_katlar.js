/* 1105c · Kuyu Defteri'nde "Katların": indiğin katların, gezdiğin yer kadar bilinen gerçek planı; kiracılar, kemiklerin, bıraktığın eşya.
   Her kat bir kez çizilen küçük tuval; kare başına iş yok. Kalede bir galeriyi göçertip katı yeniden kazdırabilirsin. */
const KATLAR1105=(()=>{
 const K=KALICI1105,T=K.T,U={f:0,on:0},PAL=[['#6b5a46','#3a2f25'],['#3f6f6c','#1d3737'],['#6c7548','#353b22'],['#8a4a2c','#43200f'],['#6d6088','#332b45']],REN=['#cdbd9a','#c4553a','#a3a44e','#b9a0d8','#8fb0c8'];
 const L=()=>{const d=K.rec().d;return Object.keys(d).map(Number).filter(f=>d[f].m||K.S.v===d[f]).sort((a,b)=>a-b);};
 const yas=n=>n<=0?T('bugün','today'):T(`${n} gün önce`,`${n} days ago`);
 const kiraci=v=>Object.keys(v.r).filter(i=>v.r[i][1]).map(i=>v.r[i]);
 const enAd=t=>{const e=ENEMY[t];return e?esc(e.n||t):esc(t);};
 function ciz(cv,f){const v=K.rec().d[f];if(!v)return;const m=v.m||(K.S.v===v?K.paket(Z):null);if(!m)return;const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth||200,h=cv.clientHeight||110;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);const b=K.coz(m),W=m[1],H=m[2],L=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(let i=0;i<W*H;i++)if(b[i>>3]&1<<(i&7)){const x=i%W,y=i/W|0;L.push([x,y]);const X=x-y,Y=x+y;x0=Math.min(x0,X-1);x1=Math.max(x1,X+1);y0=Math.min(y0,Y);y1=Math.max(y1,Y+2);}if(!L.length)return;
  const s=Math.min((w-14)/(x1-x0),(h-18)/((y1-y0)*.5),11),ox=w/2-(x0+x1)/2*s,oy=(h-8)/2-(y0+y1)/4*s,D=Math.max(4,s*.9),P=(x,y)=>[ox+(x-y)*s,oy+(x+y)*s*.5],p=PAL[floorAct(f)]||PAL[0],V=new Set(L.map(q=>q[0]+q[1]*W)),yol=(A)=>{g.beginPath();A.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();};
  L.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const[x,y]of L){if(!V.has(x+(y+1)*W)){const a=P(x,y+1),c=P(x+1,y+1);g.fillStyle=p[1];yol([a,c,[c[0],c[1]+D],[a[0],a[1]+D]]);}if(x+1>=W||!V.has(x+1+y*W)){const a=P(x+1,y),c=P(x+1,y+1);g.fillStyle='#120e0b';yol([a,c,[c[0],c[1]+D],[a[0],a[1]+D]]);}}
  for(const[x,y]of L){const k=(x*7+y*13)%5;g.fillStyle=p[0];g.globalAlpha=.78+k*.05;yol([P(x,y),P(x+1.04,y),P(x+1.04,y+1.04),P(x,y+1.04)]);}g.globalAlpha=1;
  /* ölüler, kemiklerin, kiracılar, eşya */
  g.fillStyle='rgba(222,208,176,.55)';for(const o of v.o){const q=P(o[0]/40,o[1]/40);g.fillRect(q[0]-.7,q[1]-.7,1.5,1.5);}
  for(const i in v.r){const q=v.r[i];if(!q[1]||!q[3])continue;const c=P(q[3][0]/4,q[3][1]/4);g.fillStyle=REN[KIRACI1105.tur(q[1])];g.beginPath();g.arc(c[0],c[1]-3,3.6,0,7);g.fill();g.strokeStyle='#0c0907';g.lineWidth=1.2;g.stroke();}
  for(const o of v.u){const c=P(o[0]/40,o[1]/40);g.strokeStyle='#efe4cf';g.lineWidth=1.6;g.beginPath();g.moveTo(c[0],c[1]+1);g.lineTo(c[0],c[1]-9);g.moveTo(c[0]-3,c[1]-6);g.lineTo(c[0]+3,c[1]-6);g.stroke();}
  for(const o of v.e){const c=P(o[1]/40,o[2]/40);g.fillStyle='#ffb84a';g.beginPath();g.moveTo(c[0],c[1]-7);g.lineTo(c[0]+3.5,c[1]-3);g.lineTo(c[0],c[1]+1);g.lineTo(c[0]-3.5,c[1]-3);g.fill();}}
 function kart(f){const r=K.rec(),v=r.d[f],g=CK1078.rec().g;if(!v)return'';const ki=kiraci(v),e=v.e[0]&&v.e[0][0],q=v.u[v.u.length-1];
  return`<h4>${T(`${f}. kat`,`Floor ${f}`)}</h4><small>${T(`${v.n} kez indin · son iniş ${yas(g-v.g)}`,`${v.n} descents · last ${yas(g-v.g)}`)}</small>
   <dl><dt>${T('Kalan ölüler','Dead left behind')}</dt><dd>${v.o.length}</dd><dt>${T('Kırdıkların','Things you broke')}</dt><dd>${v.k.length}</dd><dt>${T('Boşalttığın salon','Halls you emptied')}</dt><dd>${Object.keys(v.r).length}</dd></dl>
   ${ki.length?`<ul>${ki.map(o=>{const t=KIRACI1105.tur(o[1]);return`<li><i style="background:${REN[t]}"></i>${T(...KIRACI1105.AD[t])} · ${enAd(o[1])} <em>${T(`${Math.max(0,g-o[2])} gündür`,`${Math.max(0,g-o[2])} days`)}</em></li>`;}).join('')}</ul>`:''}
   ${q?`<p>${T(`${yas(g-q[2])} burada öldün${q[3]?`: ${esc(q[3])}`:''}.`,`You died here ${yas(g-q[2])}${q[3]?`: ${esc(q[3])}`:''}.`)}</p>`:''}${e?`<p>${T('Geride kalan','Left behind')}: <span class="r${e.rar}">${esc(e.name||e.n||T('eşya','gear'))}</span></p>`:''}
   ${Z===TOWN?U.on===f?`<div class="kt11d"><button type="button" class="btn pri" data-kt="evet">${T('Göçert','Collapse it')} <small>${PARA728.yaz(K.bedel())}</small></button><button type="button" class="btn" data-kt="yok">${T('Vazgeç','Never mind')}</button></div><p>${T('Plan, izler ve kiracılar silinir. Kat başka biçimde yeniden kazılır.','The plan, the traces and the tenants are lost. The floor is dug anew, in another shape.')}</p>`:`<button type="button" class="btn" data-kt="goc" ${P.gold<K.bedel()?'disabled':''}>${T('Galeriyi göçert','Collapse the gallery')} <small>${PARA728.yaz(K.bedel())}</small></button>`:''}`;}
 function html(){const l=L(),d=K.rec().d,g=CK1078.rec().g;if(!l.length)return`<div class="ck8o"><p>${T('Henüz bir katı terk etmedin. İndiğin her kat bir kez kazılır, döndüğünde bıraktığın gibidir.','You have not left a floor behind yet. Every floor is dug once, and waits as you left it.')}</p></div>`;if(!l.includes(U.f))U.f=l[l.length-1];
  return`<div class="kt11"><div class="kt11l">${l.map(f=>{const v=d[f],n=kiraci(v).length;return`<button type="button" data-ktf="${f}" aria-pressed="${f===U.f}"><canvas aria-hidden="true"></canvas><b>${f}</b><small>${yas(g-v.g)}${n?` · ${T(`${n} kiracı`,`${n} tenants`)}`:''}</small></button>`;}).join('')}</div><aside aria-live="polite">${kart(U.f)}</aside></div>`;}
 function bind(B,yen){const L=B.querySelectorAll('[data-ktf]');if(!L.length)return;requestAnimationFrame(()=>L.forEach(b=>{if(b.isConnected)try{ciz(b.querySelector('canvas'),+b.dataset.ktf);}catch(e){K.S.err=String(e);}}));
  const yan=()=>{const a=B.querySelector('.kt11 aside');a.innerHTML=kart(U.f);bag(a);};const bag=a=>a.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{const w=b.dataset.kt;if(w==='evet'){if(K.gocert(U.f)){sfx('boom');U.on=0;U.f=0;yen();return;}}U.on=w==='goc'?U.f:0;sfx('ui_tab');yan();});bag(B.querySelector('.kt11 aside'));
  L.forEach(b=>b.onclick=()=>{U.f=+b.dataset.ktf;U.on=0;sfx('ui_tab');L.forEach(q=>q.setAttribute('aria-pressed',q===b));yan();});const s=B.querySelector('.kt11l [aria-pressed=true]');if(s&&s.offsetTop>200)s.parentNode.scrollTop=s.offsetTop-60;}
 return{html,bind,ciz,L,U};
})();
