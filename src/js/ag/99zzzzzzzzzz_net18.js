/* ================= Alfa 1.8 · AĞ AKICILIĞI: uzak oyuncular ve düşmanlar oyunun kendi parçası gibi aksın =================
   1) Gönderen saati: her konum paketine gönderenin zaman damgası (ts) eklenir. Alıcı, en hızlı gelen paketten saat farkını
      kestirir (min-filtre, yavaş kayma). Anlık görüntüler GELİŞ anına göre değil GÖNDERİLDİĞİ ana göre dizilir →
      ağdaki dalgalanma (jitter) konuma titreme olarak yansımaz.
   2) Uyarlanır oynatma gecikmesi: paket aralığı + sarsıntıdan hesaplanır, ani değil yumuşak kayar (zaman bükülmesi yok).
   3) Hermite (Catmull-Rom) eğrisi: köşe dönüşleri kırık çizgi değil eğri; hız da eğriden türetilir.
   4) Paket gecikirse 200 ms'ye kadar SÖNÜMLÜ öngörü (aniden durup geri sıçrama yok).
   5) Düşmanlar (istemcide): aynı saat + tampon + eğri; konum 1 cm hassasiyetle gelir (geriye uyumlu ek alan), yön yumuşak döner.
   6) Gönderim hızı: P2P'de 30 Hz, rölede 15 Hz, kalede 15 Hz; saldırı/takla başlayınca beklemeden anında paket.
   Eski sürümden gelen damgasız paketlerde eski yol aynen çalışır. ================= */
const NET18={on:true,fT:0,lastAs:-1,lastRoll:0};
/* saat: c = kaynak (uzak oyuncu ya da oda sahibi düşman akışı) */
function clk18(c,ts){const now=performance.now(),s=now-ts;
 if(c.off18==null||s<c.off18)c.off18=s;else c.off18+=(s-c.off18)*.004;
 const j=s-c.off18;c.jit18=c.jit18==null?j:c.jit18+(j-c.jit18)*.08;
 if(c.ts18!=null){const ia=clamp(ts-c.ts18,5,400);c.ia18=c.ia18==null?ia:c.ia18+(ia-c.ia18)*.1;}c.ts18=ts;
 return ts+c.off18;}
function dly18(c){const now=performance.now(),dt=c.dl18t!=null?Math.min(.1,(now-c.dl18t)/1000):0;c.dl18t=now;
 const tg=clamp((c.ia18||60)*1.15+(c.jit18||8)*1.6+6,24,180);
 c.dly18=c.dly18==null?tg:c.dly18+(tg-c.dly18)*(1-Math.exp(-dt*1.5));return c.dly18;}
/* Hermite örnekleme: b sıralı {t,x,z,f}; maxEx sn sönümlü öngörü */
function herm18(b,T,maxEx,out){const n=b.length;if(!n)return null;const F=b[0],o=out||{};if(n===1||T<=F.t){o.x=F.x;o.z=F.z;o.f=F.f;o.vx=0;o.vz=0;return o;}
 for(let i=n-1;i>0;i--){const a=b[i-1],c=b[i];if(T>=a.t&&T<=c.t){const hm=Math.max(1,c.t-a.t),h=hm/1000,k=(T-a.t)/hm;const p0=b[i-2]||a,p3=b[i+1]||c;
   const ta=Math.max(.001,(c.t-p0.t)/1000),tb=Math.max(.001,(p3.t-a.t)/1000);
   const m1x=(c.x-p0.x)/ta*h,m1z=(c.z-p0.z)/ta*h,m2x=(p3.x-a.x)/tb*h,m2z=(p3.z-a.z)/tb*h;
   const k2=k*k,k3=k2*k,h00=2*k3-3*k2+1,h10=k3-2*k2+k,h01=-2*k3+3*k2,h11=k3-k2,d00=6*k2-6*k,d10=3*k2-4*k+1,d01=-6*k2+6*k,d11=3*k2-2*k;
   o.x=h00*a.x+h10*m1x+h01*c.x+h11*m2x;o.z=h00*a.z+h10*m1z+h01*c.z+h11*m2z;o.f=a.f+angDiff(c.f,a.f)*k;
   o.vx=(d00*a.x+d10*m1x+d01*c.x+d11*m2x)/h;o.vz=(d00*a.z+d10*m1z+d01*c.z+d11*m2z)/h;return o;}}
 const L=b[n-1],Q=b[n-2],dt=Math.max(.001,(L.t-Q.t)/1000),vx=(L.x-Q.x)/dt,vz=(L.z-Q.z)/dt,e=Math.min(maxEx,Math.max(0,(T-L.t)/1000)),s=e-e*e/(2*maxEx),g=1-e/maxEx;
 o.x=L.x+vx*s;o.z=L.z+vz*s;o.f=L.f;o.vx=vx*g;o.vz=vz*g;return o;}
/* 1) zaman damgası: kendi konum paketine ve oda sahibinin düşman görüntüsüne */
{const _bc=bcast;bcast=function(m,un,except){try{if(m&&m.ts==null&&((m.k==='ps'&&m.i===NET.pid)||(m.k==='es'&&NET.host)))m.ts=Math.round(performance.now()*10)/10;}catch(e){}return _bc.apply(this,arguments);};}
/* 2) oyuncu tamponu: gönderen saatine göre */
{const _sp=snapPush;snapPush=function(r,m){const stamped=!!m&&Number.isFinite(m.ts),out=stamped?_sp.call(this,r,m,true):_sp.apply(this,arguments);try{const b=r.buf;if(stamped&&b&&b.length){const L=b[b.length-1];L.t=clk18(r,m.ts);r.v18=1;
   if(b.length>1&&L.t<=b[b.length-2].t)b.pop();}else if(m&&!stamped)r.v18=0;}catch(e){}finally{/* A rejected timestamp must not evict the oldest valid sample. */if(stamped&&r.buf&&r.buf.length>12)r.buf.shift();}return out;};}
{const _sa=snapAt;snapAt=function(r){if(!NET18.on||!r.v18||!r.buf||r.buf.length<2)return _sa.apply(this,arguments);try{return herm18(r.buf,performance.now()-dly18(r),.2);}catch(e){return _sa.apply(this,arguments);}};}
/* 5) düşmanlar: oda sahibi akışı tek saat (NET.es18), düşman başına küçük tampon */
const ESMap18=new Map();
{const _es=netES;netES=function(m){const r=_es.apply(this,arguments);try{if(NET.host||!m||!m.e||zoneKey()!==m.z)return r;const C=NET.es18||(NET.es18={});const t=Number.isFinite(m.ts)?clk18(C,m.ts):performance.now();if(!Number.isFinite(m.ts)){C.ia18=C.ia18==null?66:C.ia18;}
  const map=ESMap18;try{for(const e of Z.enemies)if(e.nid!=null)map.set(e.nid,e);
  for(const a of m.e){const e=map.get(a[0]);if(!e)continue;/* a[8],a[9]: santim kalanı (eski istemciler yok sayar) */const x=a[8]!=null?(a[1]*10+a[8])/100:a[1]/10,z=a[9]!=null?(a[2]*10+a[9])/100:a[2]/10,f=a[3]/100;e.nx=x;e.nz=z;const b=e.nb18||(e.nb18=[]);const L=b[b.length-1];
   if(L&&(Math.hypot(x-L.x,z-L.z)>6||t<=L.t))b.length=0;/* The oldest entry is private to this ring and no longer sampled after eviction. */const sample=b.length>=8?b.shift():{};sample.t=t;sample.x=x;sample.z=z;sample.f=f;b.push(sample);}}finally{map.clear();}}catch(e){}return r;};}
const PuppetSample18={};
{const _ps=puppetStep;puppetStep=function(e,dt){const b=e.nb18;if(!NET18.on||!b||b.length<2||!NET.es18)return _ps.apply(this,arguments);
 try{const s=herm18(b,performance.now()-dly18(NET.es18),.2,PuppetSample18);if(!s)return _ps.apply(this,arguments);const ox=e.x,oz=e.z;
  if(Math.hypot(s.x-e.x,s.z-e.z)>4){e.x=s.x;e.z=s.z;}else{const k=1-Math.exp(-dt*30);e.x=lerp(e.x,s.x,k);e.z=lerp(e.z,s.z,k);}
  e.face+=angDiff(s.f,e.face)*Math.min(1,dt*14);if(e.act){e.actT+=dt;if(e.actT>=e.actDur)e.act=null;}
  return Math.min(4,Math.hypot(s.vx,s.vz)*.5+Math.hypot(e.x-ox,e.z-oz)/Math.max(dt,.001)*.5);}catch(err){return _ps.apply(this,arguments);}};}
/* 6) gönderim hızı + olay anında paket */
{const _hz=netHz10;netHz10=function(){try{const p2p=NET.peers.some(isP2P10);if(Z&&Z.pvp)return p2p?33:50;if(Z&&Z.kind==='town')return 66;return p2p?33:66;}catch(e){return _hz.apply(this,arguments);}};}
XTICK.push(()=>{if(!NET.on||!P)return;const as=P.actStamp||0,ro=P.roll>0?1:0;if(as!==NET18.lastAs||(ro&&!NET18.lastRoll)){const now=performance.now();if(now-NET18.fT>40){NET18.fT=now;NET.tps=0;}}NET18.lastAs=as;NET18.lastRoll=ro;});
