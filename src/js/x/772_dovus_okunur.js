/* 772 · Dövüş okunurluğu: önem sırası = tehlike > düşman > kendi becerin > sayı > yazı.
   Teşhis (23 Ara, telefon boyunda kare dizisi): düşman gövdesi zeminle aynı parlaklıkta (79'a 64), aynı anda 5–8 durum yazısı düşmanın üstünde,
   her kritikte bütün ekranı kesen çizgi, vurulan düşman bembeyaz lekeye dönüyor.
   gövde: düşman kendi dokusunun rengiyle hafif ışır, kenar ışığı güçlenir (628'in gölgelendirici eki yerine; malzeme başına yine tek derleme).
   iz: bütün düşmanların ayağında tek çizimlik işaret. Kor = seni gördü, dolan kızıl = vurmak üzere, altın = seçkin; donmuş, yanan, çarpılmış, sersem ayrı desen.
   söz: durum yazısı oyuncu başına ilk 3 kez görünür, sonra yerini ayak deseni alır; aynı anda tek söz. Hasar sayılarına dokunulmaz.
   Kapatma: SET.govde772 / iz772 / soz772 = false ya da ?d770=0 */
const OKU772=(()=>{
 const on=k=>DVS770.on(k),S={iz:0,soz:0,sus:0};
 /* --- gövde --- */
 const U={dol:{value:0},rim:{value:new THREE.Color(0)}},HAZIR=new WeakSet(),RIM=new THREE.Color(0x7396c8);
 if(DVS770.acik){kenar628=function(m){if(!m||HAZIR.has(m)||KR628.set.has(m)||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial||m.isMeshToonMaterial))return;
  HAZIR.add(m);KR628.set.add(m);const prev=m.onBeforeCompile,key=m.customProgramCacheKey;if(prev&&prev.kr628)return;
  m.onBeforeCompile=function(sh,r){if(typeof prev==='function')prev.call(this,sh,r);if(sh.fragmentShader.includes('uDol772;'))return;sh.uniforms.uRim628=U.rim;sh.uniforms.uDol772=U.dol;
   sh.fragmentShader='uniform vec3 uRim628;\nuniform float uDol772;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n {vec3 n772=normalize(normal);float k628=1.-clamp(abs(dot(n772,normalize(vViewPosition))),0.,1.);totalEmissiveRadiance+=uRim628*(k628*k628*(.35+.65*k628))+diffuseColor.rgb*uDol772*clamp(1.3-2.*dot(diffuseColor.rgb,vec3(.3,.55,.15)),.18,1.)*(.45+.55*clamp(n772.y*.6+.5,0.,1.));}');};
  m.onBeforeCompile.kr628=1;if(prev&&prev.y671)m.onBeforeCompile.y671=prev.y671;
  m.customProgramCacheKey=function(){return (key?key.call(this):'')+'|kr628d772';};m.needsUpdate=true;};}
 /* karakter modeli geç yüklenir ya da malzemesi sonradan değişir: kare başına bir düşman yeniden taranır */
 let sr=0;function tara(){const E=Z.enemies;if(!E.length)return;const e=E[sr++%E.length];if(!e||e.dead||e.gone||!e.rig)return;/* yeni malzeme yoksa kahramanın bütün ağacı boşuna gezilmez */
  const p=G671.pr===P.rig?G671.ps:null;let y=!p;if(p)e.rig.root.traverse(o=>{if(y||!o.isMesh||!o.material)return;for(const m of Array.isArray(o.material)?o.material:[o.material])if(!KR628.set.has(m)&&!p.has(m)&&(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial||m.isMeshToonMaterial)){y=true;break;}});if(y)kenarE628(e);}
 let gv=-1;function govde(){const v=on('govde772')?1:0;if(v===gv)return;gv=v;U.dol.value=v?.62:0;U.rim.value.copy(v?RIM:KR628.u.value);}
 /* --- ayak izi --- */
 const N=64,RENK={gor:[.93,.27,.13],uyku:[.62,.56,.47],secki:[1,.74,.2],buz:[.2,.7,1],ates:[1,.42,.06],simsek:[.66,.38,1],sersem:[.95,.86,.42]};
 let im,aR,aP;
 function kur(){const g=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2);aR=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);aP=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);aR.setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);aP.setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);g.setAttribute('aR',aR);g.setAttribute('aP',aP);
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{t:{value:0}},
   vertexShader:'attribute vec4 aR,aP;varying vec4 vR,vP;varying vec2 q;void main(){vR=aR;vP=aP;q=position.xz;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',
   /* vR: renk, güç · vP: saldırı dolumu, desen (0 yok 1 buz 2 ateş 3 şimşek 4 sersem), kalınlık, tohum */
   fragmentShader:`uniform float t;varying vec4 vR,vP;varying vec2 q;
   void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float w=vP.z;
    float golge=.25*(1.-smoothstep(.30,.88,r));
    float cizgi=smoothstep(.87-w,.90-w,r)*(1.-smoothstep(.88,.91,r));
    float dis=smoothstep(.88,.91,r)*(1.-smoothstep(.98,1.,r));/* dış çeper: yarıçapın son %10'u siyah; renkli iz %60 kısık (Emre 25 Ara). Vuruş dolumu tam kalır */
    float d=0.,s=vP.w;
    if(vP.y>.5){if(vP.y<1.5)d=1.-smoothstep(.0,.10,abs(sin(a*3.))*r-.03);
     else if(vP.y<2.5)d=smoothstep(.45,.75,.5+.5*sin(a*7.+s+3.*sin(r*9.-t*7.)))*(1.-smoothstep(.55,.84,r));
     else if(vP.y<3.5)d=1.-smoothstep(.02,.09,abs(sin(a*2.5+s+floor(t*9.)*1.7+.7*sin(r*17.)))*r);
     else d=smoothstep(.52,.56,r)*(1.-smoothstep(.66,.70,r))*step(.38,fract((a/6.2832+t*.6)*3.));d*=1.-smoothstep(.80,.88,r);}
    float dol=vP.x>0.?1.-smoothstep(vP.x*.9-.03,vP.x*.9,r):0.;
    vec3 c=mix(vec3(.02,.012,.01),vR.rgb,clamp(cizgi+d*.9,0.,1.));float al=max(golge*vR.a,max(dis*.6,max(cizgi*.14,d*.16))*vR.a);
    if(dol>0.){c=mix(c,vec3(1.,.16+.5*vP.x*vP.x,.06),dol*.8);al=max(al,dol*(.28+.5*vP.x));}
    gl_FragColor=vec4(c,al);}`});
  im=new THREE.InstancedMesh(g,m,N);im.instanceMatrix.setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);im.name='iz772';im.frustumCulled=false;im.renderOrder=1;im.count=0;scene.add(im);}
 // Yalnız değişen nitelik yuvaları; çizilmeyen karelerde de PSys aralığı biriktirir.
 function iz4(a,n,x,y,z,w){const i=n*4,b=a.array;
  if(Object.is(b[i],Math.fround(x))&&Object.is(b[i+1],Math.fround(y))&&Object.is(b[i+2],Math.fround(z))&&Object.is(b[i+3],Math.fround(w)))return;
  a.setXYZW(n,x,y,z,w);PSys.dirty(a,i,i+4);}
 function iz(dt){
  const ac=on('iz772')&&Z.kind!=='town';if(!ac){if(im)im.visible=false;S.iz=0;return;}if(!im)kur();if(im.parent!==scene)scene.add(im);im.material.uniforms.t.value=T;let n=0,lo=N,hi=0;const b=im.instanceMatrix.array;
  for(const e of Z.enemies){if(n>=N)break;if(e.dead||e.gone||e.ally||e.pvp!=null||!e.rig?.root.visible||e.rise>0||e.rise35>0)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz>300)continue;
   const A=e.ail||{},des=A.frozen>0?1:A.stunned>0?4:A.shock>0?3:A.ign>0?2:0,C=des?RENK[['','buz','ates','simsek','sersem'][des]]:e.rar>=2||e.boss?RENK.secki:e.aggro?RENK.gor:RENK.uyku;
   const vurus=!e.boss&&e.aggro&&e.act&&!e.hitDone&&e.actDur>0?clamp(e.actT/(e.actDur*(e.hitAt||.55)),.05,1):0,r=(e.r||.35)*(e.boss?1.5:1.75)+.12,y=typeof gY10==='function'?gY10(e.x,e.z):0;
   // InstancedMesh starts with identity matrices; only scale and position components ever vary.
   const i=n*16,fr=Math.fround(r),fx=Math.fround(e.x),fy=Math.fround((y||0)+.055),fz=Math.fround(e.z);
   if(!Object.is(b[i],fr)||!Object.is(b[i+10],fr)||!Object.is(b[i+12],fx)||!Object.is(b[i+13],fy)||!Object.is(b[i+14],fz)){
    b[i]=b[i+10]=fr;b[i+12]=fx;b[i+13]=fy;b[i+14]=fz;lo=Math.min(lo,n);hi=n+1;}
   iz4(aR,n,C[0],C[1],C[2],des||e.aggro||e.rar>=2?1:.55);iz4(aP,n,vurus,des,e.rar>=2||e.boss?.11:.055,(e.x*7+e.z*3)%6);n++;}
  im.count=S.iz=n;im.visible=n>0;if(hi>lo)PSys.dirty(im.instanceMatrix,lo*16,hi*16);}
 /* --- söz --- */
 const DURUM=/^(dondu|çarpıldı|sersemledi|iletim|buhar|plazma|plazma zinciri|aşırı yük|kristal kırılma|kibir cezası|çarpma|çarpışma!?|zırh yarıldı|kırılgan!?|frozen|shocked|stunned|steam burst|plasma arc|overload|collision!?|pride punished|conducted)/i;
 let son=-9,sonK='';
 if(DVS770.acik){
  {const _d=dmgNum;dmgNum=function(x,z,v,type){const say=DNS.length,uc=DNS[say-1],r=_d.apply(this,arguments);try{
    if(typeof v!=='string'||/^[\d.,+\-×x\sKMB!%]+$/.test(v)||type==='hurt'||type==='heal'||type==='player'||type==='gold'||!on('soz772')||Z?.kind!=='dungeon')return r;
    const k=v.toLocaleLowerCase('tr'),ds=DURUM.test(k),L=P.so772||(P.so772={}),kisa=T-son<(k===sonK?4:.9);
    if(kisa||ds&&(L[k]||0)>=3){const s=DNS[DNS.length-1];if(s&&s!==uc){DNS.pop();s.el.remove();}S.sus++;return r;}
    son=T;sonK=k;S.soz++;if(ds)L[k]=(L[k]||0)+1;}catch(e){}return r;};}
  /* vuruş parlaması: kısa kalsın, düşman lekeye dönmesin */
  ON.add('hit',e=>{if(e&&e.flash>.08&&on('govde772'))e.flash=.08;},-950,'okunur772');
  const st=document.createElement('style');st.textContent='html.o772 .slash5{display:none!important}';document.head.appendChild(st);
  XTICK.push(dt=>{if(!P||!Z||MODE!=='play')return;govde();tara();iz(dt);document.documentElement.classList.toggle('o772',on('soz772'));});
 }
 return{U,S,on,DURUM};
})();
