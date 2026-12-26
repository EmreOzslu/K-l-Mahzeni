/* 997 · Şövalyenin ve Cadı'nın tam vücut vuruşları: hareket motoru (yalnız pişirme aracı, oyuna girmez). Karakter +z yönüne bakar, silah eli +x. Açılar derece. */
window.MOTOR=(T,sc)=>{
 const D=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0);
 // dinlenme verisi
 const R={},ord=[];sc.updateMatrixWorld(true);const kok=sc,inv=kok.matrixWorld.clone().invert();
 sc.traverse(o=>{if(!o.isBone)return;const m=inv.clone().multiply(o.matrixWorld),p=V(),q=Q(),s=V();m.decompose(p,q,s);R[o.name]={p,q,l:o.quaternion.clone(),lp:o.position.clone(),u:o.parent&&o.parent.isBone?o.parent.name:null,un:null};ord.push(o.name);
  if(!R[o.name].u){const pm=inv.clone().multiply(o.parent.matrixWorld),pp=V(),pq=Q(),ps=V();pm.decompose(pp,pq,ps);R[o.name].un=pq;R[o.name].up=pp;}});
 const len=(a,b)=>R[a].p.distanceTo(R[b].p);
 const LU={A:len('upperarm_l','lowerarm_l'),B:len('upperarm_r','lowerarm_r')},LF={A:len('lowerarm_l','hand_l'),B:len('lowerarm_r','hand_r')};
 const LT={A:len('thigh_l','calf_l'),B:len('thigh_r','calf_r')},LC={A:len('calf_l','foot_l'),B:len('calf_r','foot_r')};
 const sf={A:'_l',B:'_r'},sg={A:1,B:-1};
 const baz=(d,p)=>{const y=d.clone().normalize(),x=p.clone().addScaledVector(y,-p.dot(y));if(x.lengthSq()<1e-6)x.set(1,0,0).addScaledVector(y,-y.x);x.normalize();const z=V().crossVectors(x,y);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));};
 // uzuv: dinlenme doğrultusu + bükülme yönü -> istenen
 const REL={};const rel=(b,c,pole)=>{const d=R[c].p.clone().sub(R[b].p);REL[b]=baz(d,pole).invert().multiply(R[b].q);};
 for(const k of['A','B']){const s=sf[k];rel('thigh'+s,'calf'+s,V(0,0,1));rel('calf'+s,'foot'+s,V(0,0,1));rel('upperarm'+s,'lowerarm'+s,V(0,0,-1));rel('lowerarm'+s,'hand'+s,V(0,0,-1));}
 // el: parmak doğrultusu f, sap ekseni a (serçe->işaret), avuç ortası o  (el kemiği yerelinde)
 const EL={};for(const k of['A','B']){const s=sf[k],h=R['hand'+s],qi=h.q.clone().invert(),f=R['middle_01'+s].p.clone().sub(h.p),a=R['index_01'+s].p.clone().sub(R['pinky_01'+s].p);
  f.applyQuaternion(qi);a.applyQuaternion(qi);const L=f.length();f.normalize();a.addScaledVector(f,-a.dot(f)).normalize();const n=V().crossVectors(a,f);/* avuç normali: baş parmaktan */
  const th=R['thumb_02'+s].p.clone().sub(h.p).applyQuaternion(qi);if(n.dot(th)<0)n.negate();
  EL[k]={f,a,n,o:f.clone().multiplyScalar(L*.92).addScaledVector(n,.034),b:Q().setFromRotationMatrix(new T.Matrix4().makeBasis(a,f,V().crossVectors(a,f))).invert()};}
 const AY={};for(const k of['A','B']){const s=sf[k],d=R['ball'+s].p.clone().sub(R['foot'+s].p);AY[k]={d,yaw:Math.atan2(d.x,d.z),by:R['ball'+s].p.y};}
 const omzOrta=R.upperarm_l.p.clone().add(R.upperarm_r.p).multiplyScalar(.5);
 const eul=(w,l,r)=>Q().setFromEuler(new T.Euler(l*D,w*D,r*D,'YXZ'));
 const kur=(az,el)=>V(Math.sin(az*D)*Math.cos(el*D),Math.sin(el*D),Math.cos(az*D)*Math.cos(el*D));
 const parmak=(()=>{const o={},P=window.__PZ;if(P)P.n.forEach((n,i)=>{if(/index|middle|ring|pinky|thumb/.test(n))o[n]=Q().fromArray(P.q[i]);});return o;})();
 /* s: kanal değerleri; döner: yerel dönüşler, leğen konumu, silah matrisi */
 function coz(s){
  const W={},pos={};
  const qp=eul(s.pw,s.pl,s.pr),qc=eul(s.cw,s.cl,s.cr),qh=eul(s.hw,s.hl,s.hr);
  const p0=R.pelvis.p.clone().add(V(s.px,s.py,s.pz));
  // ayak hedefleri
  const ay={};for(const k of['A','B']){const a=AY[k],yw=s[k+'w']*D,qy=Q().setFromAxisAngle(Y,yw-a.yaw),ek=V(Math.cos(yw),0,-Math.sin(yw));ay[k]={qy,ek,top:V(s[k+'x'],a.by+s[k+'y'],s[k+'z']),hl:s[k+'h']*D,yw};}
  const ayak=k=>{const a=ay[k],qr=Q().setFromAxisAngle(a.ek,a.hl).multiply(a.qy);a.q=qr;return a.top.clone().sub(AY[k].d.clone().applyQuaternion(qr));};
  const kal={};let pel=p0.clone();
  for(let it=0;it<4;it++){let dus=0;for(const k of['A','B']){const h=R['thigh'+sf[k]].p.clone().sub(R.pelvis.p).applyQuaternion(qp).add(pel);kal[k]=h;const L=(LT[k]+LC[k])*.992;let an=ayak(k),d=an.distanceTo(h);
    for(let j=0;j<14&&d>L&&ay[k].hl<48*D;j++){ay[k].hl+=4*D;an=ayak(k);d=an.distanceTo(h);}
    ay[k].an=an;if(d>L)dus=Math.max(dus,d-L);}
   if(dus<.001)break;pel.y-=dus*1.05;}
  W.pelvis=qp.clone().multiply(R.pelvis.q);pos.pelvis=pel;
  const zin=(n)=>{const u=R[n].u;return R[n].p.clone().sub(R[u].p).applyQuaternion(R[u].q.clone().invert()).applyQuaternion(W[u]).add(pos[u]);};
  ['spine_01','spine_02','spine_03'].forEach((n,i)=>{pos[n]=zin(n);W[n]=qp.clone().slerp(qc,[.34,.67,1][i]).multiply(R[n].q);});
  pos.neck_01=zin('neck_01');W.neck_01=qc.clone().slerp(qh,.45).multiply(R.neck_01.q);pos.head=zin('head');W.head=qh.clone().multiply(R.head.q);
  // bacak
  for(const k of['A','B']){const e=sf[k],h=pos['thigh'+e]=zin('thigh'+e),an=ay[k].an,d=an.clone().sub(h),L=Math.min(d.length(),(LT[k]+LC[k])*.9995),a=LT[k],b=LC[k];d.normalize();
   const diz=(k==='A'?s.Ak:s.Bk)||0,pw=ay[k].yw*.72+s.pw*D*.28+diz*D,pole=V(Math.sin(pw),0.12,Math.cos(pw)),px=pole.addScaledVector(d,-pole.dot(d)).normalize();
   const c=(a*a+L*L-b*b)/(2*a*L),an1=Math.acos(Math.max(-1,Math.min(1,c))),kn=h.clone().addScaledVector(d,a*Math.cos(an1)).addScaledVector(px,a*Math.sin(an1));
   W['thigh'+e]=baz(kn.clone().sub(h),px).multiply(REL['thigh'+e]);W['calf'+e]=baz(an.clone().sub(kn),px).multiply(REL['calf'+e]);pos['calf'+e]=kn;pos['foot'+e]=an;
   W['foot'+e]=ay[k].q.clone().multiply(R['foot'+e].q);W['ball'+e]=ay[k].qy.clone().multiply(R['ball'+e].q);}
  // silah
  const C=omzOrta.clone().sub(R.spine_03.p).applyQuaternion(qc).add(pos.spine_03),b=kur(s.ba,s.be);
  const g=kur(s.ga,s.ge).multiplyScalar(s.gr).add(C);
  const kol=(k,hed,bl,serbest)=>{const e=sf[k],L=LU[k]+LF[k];pos['clavicle'+e]=zin('clavicle'+e);
   // köprücük: uzanışa ve yükselişe katılır
   const s0=R['upperarm'+e].p.clone().sub(R['clavicle'+e].p).applyQuaternion(qc),sh0=s0.clone().add(pos['clavicle'+e]),to=hed.clone().sub(sh0);const uz=to.length();to.normalize();
   const kq=Q().setFromUnitVectors(s0.clone().normalize(),s0.clone().normalize().addScaledVector(to,.12+.28*Math.max(0,Math.min(1,(uz-L*.62)/(L*.5)))).normalize());
   W['clavicle'+e]=kq.multiply(qc).multiply(R['clavicle'+e].q);const sh=pos['upperarm'+e]=zin('upperarm'+e);
   let hq=null,wr=hed.clone(),el=null,fd=hed.clone().sub(sh).normalize();
   const loc=hed.clone().sub(sh).applyQuaternion(qc.clone().invert()),yk=Math.max(0,Math.min(1,(loc.y+.1)/.45));
   const pl=V(sg[k]*(.55+.5*yk+(s['e'+k]||0)),-1+1.0*yk,-.45+.75*yk).applyQuaternion(qc);
   for(let it=0;it<5;it++){
    // el yönü: ön kol doğrultusu; sap parmaklara dik olsun diye bilek en çok 42° eğilir
    let h=fd.clone();if(!serbest){const c=Math.max(-1,Math.min(1,fd.dot(bl))),th=Math.acos(c)/D,w=Math.max(s.tut?-50:-32,Math.min(s.tut?54:42,90-th));const ax=V().crossVectors(bl,fd);if(ax.lengthSq()>1e-5)h.applyAxisAngle(ax.normalize(),w*D);
     let ap=bl.clone().addScaledVector(h,-bl.dot(h));if(ap.lengthSq()<1e-4)ap=V(0,1,0);ap.normalize();hq=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(ap,h,V().crossVectors(ap,h))).multiply(EL[k].b);}
    else{let ap=serbest.clone().addScaledVector(h,-serbest.dot(h)).normalize();/* avuç itişi: bilek geriye kırılır, avuç hedefe bakar */const yb=s['y'+k]||0;if(yb){const n0=EL[k].n.clone().applyQuaternion(Q().setFromRotationMatrix(new T.Matrix4().makeBasis(ap,h,V().crossVectors(ap,h))).multiply(EL[k].b));h.multiplyScalar(Math.cos(yb*D)).addScaledVector(n0,-Math.sin(yb*D)).normalize();}hq=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(ap,h,V().crossVectors(ap,h))).multiply(EL[k].b);}
    if(s.iz)hq=s.iz[k+'q'].clone();
    wr=hed.clone().sub(EL[k].o.clone().applyQuaternion(hq));
    const d=wr.clone().sub(sh);let Lr=d.length();d.normalize();const LL=Math.min(Lr,L*.995);
    const a=LU[k],b2=LF[k],p1=s.iz?s.iz[k+'p']:pl,px=p1.clone().addScaledVector(d,-p1.dot(d)).normalize(),an=Math.acos(Math.max(-1,Math.min(1,(a*a+LL*LL-b2*b2)/(2*a*LL))));
    el=sh.clone().addScaledVector(d,a*Math.cos(an)).addScaledVector(px,a*Math.sin(an));const w2=sh.clone().addScaledVector(d,LL);fd=w2.clone().sub(el).normalize();
    kol.son={sh,el,wr:w2,px,hq,eksik:Lr-LL};}
   const o=kol.son;W['upperarm'+e]=baz(o.el.clone().sub(sh),o.px).multiply(REL['upperarm'+e]);
   // ön kol dönüşü elin dönüşünün yarısını alır
   const f0=baz(o.wr.clone().sub(o.el),o.px).multiply(REL['lowerarm'+e]),hr=R['hand'+e].q.clone().premultiply(R['lowerarm'+e].q.clone().invert()),hn=f0.clone().multiply(hr);
   const dq=hn.clone().invert().multiply(hq),ek=EL[k].f,tw=2*Math.atan2(dq.x*ek.x+dq.y*ek.y+dq.z*ek.z,dq.w);let t=tw;while(t>Math.PI)t-=2*Math.PI;while(t<-Math.PI)t+=2*Math.PI;t=Math.sin(t)*1.6;
   W['lowerarm'+e]=Q().setFromAxisAngle(o.wr.clone().sub(o.el).normalize(),t*.55).multiply(f0);pos['lowerarm'+e]=o.el;pos['hand'+e]=o.wr;W['hand'+e]=hq;return o;};
  // iki el de yetişsin: kavrama noktası omuzlara çekilir
  const iki=s.t2;const ar=s.ar;for(let i=0;i<6;i++){for(const k of iki>.5?['A','B']:['A']){const e=sf[k],sh=R['upperarm'+e].p.clone().sub(R.spine_03.p).applyQuaternion(qc).add(pos.spine_03),h=k==='A'?g:g.clone().addScaledVector(b,-ar),d=h.clone().sub(sh),L=(LU[k]+LF[k])*1.0+.075,l=d.length();if(l>L)g.addScaledVector(d.normalize(),-(l-L));}}
  const yer=(b,gy)=>{const U=s.uc||1,R0=s.ur||.03,en=(R0-gy)/U;if(b.y<en){const h=Math.hypot(b.x,b.z)||1e-6,c=Math.sqrt(Math.max(0,1-en*en));b.x*=c/h;b.z*=c/h;b.y=en;}};yer(b,g.y);
  const acik=s.acik?kur(s.va,s.ve):null;let a=kol('A',g,b,acik);
  /* tut: namlu avuçtaki sap ekseninden en çok s.tut derece ayrılır; açı farkını bilek alır, kılıç yumruğun içinde dönmez */
  const sik=(b,k,hq)=>{const x=EL[k].a.clone().applyQuaternion(hq),t=x.angleTo(b),m=s.tut*D;if(t>m){const n=V().crossVectors(x,b);if(n.lengthSq()>1e-8)b.copy(x.applyAxisAngle(n.normalize(),m));}};if(s.tut&&!acik)sik(b,'A',a.hq);const kay=a.eksik>0?a.wr.clone().add(EL.A.o.clone().applyQuaternion(a.hq)).sub(g):V();g.add(kay);
  const oh=kur(s.oa,s.oe).multiplyScalar(s.or).add(C);let g2;
  if(iki>.5){g2=g.clone().addScaledVector(b,-ar);kol('B',g2,b);}else if(s.cift){kol('B',oh,kur(s.b2a,s.b2e));}else{const du=kur(s.ua,s.ue);kol('B',oh,null,du);}
  // yerele çevir
  const q={};for(const n of ord){const u=R[n].u;if(W[n]&&(!u||W[u]))q[n]=(u?W[u].clone():R[n].un.clone()).invert().multiply(W[n]);else{q[n]=(parmak[n]||R[n].l).clone();W[n]=(u?W[u].clone():R[n].un.clone()).multiply(q[n]);}
   if(n==='Root')W.Root=R.Root.q.clone(),q.Root=R.Root.l.clone();}
  const pl0=pos.pelvis.clone().sub(R.Root.p).applyQuaternion(R.Root.q.clone().invert());
  // silah çerçevesi: z = ağız yönü, x = keskin kenar yönü (parmak boğumları)
  const kn=EL.A.f.clone().applyQuaternion(W.hand_l),kx=kn.addScaledVector(b,-kn.dot(b)).normalize(),sm=new T.Matrix4().makeBasis(kx,V().crossVectors(b,kx),b);sm.setPosition(g);
  if(s.kure){/* küre ve kitap öbür avucun üstünde süzülür: fu avuçtan yükseklik, fy ek yükseklik, fs kendi ekseninde dönüş */const bq=W.hand_r,n=EL.B.n.clone().applyQuaternion(bq),up=V(0,1,0).lerp(n,s.kure).normalize(),z=EL.B.f.clone().applyQuaternion(bq);z.addScaledVector(up,-z.dot(up)).normalize().applyAxisAngle(up,(s.fs||0)*D);sm.makeBasis(V().crossVectors(up,z),up,z);sm.setPosition(pos.hand_r.clone().add(EL.B.o.clone().applyQuaternion(bq)).addScaledVector(n,s.fu).add(V(0,s.fy,0)).addScaledVector(z,-(s.mz||0)));}
  let sm2=null;if(s.cift){const b2=kur(s.b2a,s.b2e);if(s.tut)sik(b2,'B',kol.son.hq);const h=pos.hand_r.clone().add(EL.B.o.clone().applyQuaternion(W.hand_r));yer(b2,h.y);const k2=EL.B.f.clone().applyQuaternion(W.hand_r),x2=k2.addScaledVector(b2,-k2.dot(b2)).normalize();sm2=new T.Matrix4().makeBasis(x2,V().crossVectors(b2,x2),b2);sm2.setPosition(h);}
  return{bos:Math.max(0,kol.son.eksik),hA:[a.hq,a.px],hB:[kol.son.hq,kol.son.px],q,p:pl0,sm,sm2,wr:W.lowerarm_r,wp:pos.lowerarm_r,wh:pos.hand_r,wq:W.hand_r,wd:W,pos};
 }
 // tek düze kübik (PCHIP)
 function egri(ts,vs){const n=ts.length;if(n===1)return()=>vs[0];const h=[],d=[],m=[];for(let i=0;i<n-1;i++){h[i]=ts[i+1]-ts[i];d[i]=(vs[i+1]-vs[i])/h[i];}m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const w1=2*h[i]+h[i-1],w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i]);}}
  return t=>{if(t<=ts[0])return vs[0];if(t>=ts[n-1])return vs[n-1];let i=0;while(t>ts[i+1])i++;const x=(t-ts[i])/h[i],x2=x*x,x3=x2*x;return(2*x3-3*x2+1)*vs[i]+(x3-2*x2+x)*h[i]*m[i]+(-2*x3+3*x2)*vs[i+1]+(x3-x2)*h[i]*m[i+1];};}
 const AD={p:['px','py','pz'],w:['pw','pl','pr'],c:['cw','cl','cr'],h:['hw','hl','hr'],g:['ga','ge','gr'],b:['ba','be'],A:['Ax','Az','Aw','Ay','Ah'],B:['Bx','Bz','Bw','By','Bh'],o:['oa','oe','or'],u:['ua','ue'],d:['b2a','b2e'],v:['va','ve'],f:['fu','fy','fs'],y:['yA','yB']};
 // zincir: kalça önce, sonra göğüs, sonra el, en son silahın ucu
 const ON={px:.03,py:.02,pz:.03,pw:.045,pl:.03,pr:.03,cw:.02,cl:.015,cr:.015,hw:.05,hl:.03,hr:.03,ba:-.014,be:-.014,b2a:-.014,b2e:-.014};
 const UC={sword:[1.12,.04],great:[1.52,.05],axe:[.86,.27],mace:[.86,.15],hammer:[1.22,.2],spear:[1.9,.05],blades:[.78,.04],flail:[.9,.12],staff:[1.02,.12],lstaff:[1.36,.15],wand:[.43,.05],twand:[.41,.05],orb:[.16,.1],tome:[.18,.1],scepter:[.7,.08],athame:[.38,.04]};
 function klip(k){const taban=Object.assign({uc:UC[k.silah][0],ur:UC[k.silah][1],t2:1,ar:.17,cift:0,eA:0,eB:0},k.sabit),L=k.k.slice().sort((a,b)=>a[0]-b[0]),kn={};
  for(const[t,o]of L)for(const c in o){if(!AD[c])throw Error('kanal '+c+' '+k.ad);AD[c].forEach((n,i)=>{if(o[c][i]==null)return;(kn[n]||(kn[n]=[[],[]]));const K=kn[n];K[0].push(t);K[1].push(o[c][i]);});}
  const f={};for(const n in kn)f[n]=egri(kn[n][0],kn[n][1]);for(const c in AD)for(const n of AD[c])if(!f[n])f[n]=()=>0;
  const ham=t=>{const s=Object.assign({},taban);for(const n in f)s[n]=f[n](t+(ON[n]||0)*(k.gec==null?1:k.gec));
   // darbe titreşimi: ağırlık yere iner, gövde silkinir
   for(const[ht,g]of k.vur||[]){const x=t-ht;if(x>0&&x<.5){const e=Math.exp(-x/.085)*g;s.cl+=e*3.2*Math.sin(x*62);s.py-=e*.012*Math.abs(Math.sin(x*31));s.be+=e*2.2*Math.sin(x*70+.5);s.hl+=e*2.4*Math.sin(x*55);s.cw+=e*1.4*Math.sin(x*48);}}
   if(k.gizle)s.gizle=t>k.gizle[0]&&t<k.gizle[1];const nf=Math.sin(t*2.1);s.cl+=nf*.5;s.py+=nf*.0025;return s;};
  // bilek ve dirsek izleri: ham çözümü 120 Hz'de topla, zamanda yumuşat (ani dönüş kalmasın)
  const HZ=120,N=Math.ceil((k.sn+.3)*HZ),H=[];for(let i=0;i<=N;i++){const z=coz(ham(i/HZ));H.push({Aq:z.hA[0].clone(),Ap:z.hA[1].clone(),Bq:z.hB[0].clone(),Bp:z.hB[1].clone()});if(i)for(const c of['Aq','Bq'])if(H[i][c].dot(H[i-1][c])<0){const q=H[i][c];q.set(-q.x,-q.y,-q.z,-q.w);}}
  const SG=(taban.tut?.034:.034)*HZ,RW=Math.ceil(SG*3),IZ=H.map((_,i)=>{const o={};for(const c of['Aq','Bq','Ap','Bp']){const v=[0,0,0,0];for(let d=-RW;d<=RW;d++){const h=H[Math.max(0,Math.min(N,i+d))][c],w=Math.exp(-d*d/(2*SG*SG));v[0]+=h.x*w;v[1]+=h.y*w;v[2]+=h.z*w;if(c[1]==='q')v[3]+=h.w*w;}o[c]=c[1]==='q'?new T.Quaternion(...v).normalize():V(v[0],v[1],v[2]).normalize();}return o;});
  return t=>{const s=ham(t),x=Math.max(0,Math.min(N-1e-3,t*HZ)),i=x|0,f=x-i,a=IZ[i],b=IZ[i+1];s.iz={Aq:a.Aq.clone().slerp(b.Aq,f),Bq:a.Bq.clone().slerp(b.Bq,f),Ap:a.Ap.clone().lerp(b.Ap,f).normalize(),Bp:a.Bp.clone().lerp(b.Bp,f).normalize()};return s;};}
 return{coz,klip,R,ord,AY};
};
