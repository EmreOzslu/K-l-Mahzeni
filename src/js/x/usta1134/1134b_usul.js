/* 1134b · Usullerin dövüşteki karşılığı ve ders. Takılı usul ya da o an öğretilen usul çalışır; koşul her gerçekleştiğinde olur(u) sayar. */
const USUL1134=(()=>{
 const A=USTA1134,{T,t2,U,rec,on}=A,S={ak:{},der:null,al:null,la:null,err:null,ic:0,sv:-9,ag:-9,te:null,tn:0,de:null,yo:-9,so:-9,yu:-9,tu:-99,kt:-9,du:0,ro:-9,rx:0,rz:0,rs:null,hz:0,hb:0,px:0,pz:0,vx:0,vz:0,bn:0,kn:0,fl:null,rg:0};
 S.t=0;const T0=()=>S.t,zemin=()=>!!Z&&Z.kind==='dungeon',G=(u,k)=>1+(k-1)*S.ak[u];
 function guncel(){const r=rec(),a={};if(r&&on()){for(const g of A.GR){const u=r.w[g];if(u&&r.l[u])a[u]=A.guc(r,u);}if(S.der)a[S.der.u]=1;}S.ak=a;}
 /* derste sayaç */
 function olur(u){const D=S.der;if(!D||D.u!==u||!D.a||!Z.allies.includes(D.a)||dist(P.x,P.z,D.a.x,D.a.z)>16)return;const r=rec();r.p[u]=(r.p[u]|0)+1;D.pt=1.2;if(r.p[u]>=U[u].n){A.ogren(r,u);S.der=null;S.al={u,a:D.a,z:Z,ok:1};guncel();calcStats();sfx('lvl');ringFx(P.x,P.z,0xe8c07a,.4,3.4,.8);say(U[u].ad,[t2(U[u].b)],'#e8c07a');
   msg(`<b style="color:#e8c07a">${T('Öğrendin','You learned')}: ${t2(U[u].u)}</b> ${t2(U[u].e)}`);msg(`<i>${T(`${U[u].ad} seninle geliyor. Kattan sağ çıkarsa kaleye yerleşir.`,`${U[u].ad} is coming with you. Out of this floor alive, they will settle in the castle.`)}</i>`);try{save();}catch(e){}}else sfx('pick');}
 const duvar=(x,z)=>{try{return !!blocked(x,z,.12);}catch(e){return false;}};
 const benim=s=>s&&!s.minion&&!S.ic&&!(typeof R2!=='undefined'&&R2.minion);
 function onVur(e,s,C){const a=S.ak;if(!benim(s)||!zemin())return;const b=!!e.boss;let m=1;
  if(a.agir){if(T0()-S.sv>1.5){S.ag=T0();olur('agir');}if(S.ag===T0())m*=G('agir',2);}
  S.sv=T0();
  if(a.ters&&e.face!=null&&Math.abs(angDiff(Math.atan2(P.x-e.x,P.z-e.z),e.face))>1.9){m*=G('ters',1.6);olur('ters');}
  if(a.gec&&e.act){m*=G('gec',b?1.25:1.5);if(!b){e.act=null;e.cd=Math.max(e.cd||0,.8);}olur('gec');}
  if(a.duvar){const d=dist(P.x,P.z,e.x,e.z)||1,nx=(e.x-P.x)/d,nz=(e.z-P.z)/d,w=(e.r||.4)+.55;if(duvar(e.x+nx*w,e.z+nz*w)){m*=G('duvar',1.45);if(!b&&!(e.dv34>T0())){e.dv34=T0()+2;e.ail.stunned=Math.max(e.ail.stunned||0,.5);}olur('duvar');}}
  if(a.tek){if(S.te===e)S.tn=Math.min(10,S.tn+1);else{S.te=e;S.tn=0;}m*=G('tek',1+.06*S.tn);if(S.tn===10&&!e.tk34){e.tk34=1;olur('tek');}}
  if(a.dagit){if(S.de!==e){if(S.de){m*=G('dagit',1.25);olur('dagit');}S.de=e;}}
  if(a.son&&!b&&e.hp<e.max*.25){m*=G('son',3);olur('son');}
  if(a.cek){const d=dist(P.x,P.z,e.x,e.z)||1;if((S.vx*(P.x-e.x)+S.vz*(P.z-e.z))/d>1.4){m*=G('cek',1.3);olur('cek');}}
  if(a.yokus&&T0()<S.yo){m*=G('yokus',1.3);olur('yokus');}
  if(a.sog&&T0()<S.so){m*=G('sog',1.5);S.so=Math.min(S.so,T0()+.001);if(!S.sn){S.sn=1;olur('sog');}}
  if(a.yud&&T0()<S.yu)m*=G('yud',1.25);
  if(a.ipten&&P.hp<ST.maxHp/3){m*=G('ipten',1.35);olur('ipten');}
  C.m*=m;}
 function olduren(e){const a=S.ak;if(!zemin()||S.ic)return;
  if(a.agit){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.015*a.agit);olur('agit');}
  if(a.tas){let q=null,d=4;for(const o of Z.enemies)if(!o.dead&&o!==e){const k=dist(o.x,o.z,e.x,e.z);if(k<d){d=k;q=o;}}if(q){S.ic=1;try{dealHit(q,Object.assign({},uS(),{call:1}),1*a.tas,{fx:e.x,fz:e.z,kb:3});}finally{S.ic=0;}sparks((q.x+e.x)/2,.9,(q.z+e.z)/2,[[.9,.75,.45]],6,4,.3,.05);olur('tas');}}}
 function yara(dmg,src,el,kind){const a=S.ak;if(!zemin()||!(dmg>0)||kind==='dot')return;let d=dmg;
  if(a.kok&&S.du>.7){d*=1-.35*a.kok;olur('kok');}
  if(a.sirt&&src&&src.x!=null){const q=dist(P.x,P.z,src.x,src.z)||1,nx=(P.x-src.x)/q,nz=(P.z-src.z)/q;if(duvar(P.x+nx*.95,P.z+nz*.95)){d*=1-.3*a.sirt;olur('sirt');}}
  if(a.ipten&&P.hp<ST.maxHp/3)d*=1-.15*a.ipten;
  if(a.pay){const y=Z.allies.find(q=>q.hp>0&&q.hp<1e8&&(q.kind==='minion'||q.kind==='yaratik')&&dist(q.x,q.z,P.x,P.z)<9);if(y){const k=d*.25*a.pay;d-=k;y.hp-=k;olur('pay');}}
  if(a.tut&&P.hp-d<ST.maxHp/3&&T0()>S.tu){S.tu=T0()+(S.der&&S.der.u==='tut'?8:45/a.tut);ringFx(P.x,P.z,0x7fb8a8,.3,2.2,.5);sfx('evade');olur('tut');return 0;}
  if(a.sog){S.so=T0()+2;S.sn=0;}
  return d;}
 function takla(){const a=S.ak;if(!zemin())return;
  if(a.ic)S.rs=new Set();
  if(a.kul&&T0()>S.kt){S.kt=T0()+3;let n=0;for(const e of Z.enemies)if(!e.dead&&!e.boss&&dist(e.x,e.z,P.x,P.z)<2.4){e.ail.stunned=Math.max(e.ail.stunned||0,1*a.kul);n++;}smoke(P.x,.4,P.z,9,[.08,.07,.07]);for(;n>0;n--)olur('kul');}
  if(a.yokus){S.yo=T0()+2;}
  if(a.ip){if(T0()-S.ro<1.15){let q=null,d=6;for(const o of Z.enemies)if(!o.dead&&!o.boss){const k=dist(o.x,o.z,P.x,P.z);if(k<d&&dist(o.x,o.z,S.rx,S.rz)>.8){d=k;q=o;}}if(q){const p=freeSpot(Z,S.rx,S.rz);sparks(q.x,.8,q.z,[[.7,.65,.5]],8,4,.3,.05);q.x=p.x;q.z=p.z;q.act=null;q.ail.stunned=Math.max(q.ail.stunned||0,.5*a.ip);ringFx(p.x,p.z,0x8a7a58,.3,1.6,.4);sfx('evade');olur('ip');}S.ro=-9;}else{S.ro=T0();S.rx=S.px;S.rz=S.pz;}}}
 function akis(dt){S.t+=dt;const a=S.ak,vx=(P.x-S.px)/Math.max(dt,.001),vz=(P.z-S.pz)/Math.max(dt,.001),hizli=Math.hypot(vx,vz);if(hizli<40){S.vx+=(vx-S.vx)*Math.min(1,dt*12);S.vz+=(vz-S.vz)*Math.min(1,dt*12);}S.px=P.x;S.pz=P.z;S.du=hizli<.4?S.du+dt:0;
  if(!zemin())return;
  if(a.ic&&P.roll>0&&S.rs)for(const e of Z.enemies)if(!e.dead&&!S.rs.has(e)&&dist(e.x,e.z,P.x,P.z)<(e.r||.4)+.75){S.rs.add(e);S.ic=1;try{dealHit(e,Object.assign({},uS(),{call:1}),.9*a.ic,{fx:P.x,fz:P.z,kb:2});}finally{S.ic=0;}olur('ic');}
  if(a.bos){const y=S.t-S.sv>2.5;if(y&&P.mp<ST.maxMp)P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*.12*a.bos*dt);if(y&&S.bn!==S.sv){if(nearestEnemy(P.x,P.z,12)){S.bn=S.sv;olur('bos');}}}
  if(P.fl){const f=P.fl[0]|0;if(S.fl!=null&&f<S.fl&&a.yud&&P.hp>ST.maxHp*.5){S.yu=S.t+6;ringFx(P.x,P.z,0xe8a04a,.3,1.8,.4);olur('yud');}S.fl=f;}
  let h=0;if(a.yokus&&S.t<S.yo)h+=30*a.yokus;if(a.kala){let n=0;for(const e of Z.enemies)if(!e.dead&&Math.abs(e.x-P.x)<5&&Math.abs(e.z-P.z)<5&&dist(e.x,e.z,P.x,P.z)<5)n++;h+=Math.min(40,n*5*a.kala);if(n>=4){if(!S.kn){S.kn=1;olur('kala');}}else if(n<2)S.kn=0;}
  h=Math.round(h/5)*5;S.hb-=dt;if(h!==S.hz&&S.hb<=0){S.hb=.25;S.hz=h;calcStats();}
  if(S.der)S.der.pt=Math.max(0,(S.der.pt||0)-dt);}
 /* ---- ders ve yanında yürüyen usta ---- */
 function basla(u,x,z,rigYap){const r=rec();if(!on()||!r||r.l[u]||r.o[u]||S.der)return false;const a=addAlly({kind:'minion',mk:'skelW',x,z,t:1e9});if(a.rig){Z.group.remove(a.rig.root);disposeRig(a.rig);}a.rig=rigYap(u);a.rig.root.position.set(x,0,z);Z.group.add(a.rig.root);a.us34=u;a.max=a.hp=ST.maxHp*.9;S.der={u,a,z:Z,pt:0};S.fl=P.fl?P.fl[0]|0:null;guncel();calcStats();return true;}
 function bak(){const D=S.der||S.al;if(!D)return;const r=rec(),u=D.u;
  if(!Z.allies.includes(D.a)&&Z===D.z){const oldu=D.a.hp<=0;S.der=S.al=null;if(oldu){r.o[u]=realFloor(Z)?Z.floor:A.kat(r,u);sfx('p_die');msg(`<b style="color:#d87a6a">${D.ok?T(`${U[u].ad} öldü. Usulü sende kaldı.`,`${U[u].ad} is dead. What they knew stays with you.`):T(`${U[u].ad} öldü. Bildiğini kimse öğrenemedi.`,`${U[u].ad} is dead. Nobody learned what they knew.`)}</b>`);try{CK1078.yaz(D.ok?`${A.ad(u)} ${r.o[u]}. katta öldü. Usulü kaldı.`:`${A.ad(u)} ${r.o[u]}. katta öldü, bildiği de.`,D.ok?`${U[u].ad} died on floor ${r.o[u]}. The craft lives on.`:`${U[u].ad} died on floor ${r.o[u]}, and the craft with them.`,'kale',2);}catch(e){}try{save();}catch(e){}}guncel();calcStats();return;}
  if(Z!==D.z){S.der=S.al=null;if(D.ok&&!P.dead){r.k[u]=1;msg(`<b style="color:#e8c07a">${T(`${U[u].ad} kaleye yerleşti. “${t2(U[u].u)}” usulü güçlendi.`,`${U[u].ad} has settled in the castle. “${t2(U[u].u)}” is stronger now.`)}</b>`);try{save();}catch(e){}}guncel();calcStats();}}
 const V3=new THREE.Vector3();
 function yazi(dt){let el=S.la;const D=S.der;if(!D||PANEL||!Z.allies.includes(D.a)||document.body.classList.contains('foto')){if(el&&!el.hidden)el.hidden=true;return;}if(!el){el=S.la=document.createElement('div');el.className='la1134';document.body.appendChild(el);}
  const r=rec(),n=r.p[D.u]|0,uz=(D.yt=(D.yt||0)+dt)<7,h=`${uz?`<b>${t2(U[D.u].d)}</b>`:''}<span>${n} / ${U[D.u].n}</span><s><i style="transform:scaleX(${Math.max(0,D.a.hp/D.a.max).toFixed(2)})"></i></s>`;if(el._h!==h){el._h=h;el.innerHTML=h;}V3.set(D.a.x,2.25,D.a.z).project(camera);const w=innerWidth,g=innerHeight,yr=Math.min(170,el.offsetWidth/2+8),x=(V3.x+1)/2*w,y=(1-V3.y)/2*g;if(V3.z>1||x<-20||x>w+20||y<40||y>g){el.hidden=true;return;}el.hidden=false;el.classList.toggle('vur',D.pt>0);el.style.transform=`translate(${Math.round(Math.max(yr,Math.min(w-yr,x)))}px,${Math.round(Math.max(70,Math.min(g-150,y)))}px) translate(-50%,-100%)`;}
 if(A.AK){const dene=f=>{if(S.err)return;try{return f();}catch(e){S.err=String(e&&e.stack||e);console.warn('1134',e);}};
  ON.add('preHit',(e,s,C)=>{if(S.rg)dene(()=>onVur(e,s,C));},-40,'usul1134');
  ON.add('kill',e=>{if(S.rg)dene(()=>olduren(e));},-40,'usul1134');
  ON.add('hurt',(d,src,el,k)=>S.rg?dene(()=>yara(d,src,el,k)):undefined,-60,'usul1134');
  ON.add('roll',()=>{if(S.rg)dene(takla);},0,'usul1134');
  ON.add('cost',c=>{if(!S.rg||!S.ak.kan||!(c>0)||!zemin())return;const b=ST.maxHp*.02/S.ak.kan;if(P.hp<=b+1)return;P.hp-=b;olur('kan');return true;},5,'usul1134');
  XSTAT.push(add=>{if(S.hz)add('move',S.hz);});
  XTICK.push(dt=>{if(!P||MODE!=='play'){return;}dt=Math.min(dt,.1);dene(()=>{if(S.kim!==P){S.kim=P;S.der=S.al=null;guncel();}S.rg=0;for(const k in S.ak){S.rg=1;break;}bak();if(S.rg)akis(dt);else S.t+=dt;yazi(dt);});});}
 return{S,guncel,olur,basla,onVur,yara,takla,akis,olduren,bak,zemin};
})();
