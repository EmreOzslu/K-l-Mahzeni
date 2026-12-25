/* 1136d · Kalede: Hollis'in konuşma kartında "Sondaj günü" ve anlatı bitince kuyu yanında altıncı tas.
   Tası doldurursan ertesi gün boş bulunur. Beşte bir ihtimalle dolu kalır; o gün kalede kimsenin tanımadığı biri dolaşır, yanına varılmaz. Ödül vermez. */
const TAS1136=(()=>{
 const K=SONDAJ1136,A=SAHNE1136,T2=K.T2,S={p:null,m:null,it:null,z:null,k:null,err:null};
 /* kale ışığı sahneninkinden açık: aynı tas burada koyu ahşap ve daha iri */
 const TG=[];const tasG=d=>TG[d]||(TG[d]=KIR718.paint([[RG.cyl,0,.09,0,.19,.17,.19,0x3a2616],[RG.cyl,0,.175,0,.21,.035,.21,0x4e351f],[RG.cyl,0,.186,0,.172,.03,.172,d?0x8a5a1c:0x0e0a07]]));
 function yad(on){const z=TOWN;if(!on){if(S.k){S.k.g.parent&&S.k.g.parent.remove(S.k.g);try{disposeRig(S.k.r);}catch(e){}S.k=null;}return;}if(S.k)return;const w=2.4,x=S.p.x+Math.sin(w)*17,y=S.p.z+Math.cos(w)*17,f=freeSpot(z,x,y)||{x,z:y};
  const q=GECE1103.kisi({group:z.group,an:{K:[]}},f.x,f.z,{ad:K.KISI.yad[0],is:'derin',g:'m',k:11});q.gz=0;S.k=q;}
 function yadTik(dt){const q=S.k;if(!q)return;const d=Math.hypot(P.x-q.x,P.z-q.z);if(!q.g.visible){if((q.gz-=dt)<=0){const a=Math.random()*6.28,f=freeSpot(TOWN,S.p.x+Math.sin(a)*13,S.p.z+Math.cos(a)*13);if(f&&Math.hypot(f.x-P.x,f.z-P.z)>13){q.x=f.x;q.z=f.z;q.g.visible=true;}else q.gz=2;}return;}
  if(d<7&&!q.yol){const a=Math.atan2(q.x-P.x,q.z-P.z);GECE1103.git(q,q.x+Math.sin(a)*11,q.z+Math.cos(a)*11,2.2);}else if(!q.yol)q.r.yaw.rotation.y+=angDiff(Math.atan2(q.x-P.x,q.z-P.z),q.r.yaw.rotation.y)*Math.min(1,dt*3);if(d>13.5&&q.yol||q.yol&&blocked(q.x,q.z,.2)&&d>9){q.yol=null;q.g.visible=false;q.gz=9;return;}GECE1103.yuru(q,dt);q.g.position.set(q.x,0,q.z);}
 function bas(){const t=K.rec().t;if(t.d===0){t.d=1;sfx('drink');msg(T2('Altıncı tası doldurdun.','You filled the sixth bowl.'));}else if(t.d===1)msg(T2('Dolu. Yarın bakarsın.','It is full. Look again tomorrow.'));else msg(T2('Dolu kalmış. Üstünde ince bir zar tutmuş.','Still full. A thin skin has formed on it.'));yaz();save();}
 function yaz(){const d=K.rec().t.d;if(S.m)S.m.geometry=tasG(d?1:0);if(S.it)S.it.label=d?T2('Altıncı tas','Sixth bowl'):T2('Tası doldur','Fill the bowl');}
 function kur(){const z=TOWN,var_=K.on()&&K.rec().n>0&&CK1078.on();if(S.z===z&&!!S.m===var_)return;if(S.m&&S.z){S.m.parent&&S.m.parent.remove(S.m);S.ku.parent&&S.ku.parent.remove(S.ku);const i=S.z.inter.indexOf(S.it);if(i>=0)S.z.inter.splice(i,1);S.m=S.it=null;yad(0);}S.z=z;if(!var_)return;
  const p=S.p=CK1078.yer(z,K21.cx-7.5,K21.cz+5.5,1.6);S.ku=new THREE.Mesh(S.G||(S.G=KIR718.paint([[RG.cyl,0,.2,0,.31,.4,.31,0x241a11],[RG.cyl,0,.405,0,.29,.02,.29,0x4a3722]])),KIR718.mt());S.ku.position.set(p.x,0,p.z);S.m=new THREE.Mesh(tasG(0),KIR718.mt());S.m.position.set(p.x,.42,p.z);for(const m of[S.ku,S.m]){m.userData.keep12=1;z.group.add(m);}
  S.it={kind:'tas1136',x:p.x,z:p.z,r:1.7,label:'',g:S.ku,act:bas};z.inter.push(S.it);yaz();yad(K.rec().t.d===2);}
 if(K.AK){try{MUHUR780.TUR.tas1136='goz';}catch(e){}
  CK1078.gun('tas1136',64,(r,g,x)=>{const k=K.rec();if(!k.n)return;const t=k.t;if(t.d===1){t.n=(t.n|0)+1;t.d=x()<.2?2:0;}else if(t.d===2)t.d=0;if(Z===TOWN&&S.m){yaz();yad(t.d===2);}});
  let t=1;XTICK.push(dt=>{if(!P||Z!==TOWN){if(S.k)S.k.gz=0;return;}if(S.k)yadTik(dt);if((t-=dt)>0)return;t=1.3;try{kur();if(S.m){yaz();const v=K.rec().t.d===2;if(v!==!!S.k)yad(v);}}catch(e){S.err=String(e&&e.stack||e);console.warn('1136 tas',e);t=1e9;}});
  const _s=show29;show29=function(o){const r=_s.apply(this,arguments);try{const N=HK29.el&&HK29.el.querySelector('nav');if(o&&o.n==='Hollis'&&K.on()&&N&&!N.querySelector('[data-sd1136]')){N.insertAdjacentHTML('afterbegin',`<button data-sd1136>${T2('Sondaj günü','The day of the drilling')}</button>`);N.querySelector('[data-sd1136]').onclick=e=>{e.stopPropagation();const k=K.rec();
    show29(o,k.b?T2('Nerede kalmıştım? Otur, devamı var.','Where was I? Stay, there is more.'):k.n?T2('Bir daha mı? İyi. Bu sefer sen say.','Again? Very well. This time you do the counting.'):T2('İpi tutan çocuğu mu soruyorsun? On beş yaşında bir sersemdi. Anlatayım da bitsin.','You ask about the rope boy? A fool of fifteen. Let me tell it and be done.'));
    const b=HK29.el.querySelector('nav [data-sd1136]');if(b){b.textContent=k.b?`${T2('Devam et','Go on')} · ${T2(...K.AD[k.b])}`:T2('Anlat, dinliyorum','Tell me, I am listening');b.onclick=q=>{q.stopPropagation();close29();A.gir();};}};}}catch(e){console.warn('1136 kart',e);}return r;};}
 return{S,kur,bas,yad,yadTik};
})();
