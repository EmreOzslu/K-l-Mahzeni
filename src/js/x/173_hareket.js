/* 173 · Kafes Yemini: 8 sınıf × 30 yerinde klip. Oynanışta yalnız görsel omurga/baş katkısı,
   atölyede tüm iskelet. Hasar, oyuncu hareketi, silah tutuşu veya kayıt şeması bu modüle bağlı değildir. */
const HAREKET173={
 ids:['sovalye','bekci','cadi','rahip','avci','arbalet','rahibe','dansci'],
 names:['Pas Şövalyesi','Zincir Bekçisi','Fırtına Cadısı','Kan Rahibi','Gölge Avcısı','Demir Arbaletçi','Kıyı Mızrakçısı','Ayna Dansçısı'],
 upper:['spine_01','spine_02','spine_03','head'], memo:new Map(),
 q:new THREE.Quaternion(),q2:new THREE.Quaternion(),q0:new THREE.Quaternion(),d:new THREE.Quaternion(),neutral:new THREE.Quaternion(),
 studio:null, choice:{id:'idle',phase:0,gain:.29}
};
function text173(tr,en){return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}
function enabled173(){return typeof SET!=='undefined'&&SET.kafes173!==false;}
function decode173(raw,cls){
 if(!raw||raw.v!==1||raw.id!==cls||!Array.isArray(raw.kemik)||raw.kemik.length>64||!raw.klip||Object.keys(raw.klip).length!==30)throw Error('Kafes klip bankası geçersiz');
 for(const k of Object.keys(raw.klip)){
  const c=raw.klip[k],by=Object.create(null);
  if(!Number.isFinite(c.sn)||c.sn<=0||c.sn>10||!Number.isInteger(c.n)||c.n<2||c.n>256||!Array.isArray(c.t)||c.t.length>64)throw Error('Kafes klibi geçersiz');
  c.t=c.t.map(([i,w,b])=>{
   if(!raw.kemik[i]||(w!==4&&w!==3)||typeof b!=='string')throw Error('Kafes izi geçersiz');
   const s=atob(b),a=new Int16Array(s.length/2);
   if(s.length!==2*w*c.n)throw Error('Kafes izi eksik');
   for(let j=0;j<a.length;j++)a[j]=s.charCodeAt(j*2)|(s.charCodeAt(j*2+1)<<8);
   const tr={name:raw.kemik[i],w,a};if(w===4)by[tr.name]=tr;return tr;
  });c.by=by;
 }
 return raw;
}
function bank173(cls){
 const m=HAREKET173.memo;
 if(!HAREKET173.ids.includes(cls))return null;
 let e=m.get(cls);
 if(e){m.delete(cls);m.set(cls,e);return e;}
 if(m.size>=3)m.delete(m.keys().next().value);
 e={data:null,error:false,p:null};m.set(cls,e);
 e.p=fetch('assets/hareket/'+cls+'.json?v=km173').then(r=>{if(!r.ok)throw Error('Kafes '+r.status);return r.json();}).then(v=>(e.data=decode173(v,cls))).catch(()=>{e.error=true;return null;});
 return e;
}
function choose173(p,r){
 const speed=r.y171?r.y171.pace:r.st12?r.st12.lsp:0;
 if(p.dead||p.riding||p.jump||p.leap||p.whirl||p.roll>0||r.roll10)return null;
 if(p.act&&p.actT<p.actDur){
  const name=String(p.act),ix=p.combo||p.pc||0;
  const light=(p.actSk&&p.actSk.k===0)||/^combo\d|saplama|savurus/.test(name);
  const q=HAREKET173.choice;q.id=light?(ix===2?'light_b':ix>=3?'light_c':'light_a'):'heavy';q.phase=Math.min(1,Math.max(0,p.actT/Math.max(.05,p.actDur)));q.gain=.13;return q;
 }
 const q=HAREKET173.choice;q.id=speed>.61?'run':speed>.14?'walk':'idle';q.phase=speed>.14?(((r.ph||0)/(2*Math.PI))%1+1)%1:(performance.now()/2700)%1;q.gain=.29;return q;
}
function quat173(q,a,i){return q.set(a[i]/32767,a[i+1]/32767,a[i+2]/32767,a[i+3]/32767).normalize();}
function delta173(c,name,phase,h){
 const t=c.by[name];if(!t)return null;
 const f=phase*(c.n-1),i=Math.min(c.n-2,Math.floor(f));
 quat173(h.q,t.a,i*4);quat173(h.q2,t.a,(i+1)*4);
 h.q.slerp(h.q2,f-i);
 quat173(h.q0,t.a,0).invert();
 return h.d.copy(h.q0).multiply(h.q);
}
function apply173(r,K){
 if(!enabled173()||typeof MODE==='undefined'||MODE!=='play'||LOW||!P||P.rig!==r)return;
 const kind=choose173(P,r);if(!kind)return;
 if(K.bankCls173!==P.cls){K.bankCls173=P.cls;K.bank173=bank173(P.cls);}const e=K.bank173;if(!e||!e.data)return;
 const c=e.data.klip[kind.id];if(!c)return;
 const h=HAREKET173;
 if(!K.upper173)K.upper173=K.bones.filter(b=>h.upper.includes(b.n));
 for(const b of K.upper173){
  const delta=delta173(c,b.n,kind.phase,h);if(!delta)continue;
  const lim=.095,angle=2*Math.acos(Math.min(1,Math.abs(delta.w)));
  const strength=Math.min(kind.gain,angle>lim?lim/angle:1);
  b.b.quaternion.multiply(h.neutral.identity().slerp(delta,strength));
 }
 if(HAREKET173.debug){HAREKET173.debug.last=kind.id;HAREKET173.debug.frames++;}
}
function clips173(bank){
 return Object.entries(bank.klip).map(([key,c])=>{
  const ts=new Float32Array(c.n);for(let i=0;i<c.n;i++)ts[i]=i*c.sn/(c.n-1);
  const tracks=c.t.map(t=>{
   const v=Float32Array.from(t.a,q=>q/(t.w===4?32767:12000));
   if(t.w===4)for(let i=0;i<v.length;i+=4){const n=Math.hypot(v[i],v[i+1],v[i+2],v[i+3]);if(n>0)for(let j=0;j<4;j++)v[i+j]/=n;}
   return t.w===4?new THREE.QuaternionKeyframeTrack(t.name+'.quaternion',ts,v):new THREE.VectorKeyframeTrack(t.name+'.position',ts,v);
  });
  return new THREE.AnimationClip(key,c.sn,tracks);
 });
}
function endStudio173(){
 const a=HAREKET173.studio;if(!a)return;HAREKET173.studio=null;a.seq++;if(a.mix){a.mix.stopAllAction();if(a.model)a.mix.uncacheRoot(a.model);}
 a.render.dispose();if(a.render.forceContextLoss)a.render.forceContextLoss();
}
function openStudio173(){
 endStudio173();
 const hl=text173;
 if(typeof MODE!=='undefined'&&MODE==='play'&&typeof inDungeon==='function'&&inDungeon()){msg(hl('Hareket Atölyesi kasabada kullanılabilir.','The Motion Workshop is available in town.'));return;}
 modal('<div class="rcCard" style="max-width:660px;width:94vw;margin:auto" data-kafes173><h2>'+hl('Kafes Yemini · Hareket Atölyesi','Cage Oath · Motion Workshop')+'</h2><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="kafClass173" aria-label="'+hl('Sınıf','Class')+'"></select><select id="kafClip173" aria-label="'+hl('Klip','Clip')+'"></select><button id="kafPlay173">'+hl('Duraklat','Pause')+'</button><button id="kafClose173">'+hl('Kapat','Close')+'</button></div><div id="kafCanvas173" style="height:min(46dvh,360px);min-height:200px;margin-top:10px;background:#191d19"></div><input type="range" id="kafSeek173" min="0" max="1" step=".001" value="0" aria-label="'+hl('Klip zamanı','Clip time')+'" style="width:100%;margin-top:8px"><p id="kafNote173" role="status"></p></div>',()=>{});
 const card=document.querySelector('[data-kafes173]'),stage=$('#kafCanvas173'),cls=$('#kafClass173'),clip=$('#kafClip173'),note=$('#kafNote173'),seek=$('#kafSeek173'),play=$('#kafPlay173');
 if(!card||!stage)return;
 $('#kafClose173').onclick=()=>{endStudio173();modalClose();};
 const h=HAREKET173;
 for(let i=0;i<h.ids.length;i++){const o=document.createElement('option');o.value=h.ids[i];o.textContent=h.names[i];cls.appendChild(o);}
 if(typeof P!=='undefined'&&P&&h.ids.includes(P.cls))cls.value=P.cls;
 let gpu;
 try{gpu=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch(e){note.textContent=hl('Grafik bağlamı açılamadı. Oyun etkilenmedi.','Graphics could not start. Gameplay is unchanged.');return;}
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.04,20);
 camera.position.set(1.42,1.38,3.84);camera.lookAt(0,.94,0);
 scene.add(new THREE.HemisphereLight(0xe6dec9,0x62736b,1.28));
 const key=new THREE.DirectionalLight(0xffe0b1,1.8);key.position.set(-3,4,4);scene.add(key);
 const rim=new THREE.DirectionalLight(0xa4cbbd,1.6);rim.position.set(2,3,-3);scene.add(rim);
 gpu.setPixelRatio(Math.min(1.25,devicePixelRatio||1));gpu.outputEncoding=THREE.sRGBEncoding;gpu.toneMapping=THREE.ACESFilmicToneMapping;
 stage.appendChild(gpu.domElement);gpu.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none';
 const S={seq:0,render:gpu,mix:null,action:null,model:null,clips:Object.create(null),bank:null,last:0,paused:false,angle:.35,drag:null,w:0,h:0};
 h.studio=S;
 function setClip(){
  if(!S.mix||!S.clips[clip.value])return;
  S.mix.stopAllAction();const c=S.bank.klip[clip.value],a=S.mix.clipAction(S.clips[clip.value]);
  a.reset();a.setLoop(c.loop?THREE.LoopRepeat:THREE.LoopOnce,c.loop?Infinity:1);a.clampWhenFinished=true;a.play();S.action=a;seek.value=0;
  note.textContent=c.ad+' · '+c.sn.toFixed(2)+' s · '+hl('görsel prova','visual rehearsal');
 }
 async function load(){
  const seq=++S.seq,v=cls.value,e=bank173(v);
  note.textContent=hl('Yükleniyor…','Loading…');
  const src=KG170.C[v];
  const model=(src&&src.g)?Promise.resolve(src.g):new Promise(ok=>{const l=glbLoader();if(!l)return ok(null);l.load(KG170.URL[v],ok,null,()=>ok(null));});
  const [bank,g]=await Promise.all([e?e.p:null,model]);
  if(h.studio!==S||seq!==S.seq)return;
  if(!bank||!g){note.textContent=hl('Klip veya gövde yüklenemedi. Oyun etkilenmedi.','The clips or model did not load. Gameplay is unchanged.');return;}
  if(S.mix){S.mix.stopAllAction();S.mix.uncacheRoot(S.model);scene.remove(S.model);}
  S.model=clone170(g.scene);S.model.traverse(o=>{if(o.isMesh&&(/^(kg_start_|Sphere)/.test(o.name)||o.name==='kg_shoes'))o.visible=false;});
  scene.add(S.model);S.mix=new THREE.AnimationMixer(S.model);S.bank=bank;S.clips=Object.create(null);clip.replaceChildren();
  for(const c of clips173(bank)){const o=document.createElement('option');o.value=c.name;o.textContent=bank.klip[c.name].ad;S.clips[c.name]=c;clip.appendChild(o);}
  setClip();
 }
 cls.onchange=load;clip.onchange=setClip;play.onclick=()=>{S.paused=!S.paused;if(!S.paused&&S.action&&S.action.paused)setClip();play.textContent=S.paused?hl('Oynat','Play'):hl('Duraklat','Pause');};
 seek.oninput=()=>{if(S.action&&S.mix){S.paused=true;S.action.paused=false;S.action.time=+seek.value*S.action.getClip().duration;S.mix.update(0);play.textContent=hl('Oynat','Play');}};
 const cn=gpu.domElement;
 cn.onpointerdown=e=>{S.drag=e.clientX;cn.setPointerCapture(e.pointerId);};
 cn.onpointermove=e=>{if(S.drag!==null){S.angle-=(e.clientX-S.drag)*.009;S.drag=e.clientX;}};
 cn.onpointerup=cn.onpointercancel=cn.onlostpointercapture=()=>{S.drag=null;};
 gpu.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(h.studio!==S)return;note.textContent=hl('Grafik bağlantısı kesildi.','Graphics connection was lost.');endStudio173();});
 function frame(t){
  if(h.studio!==S)return;
  if(!card.isConnected||card.closest('.hide')){endStudio173();return;}
  const dt=S.last?Math.min(.06,(t-S.last)/1000):0;S.last=t;
  const w=stage.clientWidth,j=stage.clientHeight;
  if(w>0&&j>0){
   if(w!==S.w||j!==S.h){S.w=w;S.h=j;gpu.setSize(w,j,false);camera.aspect=w/j;camera.updateProjectionMatrix();}
   const f=4.1*Math.max(1,.70/camera.aspect);camera.position.set(Math.sin(S.angle)*f,1.34,Math.cos(S.angle)*f);camera.lookAt(0,.94,0);
   if(S.mix&&S.action&&!S.paused){S.mix.update(dt);seek.value=S.action.time/S.action.getClip().duration;}
   gpu.render(scene,camera);
  }
  requestAnimationFrame(frame);
 }
 load();requestAnimationFrame(frame);
}
{const _p=renderPanel;renderPanel=function(){const out=_p.apply(this,arguments);
 if(PANEL!=='set')return out;
 const p=$('#pBody');if(!p||p.querySelector('[data-kafes173-entry]'))return out;
 const box=document.createElement('div');box.dataset.kafes173Entry='';
 const open=document.createElement('button');open.textContent=text173('Hareket Atölyesi','Motion Workshop');open.onclick=openStudio173;
 const sw=document.createElement('button'),label=()=>text173('Kafes Yemini hareketi: ','Cage Oath motion: ')+(enabled173()?text173('Açık','On'):text173('Kapalı','Off'));
 sw.textContent=label();sw.onclick=()=>{SET.kafes173=!enabled173();saveSet();sw.textContent=label();};
 box.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px';box.append(open,sw);p.prepend(box);
 return out;};}

/* Karakter seçimi: aynı oyun sahnesi ve renderer; yalnız seçili sınıf yüklenir. */
const CREATOR173={rig:null,entry:null,bank:null,clip:'idle',started:0,rev:0,reduced:matchMedia('(prefers-reduced-motion: reduce)')};
function applyCreator173(r,K){
 const v=CREATOR173;
 if(MODE!=='create'||v.rig!==r||!v.bank)return false;
 const c=v.bank.klip[v.clip];if(!c)return false;
 const h=HAREKET173,dt=v.started?(performance.now()-v.started)/1000:0;
 const phase=c.loop?(dt/c.sn)%1:Math.min(1,dt/c.sn);
 const f=phase*(c.n-1),i=Math.min(c.n-2,Math.floor(f));
 for(const b of K.bones){
  const t=c.by[b.n];
  b.b.quaternion.copy(t?h.q.slerpQuaternions(quat173(h.q0,t.a,i*4),quat173(h.q2,t.a,(i+1)*4),f-i):b.rest);
 }
 const t=c.t.find(x=>x.w===3&&x.name==='Root');
 K.s.position.set(0,K.y0+(t?(t.a[i*3+1]+(t.a[(i+1)*3+1]-t.a[i*3+1])*(f-i)-t.a[1])/12000*K.s.scale.y:0),0);
 return true;
}
{const _create=renderCreate;renderCreate=function(){
 const out=_create.apply(this,arguments),v=CREATOR173,p=$('#clsInfo'),r=P&&P.rig;
 if(MODE!=='create'||!r||!p)return out;
 const h=text173,revision=++v.rev;
 v.rig=r;v.bank=null;v.clip='idle';v.started=0;
 const box=document.createElement('section');box.id='kafCreator173';
 box.innerHTML='<strong>'+h('KAFES YEMİNİ','CAGE OATH')+'</strong><div><select disabled aria-label="'+h('Sınıf hareketleri','Class moves')+'"></select><button disabled type="button">'+h('İmzayı izle','Play signature')+'</button></div><small role="status">'+h('Sınıf provası yükleniyor…','Loading class rehearsal…')+'</small>';
 p.appendChild(box);
 const sel=box.querySelector('select'),btn=box.querySelector('button'),note=box.querySelector('small'),ent=bank173(SELCLS);
 v.entry=ent;
 if(!ent)return out;
 // Tek sınıfın klipleri; sınıf hızla değiştirilirse geç yanıt yeni sahneyi ezmez.
 ent.p.then(bank=>{
  if(v.rev!==revision||MODE!=='create'||P.rig!==r||!box.isConnected)return;
  if(!bank){note.textContent=h('Önizleme yüklenemedi.','Preview did not load.');return;}
  v.bank=bank;v.started=v.reduced.matches?0:performance.now();
  const caption=()=>{note.textContent=h('Zırh vitrini','Armor showcase')+' · '+bank.klip[v.clip].ad+' · 30 '+h('hareket','moves');};
  for(const [id,c] of Object.entries(bank.klip))sel.add(new Option(c.ad,id));
  sel.value='idle';sel.disabled=false;btn.disabled=false;caption();
  function choose(id){if(MODE!=='create'||P.rig!==r||v.rev!==revision)return;v.clip=id;sel.value=id;v.started=performance.now();caption();}
  sel.onchange=()=>choose(sel.value);btn.onclick=()=>choose('sig_a');
 });
 return out;
};}
