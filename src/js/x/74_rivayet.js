/* ===== 74 · Rivayetler: aynı olayı herkes başka anlatır (motor; veri 74_rv_*.js) =====
   Kale halkı 12 kilit olayı (sondaj, mavi fener, ilk kül, Büyük Kapak, Konsey, Sigvald'ın inişi ve sonrası, Varnholm, fazla çıkanlar,
   zincirin son halkası, Vali'nin geçmişi, kül çukuru) kendi tutumuna göre anlatır; anlatımlar birbirini tamamlar ve çoğu zaman çelişir.
   Kimin doğru söylediği hiçbir yerde söylenmez: oyuncu parçaları kendisi birleştirir.
   Oynatma: 28_soz balon motoru. Kalede iki sakin konuşacağı zaman %42 ihtimalle önce rivayet havuzuna bakılır:
   rol (guard/work/ref), tutum (kapat/kaz/kork/kazanc) ve gerekiyorsa ad eşleşen, oyuncunun henüz duymadığı bir anlatım seçilir.
   Biten anlatım "Rivayet Defteri"ne yazılır (Kale Defteri → Kale ve Topluluk). Karede iş yok: yalnız eşleştirme anında tarama. */
PERSIST.push('rv74');
const RV74E={
 sondaj:['Sondaj ekibi','Yıl 0','Kuyuyu açan altı kişiye ne oldu?'],
 fener:['Mavi fener','Yıl 1','İlk sarkıtılan fener neden mavi yanarak döndü?'],
 ilkkul:['İlk kül','Yıl 4','Kül yağmurunu kuyu mu getirdi?'],
 kapak:['Büyük Kapak','Yıl 7','Kapak içeriden mi çatladı, yoksa birileri mi kırdı?'],
 konsey:['Konsey','Yıl 9','Konsey kimin için kuruldu?'],
 sigvald:['Sigvald\'ın inişi','Yıl 14','Otuz yedinci katta ne vardı? Yalnız mı indi?'],
 sonra:['Sigvald\'dan sonra','Yıl 14 →','Sigvald öldü mü, gitti mi, hâlâ burada mı?'],
 varnholm:['Varnholm','Yıl 13','Varnholm külden mi yandı?'],
 fazla:['Fazla çıkanlar','Bugün','İniş defterinde çıkanlar neden bazen inenlerden fazla?'],
 halka:['Son halka','Geçen kış','Kafes zincirine son halkayı kim dövdü?'],
 vali:['Vali Efendi','Yıl 7 →','Kapakçıların vaizi eskiden kimdi?'],
 cukur:['Kül çukuru','Bugün','Konsey\'in kül çukuru neden ısınıyor?']};
const RV74=[];/* {id,e,c:[kindA,kindB]|null,s:[staA,staB]|null ('*' herkes),n:[adA,adB]|null,l:asgari seviye,d:["A:…","B:…"]} */
const RVR74=[];/* son seçilenler (tekrar etmesin) */
function rvSt74(){if(!P.rv74||typeof P.rv74!=='object')P.rv74={};return P.rv74;}
function rvFit74(x,A,B){if(x.c&&(A.kind!==x.c[0]||B.kind!==x.c[1]))return false;
 if(x.s){if(x.s[0]!=='*'&&A.sta!==x.s[0])return false;if(x.s[1]!=='*'&&B.sta!==x.s[1])return false;}
 if(x.n){if(x.n[0]&&A.n!==x.n[0])return false;if(x.n[1]&&B.n!==x.n[1])return false;}
 if((x.s||x.n)&&(!A.h29||!B.h29))return false;return (P.lvl||1)>=(x.l||1);}
function rvPick74(a,b){const S=rvSt74(),fresh=[],old=[];
 for(const x of RV74){if(RVR74.indexOf(x.id)>=0)continue;let A=null,B=null;
  if(rvFit74(x,a,b)){A=a;B=b;}else if(rvFit74(x,b,a)){A=b;B=a;}else continue;
  (S[x.id]?old:fresh).push({x,A,B});}
 const L=fresh.length?fresh:(Math.random()<.35?old:[]);if(!L.length)return null;
 /* adı geçen (özel) anlatımlar önce: bir kez denk gelmesi zor */
 const nm=L.filter(o=>o.x.n);const o=nm.length&&Math.random()<.6?nm[RI(0,nm.length-1)]:L[RI(0,L.length-1)];
 RVR74.push(o.x.id);if(RVR74.length>24)RVR74.shift();
 return {A:o.A,B:o.B,nA:o.A.nm28b||nm28(o.A),nB:o.B.nm28b||nm28(o.B),d:o.x.d,sid:null,rv74:o.x.id};}
{const _pk=pick28;pick28=function(a,b){try{if(RV74.length&&Math.random()<.42){const c=rvPick74(a,b);if(c)return c;}}catch(e){}return _pk.apply(this,arguments);};}
{const _st=start28;start28=function(c){const r=_st.apply(this,arguments);SZ28.rv74=c&&c.rv74||null;return r;};}
{const _en=end28;end28=function(done){try{if(done&&SZ28.rv74)rvHeard74(SZ28.rv74,SZ28.nm);}catch(e){}SZ28.rv74=null;return _en.apply(this,arguments);};}
function rvCount74(e){const S=rvSt74();let h=0,n=0;for(const x of RV74)if(x.e===e){n++;if(S[x.id])h++;}return [h,n];}
function rvHeard74(id,nm){const S=rvSt74();const x=RV74.find(v=>v.id===id);if(!x)return;const first=!S[id];
 S[id]={t:Date.now(),a:nm[0],b:nm[1]};if(!first)return;const[h,n]=rvCount74(x.e);
 try{llPush(`<span style="color:#e8c98a">❧ Rivayet · ${RV74E[x.e][0]}</span> <small style="opacity:.75">${h}/${n} anlatım · Kale Defteri</small>`);}catch(e){}
 try{save();}catch(e){}}
/* Rivayet Defteri */
XP.rv74={t:'Rivayet Defteri',html(){const S=rvSt74();let tot=0,hh=0;
 const body=Object.keys(RV74E).map(e=>{const[t,y,q]=RV74E[e];const L=RV74.filter(x=>x.e===e);const H=L.filter(x=>S[x.id]);tot+=L.length;hh+=H.length;
  const items=H.sort((a,b)=>S[a.id].t-S[b.id].t).map(x=>{const s=S[x.id];
   return `<div class="rvi74"><small>${esc(s.a||'?')} ile ${esc(s.b||'?')}</small>${x.d.map(l=>`<p><b>${esc(l[0]==='B'?s.b:s.a)}:</b> ${esc(l.slice(2))}</p>`).join('')}</div>`;}).join('');
  return `<details class="rvd74"${H.length?'':' disabled'}><summary><b>${t}</b> <small>${y}</small> <em>${H.length}/${L.length}</em><br><i>${q}</i></summary>${items||'<p class="rv0">Henüz kimseden duymadın. Kalede sakinlerin yanında dolaş; konuşurlarken kulak ver.</p>'}</details>`;}).join('');
 return `<div class="rv74"><p class="rvh74">Kale halkı aynı olayları başka başka anlatır. Burada yalnız <b>kendi kulağınla duyduğun</b> anlatımlar yazar; hangisinin doğru olduğuna sen karar verirsin. <b>${hh}/${tot}</b></p>${body}</div>`;}};
try{const c=HUB26.find(x=>x[0]==='top');if(c&&!c[2].some(i=>i[0]==='x:rv74'))c[2].push(['x:rv74','❧','Rivayet Defteri','Kalede duyduğun anlatımlar: aynı olay, farklı ağızlar']);}catch(e){}
{const st=document.createElement('style');st.textContent=`
.rv74 .rvh74{opacity:.85;margin:0 0 8px}.rvd74{border:1px solid #5a4630;border-radius:8px;margin:6px 0;padding:6px 10px;background:#1a120ba8}
.rvd74 summary{cursor:pointer;line-height:1.35}.rvd74 summary em{float:right;font-style:normal;color:#e8c98a}.rvd74 summary i{opacity:.7;font-size:.9em}
.rvi74{border-top:1px dashed #5a463088;margin-top:8px;padding-top:6px}.rvi74 small{color:#a8926c}.rvi74 p{margin:3px 0;line-height:1.4}.rv0{opacity:.6}`;document.head.appendChild(st);}
