/* 1094b · Olay yeri ve darağacı. Vaka açılınca kasabanın bir köşesinde üstü örtülü ceset, dört kazık ve ip durur; başında incelenir.
   Konsey'e isim verilince meydanda darağacı kurulur, ertesi gün kalkar. İkisi de tek birleşik ağ, ortak malzeme (KIR718), yeni ışık yok.
   Şüphelilerin konuşma kartına "O gece" düğmesi gelir; halk vaka sürerken kapı kilitler gibi konuşur. */
const YER1094=(()=>{
 const V=KATIL1094,T2=(a,b)=>T16(a,b),S={z:null,ceset:null,dar:null,im:null,p:null,lt:0,ls:0,err:null},NOK=[[21.5,30.5],[38.5,30.5],[17.5,17.5],[42.5,20.5],[24.5,14.5]];
 /* örtü: tek yüzey. Boyun, göğüs, diz ve ayak kumaşın altından okunur; etek yere kıvrılarak iner */
 function ortuG(){const N=26,M=12,p=[],ix=[],g=new THREE.BufferGeometry(),pr=[[0,.02],[.05,.17],[.10,.21],[.155,.20],[.20,.12],[.27,.22],[.36,.245],[.47,.20],[.55,.175],[.66,.185],[.73,.15],[.84,.10],[.90,.17],[.94,.19],[.97,.08],[1,.015]],gen=[[0,.12],[.1,.16],[.2,.20],[.28,.33],[.45,.28],[.6,.25],[.8,.18],[1,.13]],
  al=(L,t)=>{for(let i=1;i<L.length;i++)if(t<=L[i][0]){let k=(t-L[i-1][0])/(L[i][0]-L[i-1][0]);k=k*k*(3-2*k);return L[i-1][1]+(L[i][1]-L[i-1][1])*k;}return L[L.length-1][1];};
  for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const u=i/N,w=j/M*2-1,h=al(pr,u),e=al(gen,u),z=w*(e+.17+.025*Math.sin(u*31+w*2)),q=Math.abs(z)/e,d=q<1?Math.pow(1-q*q,.42):0,kv=.010*Math.sin(u*43+w*5)+(q>=1?.016*Math.abs(Math.sin(u*27+(w>0?1:0))):0),bac=u>.56&&u<.93?.05*Math.exp(-Math.pow(z/.05,2)):0;p.push((u-.5)*2.06,Math.max(.018,.03+h*d*1.25-bac+kv),z);}
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;ix.push(a,a+1,b,b,a+1,b+1);}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();return g;}
 function cesetM(){const k=0x9c907a,b=0x3a2a1c,i=0x8a7450,A=[[RG.box,0,.012,0,2.36,.02,1.10,0x241a14],[ortuG(),0,0,0,1,1,1,k],[RG.box,.36,.022,.60,.40,.012,.24,0x3e120e,0,.3],[RG.box,-.30,.05,.52,.34,.05,.09,0x8a6a54,0,.7,.15]];
  for(const[x,z]of[[-1.55,-1],[1.55,-1],[-1.55,1],[1.55,1]])A.push([RG.cyl,x,.42,z,.05,.84,.05,b],[RG.sph,x,.85,z,.06,.05,.06,b]);
  for(const z of[-1,1])A.push([RG.box,0,.66,z,3.06,.035,.035,i]);A.push([RG.box,-1.55,.66,0,.035,.035,1.98,i]);
  /* sönük fener ve kanıt sepeti */A.push([RG.cyl,1.36,.10,.72,.11,.20,.11,0x2c2620],[RG.cyl,1.36,.24,.72,.07,.08,.07,0x5c5448],[RG.box,-1.26,.11,.72,.34,.22,.24,0x5a4128],[RG.box,-1.26,.23,.72,.26,.02,.17,0xc8bb9c]);const G=KIR718.paint(A),C=G.attributes.color,Q=G.attributes.position;/* örtünün rengi noktalı değil, kıvrıma göre: çukur koyu, sırt açık */for(let n=36;n<36+26*12*6;n++){const f=.62+Math.min(.42,Q.getY(n)*1.35);C.setXYZ(n,.50*f,.46*f,.385*f);}return G;}
 function darM(){const a=0x3a2a1c,b=0x241811,i=0x9a835c,A=[[RG.box,0,.55,0,2.3,.10,1.9,a],[RG.box,-.95,.27,.75,.12,.54,.12,b],[RG.box,.95,.27,.75,.12,.54,.12,b],[RG.box,-.95,.27,-.75,.12,.54,.12,b],[RG.box,.95,.27,-.75,.12,.54,.12,b],[RG.box,-.85,1.95,-.6,.16,2.8,.16,b],[RG.box,-.15,3.28,-.6,1.6,.14,.14,b],[RG.box,-.55,2.98,-.6,.09,.72,.09,a,0,0,-.8],[RG.cyl,.42,2.92,-.6,.022,.62,.022,i]];
  for(let q=0;q<8;q++){const t=q/8*6.283;A.push([RG.sph,.42+Math.sin(t)*.13,2.46+Math.cos(t)*.17,-.6,.035,.045,.035,i]);}for(let q=0;q<3;q++)A.push([RG.box,1.34+q*.24,.42-q*.15,0,.26,.07,.86,a]);return KIR718.paint(A);}
 const sil=k=>{const m=S[k];if(!m)return;if(m.parent)m.parent.remove(m);m.geometry.dispose();S[k]=null;};
 function koy(k,geo,p,ry){const m=new THREE.Mesh(geo,KIR718.mt());m.position.set(p.x,0,p.z);m.rotation.y=ry||0;m.name=k+'1094';m.castShadow=!LOW;m.receiveShadow=true;m.userData.k21=1;m.userData.keep12=1;S.z.group.add(m);S[k]=m;}
 function imSil(){if(!S.im||!S.z)return;const i=S.z.inter.indexOf(S.im);if(i>=0)S.z.inter.splice(i,1);S.im=null;S.p=null;}
 function kur(){const z=TOWN;if(!z||!z.group||typeof KIR718==='undefined')return;if(S.z!==z){if(S.z){sil('ceset');sil('dar');}S.z=z;S.im=S.p=null;S.no=0;}const r=V.on()?V.rec():null,v=r&&r.d,no=v?r.no*10+v.saat+1:0;
  if(S.no!==no){sil('ceset');imSil();S.no=no;if(v){const n=NOK[(r.no+v.saat)%NOK.length],p=CK1078.yer(z,n[0],n[1],2.6);if(p){S.p=p;koy('ceset',cesetM(),p,(v.saat-2)*.5);S.im={kind:'olay1094',x:p.x,z:p.z,r:2.1,g:null,label:T2('Olay yeri','The scene'),get hidden(){return !V.on()||!V.rec().d;},act(){sfx('ui_open');openX('katil1094');}};z.inter.push(S.im);}}}
  const d=!!(v&&v.as!=null);if(d!==!!S.dar){sil('dar');if(d){const p=CK1078.yer(z,36,28.5,2.6)||{x:36.5,z:29};koy('dar',darM(),p,.25);}}}
 const yakin=()=>!!(S.p&&Z===TOWN&&P&&Math.hypot(P.x-S.p.x,P.z-S.p.z)<4.5);
 const LAF=[['Kapını kilitle bu gece.','Lock your door tonight.'],['Aramızdan biri. Aramızdan biri yaptı.','One of us. One of us did it.'],['Ben bir şey görmedim. Görsem de söylemem.','I saw nothing. If I had, I would not say.'],['Konsey birini bulur. Hep bulur.','The Council will find someone. It always does.'],['Çocukları suya yollamıyoruz artık.','We no longer send the children for water.']];
 function laf(){if(!HK29||HK29.talk)return;const o=HK29.list.find(o=>o.vis&&!o.talk&&!o.sz28&&o.kind!=='kid'&&Math.hypot(o.x-P.x,o.z-P.z)<4.5);if(!o)return;const l=LAF[S.ls++%LAF.length];bark29(o,T2(l[0],l[1]));S.lt=T+45;}
 if(V.AK){
  V.S.degis=()=>{try{kur();}catch(e){S.err=String(e);console.warn('1094 yer',e);}};
  let t=1,own=null;XTICK.push(dt=>{if((t-=dt)>0)return;t=.8;if(!P||Z!==TOWN)return;if(own!==P){own=P;S.no=-1;}V.S.degis();if(V.on()&&V.rec().d&&T>S.lt)laf();});
  /* konuşma kartı */
  const _s=show29;show29=function(o){const r=_s.apply(this,arguments);try{const v=V.on()&&V.rec().d,i=v&&o?v.s.findIndex(q=>q.n===o.n):-1,tn=v&&o&&v.w===o.n&&V.tanik(),N=HK29.el&&HK29.el.querySelector('nav');if(N&&(i>=0||tn)&&!N.querySelector('[data-kt94]')){N.insertAdjacentHTML('afterbegin',`<button data-kt94="${i}">${i>=0?T2('O gece','That night'):T2(`${v.s[v.e].n} o gece`,`${v.s[v.e].n} that night`)}</button>`);N.querySelector('[data-kt94]').onclick=e=>{e.stopPropagation();if(i>=0){close29();DEFTER1094.ac(i);}else{const c=V.tanikSor();if(c)show29(o,T2(c[0],c[1]));}};}}catch(e){console.warn('1094 kart',e);}return r;};
  try{MUHUR780.TUR.olay1094='goz';}catch(e){}
 }
 return{S,kur,yakin,NOK};
})();
