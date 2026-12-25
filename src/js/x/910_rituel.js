/* 910 · Kül Ritüeli sunağı (V4-12, gece 6/10): bazı katlarda dört mangallı taş sunak çıkar. Dokununca ritüel başlar:
 mangallar birer birer tutuşur, sunağın çevresinden üç dalga düşman yükselir (üçüncüde seçkin bir bekçi). Sunaktan 18 m uzaklaşırsan ya da ölürsen ritüel bozulur.
 Kazanınca haraç: üç karttan biri seçilir (Kader: efsanevi eşya · Hazine: altın yığını · Lütuf: kat boyunca +%30 hasar, +%15 hız).
 Kat olayları havuzuna (FEV) katılır; misafir (online) oyuncuda çalışmaz. Kapatma: ?c910=0. */
const RIT910=(()=>{
 const off=/[?&]c910=0/.test(location.search);
 const S={a:null,U:{T:{value:0},on:{value:0}},G:null,err:0};
 function res(){if(S.G)return S.G;const st=propMats().stoneD,dk=propMats().metal;
  const fl=new THREE.MeshBasicMaterial({color:0xff7a2a,toneMapped:false,transparent:true,opacity:.92,depthWrite:false});
  const rune=new THREE.ShaderMaterial({uniforms:S.U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,
   vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float T,on;varying vec2 vU;void main(){float r=length(vU);float a=atan(vU.y,vU.x)-T*(.15+on*.6);
float band=smoothstep(.72,.76,r)*smoothstep(.97,.93,r);float g=step(.45,fract(a*5.1))*step(.25,fract(a*22.9));float ring=smoothstep(.018,0.,abs(r-.7))+smoothstep(.018,0.,abs(r-.98))+smoothstep(.015,0.,abs(r-.36))*on;
float star=smoothstep(.02,0.,abs(sin(a*2.5+T*on*.3)*r-.0))*step(r,.7)*on*.6;float v=(band*g*.7+ring+star)*(.35+.65*on)*(.7+.3*sin(T*3.+a*4.));
gl_FragColor=vec4(vec3(1.,.36,.12)*v,1.);}`});
  const rg=new THREE.PlaneGeometry(9,9);rg.rotateX(-Math.PI/2);rg.translate(0,.05,0);
  S.G={st,dk,fl,rune,rg,base:new THREE.BoxGeometry(1.8,.55,1.2),top:new THREE.BoxGeometry(2.1,.18,1.45),sk:new THREE.DodecahedronGeometry(.2,0),
   post:new THREE.CylinderGeometry(.09,.12,1.1,6),bowl:new THREE.CylinderGeometry(.34,.16,.22,8,1,true),fla:new THREE.ConeGeometry(.2,.55,7)};return S.G;}
 function build(g){const G=res();const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;};
  add(G.base,G.st,0,.28,0);add(G.top,G.st,0,.64,0);add(G.sk,G.dk,0,.86,0);const fls=[];
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,x=Math.cos(a)*3.2,z=Math.sin(a)*3.2;add(G.post,G.dk,x,.55,z);add(G.bowl,G.dk,x,1.15,z);const f=add(G.fla,G.fl,x,1.48,z);f.visible=false;fls.push(f);}
  const r=new THREE.Mesh(G.rg,G.rune);r.renderOrder=3;g.add(r);g.userData.fls=fls;}
 function mobs(z){const a=ACTS[z.act]||ACTS[0];return (a.mobs||['zombie']).filter(t=>ENEMY[t]);}
 function wave(A){const z=A.z,n=4+A.w*2,L=mobs(z);A.e=[];for(let i=0;i<n;i++){const ang=Math.random()*6.283,d=5+Math.random()*3;let x=A.x+Math.cos(ang)*d,y=A.y+Math.sin(ang)*d;
   try{if(typeof freeSpot==='function'){const q=freeSpot(z,x,y);if(q){x=q.x;y=q.z;}}}catch(e){}
   const e=spawnEnemy(z,pick(L),x,y,(A.w===2&&i===0)?2:(Math.random()<.2?1:0),{aggro:1});if(e){e.rit910=1;A.e.push(e);try{fireBurst(x,.3,y,.6);}catch(_){}}}
  const T=typeof T16==='function'?T16:(a,b)=>a;bigMsg(T('RİTÜEL · DALGA ','RITUAL · WAVE ')+(A.w+1)+'/3','#ff7a3a');try{sfx('roar');}catch(e){}}
 function lit(A,k){const f=A.it.g.userData.fls||[];for(let i=0;i<f.length;i++)f[i].visible=i<k;
  while(A.lights<k&&A.lights<4){const a=A.lights*Math.PI/2+Math.PI/4;A.z.lights.push({x:A.x+Math.cos(a)*3.2,y:1.4,z:A.y+Math.sin(a)*3.2,c:0xff6a2a,i:1.3,r:5,fl:1});A.lights++;}}
 function reward(A){const T=typeof T16==='function'?T16:(a,b)=>a,x=A.x,y=A.y,z=A.z;const gold=Math.round(60*Math.pow(1.075,z.alvl||1));
  modal(`<div class="rcw rit910"><small>${T('KUYU RİTÜELİ TAMAM','WELL RITUAL COMPLETE')}</small><h3>${T('Haracını seç','Choose your tribute')}</h3><div class="xpc">
<button class="btn" data-r910="0"><b>${T('Kader','Fate')}</b><small>${T('Bir efsanevi eşya','One legendary item')}</small></button>
<button class="btn" data-r910="1"><b>${T('Hazine','Treasure')}</b><small>${T(gold+' altın',gold+' gold')}</small></button>
<button class="btn" data-r910="2"><b>${T('Lütuf','Boon')}</b><small>${T('Bu kat boyunca +%30 hasar, +%15 hız','This floor: +30% damage, +15% speed')}</small></button></div></div>`,
  o=>o.querySelectorAll('[data-r910]').forEach(b=>b.onclick=()=>{modalClose();const k=+b.dataset.r910;
   if(k===0){dropItem(makeGear((z.alvl||1)+2,4),x+1,y+1);bigMsg(T('KADER','FATE'),'#ffb04a');}
   else if(k===1){P.gold+=gold;for(let i=0;i<5;i++)after(.08*i,()=>{try{fireBurst(x+R(-1,1),.4,y+R(-1,1),.5);}catch(_){}});msg(`+${gold} ${T('altın','gold')}`);try{sfx('gold');}catch(_){}}
   else{z.rit910=1;buffOn('rit910',9999);bigMsg(T('RİTÜEL LÜTFU','RITUAL BOON'),'#ff7a3a');}
   try{sfx('myth');}catch(_){}}));}
 function start(it,z){if(S.a||guestNet())return;it.used=true;it.label=(typeof T16==='function'?T16('Kuyu Sunağı · ritüel sürüyor','Well Altar · ritual active'):'Kuyu Sunağı · ritüel sürüyor');
  S.a={it,z,x:it.x,y:it.z,w:0,e:[],t:1.2,lights:0,st:'bek'};lit(S.a,1);try{sfx('bell');}catch(e){}}
 function fail(A,why){S.a=null;S.U.on.value=0;const T=typeof T16==='function'?T16:(a,b)=>a;banner(T('Ritüel bozuldu','Ritual broken'),why);for(const e of A.e)if(!e.dead)e.rit910=0;}
 function place(z){if(!z||z.kind!=='dungeon'||z.boss||guestNet())return;let p=null;for(let i=0;i<16&&!p;i++){const q=rndSpot(z);if(q&&(typeof blocked!=='function'||!blocked(q.x,q.z,2.5))&&!(z.inter||[]).some(i=>Math.hypot(i.x-q.x,i.z-q.z)<7))p=q;}if(!p)return;
  const T=typeof T16==='function'?T16:(a,b)=>a;const it=inter(z,p.x,p.z,'rit910',T('Kuyu Sunağı · ritüeli başlat','Well Altar · begin the ritual'),0xff6a2a,function(){start(this,z);},build);}
 if(!off){if(typeof FEV!=='undefined')FEV.rituel910=function(z){if(Math.random()<.7)place(z);};
  XSTAT.push(add=>{if(BUFF.rit910>0&&Z&&Z.rit910){add('allMore',30);add('move',15);}});
  XTICK.push(dt=>{try{S.U.T.value=(S.U.T.value+dt)%1000;const A=S.a;if(!A)return;if(Z!==A.z){S.a=null;S.U.on.value=0;return;}
   S.U.on.value=Math.min(1,S.U.on.value+dt);if(P.dead)return fail(A,'');if(Math.hypot(P.x-A.x,P.z-A.y)>18)return fail(A,typeof T16==='function'?T16('Sunaktan uzaklaştın','You left the altar'):'');
   if(A.st==='bek'){A.t-=dt;if(A.t<=0){A.st='dov';wave(A);lit(A,A.w+2);}return;}
   if(A.e.every(e=>e.dead||e.gone)){A.w++;if(A.w>=3){S.a=null;lit(A,4);A.it.label=typeof T16==='function'?T16('Kuyu Sunağı · tamamlandı','Well Altar · complete'):'';reward(A);return;}A.st='bek';A.t=2.2;}}catch(e){if(++S.err<3)console.warn('rit910',e);}});}
 return {S,place,start,reward,lit};
})();
