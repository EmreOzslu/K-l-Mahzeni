'use strict';
(()=>{
const $=id=>document.getElementById(id), all=q=>[...document.querySelectorAll(q)],T=window.THREE,FPS=30,KEY='ashbelow-motion-studio-v1';
const names={Root:'Kök',pelvis:'Kalça',spine_01:'Bel',spine_02:'Orta sırt',spine_03:'Göğüs',neck_01:'Boyun',head:'Baş',clavicle:'Köprücük',upperarm:'Üst kol',lowerarm:'Dirsek',hand:'El',thigh:'Uyluk',calf:'Diz',foot:'Ayak',ball:'Ayak ucu',thumb:'Başparmak',index:'İşaret parmağı',middle:'Orta parmak',ring:'Yüzük parmağı',pinky:'Serçe parmak'};
const actors=['a','b'],heroes=['sovalye','cadi'],modes=['stagger','heavy','guard','fall','none'],curves=['smooth','linear','step'], asNum=(v,a,b)=>Math.max(a,Math.min(b,Number(v)||0)), ratio=(v)=>asNum(v,0,1),copy=v=>JSON.parse(JSON.stringify(v)), msg=s=>$('status').textContent=s;
const boneLabel=n=>names[n]||n.replace(/^(.+?)_(?:(\d\d)_)?([lr])$/,(_,p,i,s)=>(s==='l'?'Sol ':'Sağ ')+(names[p]||p)+(i?' '+Number(i):''));
const sig=(name)=>new Option(name[1],name[0]), options=(id,items,value)=>{$(id).replaceChildren(...items.map(sig));if([...$(id).options].some(o=>o.value===String(value)))$(id).value=String(value);};
const originBones=['hand_r','hand_l','spine_03','foot_r','foot_l'], targetBones=['spine_03','head','pelvis','calf_l','calf_r'];
const event=(f=20)=>({f,mode:'stagger',radius:1.28,freeze:65,push:.34,origin:'hand_r',target:'spine_03'});
const k=(f,...v)=>({f,v,curve:'smooth'});
const init=blank=>({v:1,name:blank?'Yeni hareket':'Kül: ağır darbe provası',hero:'sovalye',length:blank?60:72,a:{base:blank?'rest':'heavy',keys:blank?{}:{spine_03:[k(0,0,0,0,0,0,0),k(14,-6,-13,4,0,0,0),k(25,9,10,-3,0,0,0),k(44,0,0,0,0,0,0)]}},b:{base:blank?'rest':'idle',keys:{}},distance:1.18,hits:blank?[]:[event()]});
function validate(x){
 if(!x||x.v!==1||!heroes.includes(x.hero)||typeof x.name!=='string'||!Number.isInteger(x.length)||x.length<12||x.length>360||!Number.isFinite(x.distance)||x.distance<.65||x.distance>4||!Array.isArray(x.hits)||x.hits.length>24)throw Error('Geçersiz proje dosyası.');
 const d={v:1,name:x.name.slice(0,80)||'Adsız hareket',hero:x.hero,length:x.length,a:null,b:null,distance:x.distance,hits:[]};
 for(const a of actors){
  const s=x[a];if(!s||typeof s.base!=='string'||!(/^[\w-]{1,36}$/.test(s.base))||!s.keys||Array.isArray(s.keys)||typeof s.keys!=='object'||Object.keys(s.keys).length>100)throw Error('Eklem listesi okunamadı.');
  const keys=Object.create(null);
  for(const [n,ks] of Object.entries(s.keys)){
   if(!/^[A-Za-z][\w]{0,42}$/.test(n)||!Array.isArray(ks)||ks.length>d.length+1)throw Error('Eklem izi geçersiz.');
   const used=new Set();keys[n]=ks.map(z=>{
    if(!z||!Number.isInteger(z.f)||z.f<0||z.f>d.length||used.has(z.f)||!curves.includes(z.curve)||!Array.isArray(z.v)||z.v.length!==6||z.v.some((v,i)=>!Number.isFinite(v)||Math.abs(v)>(i<3?180:.6)))throw Error('Anahtar kare okunamadı.');
    used.add(z.f);return {f:z.f,curve:z.curve,v:[...z.v]};
   }).sort((a,b)=>a.f-b.f);
  }
  d[a]={base:s.base,keys};
 }
 const used=new Set();d.hits=x.hits.map(h=>{
  if(!h||!Number.isInteger(h.f)||h.f<0||h.f>d.length||used.has(h.f)||!modes.includes(h.mode)||[['radius',.12,4],['freeze',0,200],['push',0,1.6]].some(([n,a,b])=>!Number.isFinite(h[n])||h[n]<a||h[n]>b))throw Error('Darbe işaretçisi geçersiz.');
  used.add(h.f);return {f:h.f,mode:h.mode,radius:h.radius,freeze:h.freeze,push:h.push,origin:originBones.includes(h.origin)?h.origin:originBones[0],target:targetBones.includes(h.target)?h.target:targetBones[0]};
 }).sort((a,b)=>a.f-b.f);
 return d;
}
let project=init(false), actor='a',active='spine_03',draft=null,stamp=null, frame=0,editHit=0, past=[],future=[],raf=0,playing=false,last=0,freezeUntil=0,ready=false, app, token=0, checks=[], dirty=true;
try{const s=localStorage.getItem(KEY);if(s)project=validate(JSON.parse(s));}catch{msg('Önceki kayıt okunamadı; örnek güvenle açıldı.');}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(project));$('saveState').textContent='Bu cihazda kaydedildi';}catch{$('saveState').textContent='Otomatik kayıt yok · JSON indir';}}
function modify(fn){pause();const pre=copy(project), next=copy(project);fn(next);try{project=validate(next);}catch(e){msg(e.message);return false;}if(JSON.stringify(pre)!==JSON.stringify(project)){past.push(pre);if(past.length>80)past.shift();future=[];persist();}frame=Math.min(frame,project.length);draft=null;updated(pre.hero!==project.hero);return true;}
function replace(next,back){pause();const pre=project, stack=back?past:future,other=back?future:past;if(!stack.length)return;other.push(copy(pre));project=stack.pop();frame=Math.min(frame,project.length);draft=null;persist();updated(pre.hero!==project.hero);}
function updated(reload){if(reload)loadRigs();refresh();recheck();drawSoon();}
const restValue=()=>[0,0,0,0,0,0];
function valueAt(ks,f){
 if(!ks?.length)return restValue();
 const first=ks[0];if(f<=first.f){if(first.f===0||f===first.f)return [...first.v];const u=f/first.f;return first.v.map(v=>v*u);}
 for(let i=1;i<ks.length;i++){const b=ks[i],a=ks[i-1];if(f===b.f)return [...b.v];if(f<b.f){let u=(f-a.f)/(b.f-a.f);if(a.curve==='step')u=0;if(a.curve==='smooth')u=u*u*(3-2*u);return a.v.map((v,j)=>v+(b.v[j]-v)*u);}}
 return [...ks.at(-1).v];
}
const axis=['X dönüş','Y dönüş','Z dönüş','X konum','Y konum','Z konum'];
$('axis').replaceChildren(...axis.map((label,i)=>{
 const row=document.createElement('div'),l=document.createElement('label'),range=document.createElement('input'),n=document.createElement('input');row.className='axis';l.textContent=label;l.htmlFor='ax'+i;
 range.type='range';n.type='number';range.id='ax'+i;n.id='num'+i;n.setAttribute('aria-label',label+' değeri');
 for(const el of [range,n]){el.min=i<3?-180:-.6;el.max=i<3?180:.6;el.step=i<3?1:.005;el.addEventListener('input',()=>{pause();if(!draft)draft=valueAt(project[actor].keys[active],frame);draft[i]=asNum(el.value,+el.min,+el.max);(el===n?range:n).value=draft[i];drawSoon();});}
 row.append(l,range,n);return row;
}));
function showPose(){const av=draft||valueAt(project[actor].keys[active],frame);av.forEach((x,i)=>{$('ax'+i).value=x;$('num'+i).value=Number(x.toFixed(3));});const key=project[actor].keys[active]?.find(k=>k.f===Math.round(frame));$('curve').value=key?.curve||'smooth';}
function refresh(){
 $('undo').disabled=!past.length;$('redo').disabled=!future.length;$('seek').max=project.length;$('hero').value=project.hero;$('name').value=project.name;$('length').value=project.length;$('hitFrame').max=project.length;$('distance').value=project.distance;
 $('actor').value=actor; if(ready){
 const r=app.rigs[actor];options('base',[['rest','Boş / bağlama pozu'],...Object.entries(r.bank.klip).map(([id,x])=>[id,x.ad])],project[actor].base);
 options('bone',[...r.bones.keys()].map(n=>[n,boneLabel(n)]),active);active=$('bone').value;
 }
 hitFields();showPose();setTime(true);
 for(const id of ['play','add','del','copy','paste','base','bone','bake','png'])$(id).disabled=!ready;
}
function hitFields(){
 editHit=asNum(editHit,0,project.hits.length-1);
 options('events',project.hits.length?project.hits.map((h,i)=>[i,'Kare '+h.f+' · '+$('reaction').querySelector('[value='+h.mode+']').textContent]):[['','Henüz darbe yok']],editHit);
 const h=project.hits[editHit];$('hitForm').hidden=!h;$('delHit').disabled=!h;
 if(h){$('hitFrame').value=h.f;$('reaction').value=h.mode;$('reach').value=h.radius;$('freeze').value=h.freeze;$('push').value=h.push;$('originBone').value=h.origin;$('targetBone').value=h.target;}
}
function setTime(rebuild=false){
 const t=Math.round(frame);$('seek').value=t;$('time').textContent=t+' / '+project.length+' · '+(frame/FPS).toFixed(2).replace('.',',')+' sn';
 if(!rebuild){for(const b of $('markers').children)b.setAttribute('aria-current',String(+b.dataset.frame===t));return;}
 const marks=[], groups=new Map();
 for(const key of project[actor].keys[active]||[])groups.set(key.f,'key');
 for(const h of project.hits)groups.set(h.f,groups.has(h.f)?'both':'event');
 for(const [f,type] of groups){const b=document.createElement('button');b.type='button';b.dataset.frame=f;b.style.left=100*f/project.length+'%';b.className=type==='key'?'':'event';b.textContent=type==='key'?'◆':type==='both'?'◆!':'!';b.title='Kare '+f+' · '+(type==='key'?'Poz anahtarı':type==='both'?'Poz ve darbe':'Darbe');b.setAttribute('aria-label',b.title);b.setAttribute('aria-current',String(f===t));b.onclick=()=>jump(f);marks.push(b);}
 $('markers').replaceChildren(...marks);
}
function jump(f){pause();draft=null;frame=asNum(Math.round(f),0,project.length);setTime();showPose();drawSoon();}
function pause(){playing=false;$('play').textContent='Oynat';freezeUntil=0;}
$('play').onclick=()=>{if(!ready)return;if(playing){jump(frame);return;}if(frame>=project.length)jump(0);playing=true;draft=null;last=performance.now();$('play').textContent='Duraklat';drawSoon();};
$('seek').oninput=e=>jump(+e.target.value);$('before').onclick=()=>jump(frame-1);$('after').onclick=()=>jump(frame+1);
$('actor').onchange=e=>{pause();actor=e.target.value;draft=null;refresh();drawSoon();};$('bone').onchange=e=>{pause();active=e.target.value;draft=null;refresh();drawSoon();};
$('base').onchange=e=>{const v=e.target.value;modify(p=>p[actor].base=v);};
$('curve').onchange=e=>{const kk=project[actor].keys[active]?.find(k=>k.f===Math.round(frame));const c=e.target.value;if(kk)modify(p=>p[actor].keys[active].find(k=>k.f===kk.f).curve=c);};
$('add').onclick=()=>{const f=Math.round(frame),curve=$('curve').value,v=[...(draft||valueAt(project[actor].keys[active],f))];if(modify(p=>{p[actor].keys[active]=[...(p[actor].keys[active]||[]).filter(z=>z.f!==f),{f,v,curve}];}))msg(f+'. kareye '+boneLabel(active)+' anahtarı yazıldı.');};
$('del').onclick=()=>{const f=Math.round(frame);if(!project[actor].keys[active]?.some(k=>k.f===f))return msg('Bu karede seçili eklemin anahtarı yok.');modify(p=>{p[actor].keys[active]=p[actor].keys[active].filter(k=>k.f!==f);});msg('Anahtar silindi.');};
$('copy').onclick=()=>{stamp=[...(draft||valueAt(project[actor].keys[active],frame))];msg('Eklem pozu kopyalandı.');};$('paste').onclick=()=>{if(!stamp)return msg('Önce bir poz kopyala.');pause();draft=[...stamp];showPose();drawSoon();msg('Önizlemeye yapıştırıldı. Kalıcı yapmak için anahtarı yaz.');};
$('events').onchange=e=>{editHit=+e.target.value;hitFields();if(project.hits[editHit])jump(project.hits[editHit].f);};
$('addHit').onclick=()=>{const n=Math.round(frame);if(project.hits.some(h=>h.f===n))return msg('Bu karede zaten bir darbe var.');if(modify(p=>p.hits.push(event(n)))){editHit=project.hits.findIndex(h=>h.f===n);hitFields();msg('Darbe eklendi.');}};
$('delHit').onclick=()=>{modify(p=>p.hits.splice(editHit,1));msg('Darbe silindi.');};
$('applyHit').onclick=()=>{const f=Math.round(asNum($('hitFrame').value,0,project.length)),h={f,mode:$('reaction').value,radius:asNum($('reach').value,.12,4),freeze:asNum($('freeze').value,0,200),push:asNum($('push').value,0,1.6),origin:$('originBone').value,target:$('targetBone').value};if(project.hits.some((h,i)=>h.f===f&&i!==editHit))return msg('O karede zaten bir darbe var.');if(modify(p=>p.hits[editHit]=h)){editHit=project.hits.findIndex(h=>h.f===f);hitFields();jump(f);msg('Darbe ayarları kaydedildi.');}};
$('distance').onchange=()=>{const d=asNum($('distance').value,.65,4);modify(p=>p.distance=d);};
$('applyProject').onclick=()=>{const length=Math.round(asNum($('length').value,12,360));if(actors.some(a=>Object.values(project[a].keys).some(ks=>ks.some(k=>k.f>length)))||project.hits.some(h=>h.f>length))return msg('Yeni sürenin dışında anahtar var. Önce taşı veya sil.');const name=$('name').value,hero=$('hero').value;if(modify(p=>Object.assign(p,{length,name,hero})))msg('Proje ayarları kaydedildi.');};
$('undo').onclick=()=>replace(null,true);$('redo').onclick=()=>replace(null,false);
for(const [id,blank] of [['example',false],['new',true]])$(id).onclick=()=>{const next=init(blank);modify(p=>Object.assign(p,next));jump(0);msg(blank?'Boş proje hazır.':'Örnek prova hazır.');};
for(const b of all('[data-tab]'))b.onclick=()=>{for(const a of all('[data-tab]'))a.setAttribute('aria-pressed',String(a===b));for(const p of all('[data-panel]'))p.hidden=p.dataset.panel!==b.dataset.tab;};
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),12000);}
const json=(v,name)=>download(new Blob([JSON.stringify(v,null,2)],{type:'application/json'}),name);
$('save').onclick=()=>json(project,'ashbelow-hareket.json');$('open').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>3e6)throw Error('Proje dosyası 3 MB sınırını aşıyor.');const p=validate(JSON.parse(await f.text()));modify(o=>Object.assign(o,p));jump(0);msg('Proje açıldı.');}catch(err){msg(err.message||'Proje okunamadı.');}e.target.value='';};
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,button,select'))return;if(e.code==='Space'){e.preventDefault();$('play').click();}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(frame+(e.key==='ArrowRight'?1:-1));}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();(e.shiftKey?$('redo'):$('undo')).click();}});
const rad=Math.PI/180;
function setup(){
 if(!T?.GLTFLoader)throw Error('3B okuyucu yüklenmedi.');
 const target=$('stage'),g=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
 g.setPixelRatio(Math.min(1.75,devicePixelRatio||1));g.outputEncoding=T.sRGBEncoding;g.toneMapping=T.ACESFilmicToneMapping;g.toneMappingExposure=1.2;
 g.domElement.setAttribute('aria-label','Saldıran ve prova rakibi');target.prepend(g.domElement);
 const sc=new T.Scene();sc.background=new T.Color(0x1b211d);
 const camera=new T.PerspectiveCamera(37,1,.03,45), aim=new T.Vector3(0,.85,0);
 sc.add(new T.HemisphereLight(0xffe9c9,0x77948a,1.5));
 for(const [col,i,x,y,z] of [[0xffdcad,2.35,-4,6,5],[0x9cc8c0,1.55,4,3,-4]]){const l=new T.DirectionalLight(col,i);l.position.set(x,y,z);sc.add(l);}
 const pad=new T.Mesh(new T.PlaneGeometry(18,18),new T.MeshBasicMaterial({color:0x262d24,toneMapped:false}));pad.rotation.x=-Math.PI/2;pad.position.y=-.012;sc.add(pad);
 const grid=new T.GridHelper(12,36,0x565747,0x444a3d);sc.add(grid);
 const geom=new T.SphereGeometry(1,20,15);
 const reach=new T.Mesh(geom,new T.MeshBasicMaterial({color:0xc9ab69,wireframe:true,transparent:true,opacity:.21,depthWrite:false}));
 const chest=new T.Mesh(geom,new T.MeshBasicMaterial({color:0x93c4af,wireframe:true,transparent:true,opacity:.4,depthWrite:false}));
 const spark=new T.Mesh(geom,new T.MeshBasicMaterial({color:0xffd482,transparent:true,opacity:.7,depthWrite:false}));sc.add(reach,chest,spark);
 const dots={};for(const a of actors){dots[a]=new T.Group();sc.add(dots[a]);}
 const line={};for(const a of actors){const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(new Float32Array(600),3));line[a]=new T.LineSegments(gg,new T.LineBasicMaterial({color:a==='a'?0xd4b77a:0x89b2a0,transparent:true,opacity:.43,depthTest:false}));line[a].frustumCulled=false;sc.add(line[a]);}
 let yaw=.33,pitch=.16,zoom=1,drag=null;
 const rotate=()=>{const d=(camera.aspect<1.3?5.25:4.55)*zoom;camera.position.set(aim.x+d*Math.sin(yaw)*Math.cos(pitch),aim.y+d*Math.sin(pitch),aim.z+d*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(aim);drawSoon();};
 function resize(){const w=target.clientWidth,h=target.clientHeight;if(!w||!h)return;g.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();rotate();}
 new ResizeObserver(resize).observe(target);
 const canvas=g.domElement;
 canvas.onpointerdown=e=>{if(drag)return;canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,m:0};};
 canvas.onpointermove=e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.m+=Math.hypot(dx,dy);if(drag.m>4){yaw-=dx*.009;pitch=asNum(pitch+dy*.007,-.12,1.28);rotate();}};
 canvas.onpointerup=e=>{if(drag?.id!==e.pointerId)return;if(drag.m<7&&ready&&$('skeleton').checked)pick(e);drag=null;};
 canvas.onpointercancel=()=>drag=null;
 function pick(e){
  const rect=canvas.getBoundingClientRect(),v=new T.Vector3();let best=null,dBest=23;
  for(const a of actors)for(const b of app.rigs[a].boneList){if(!showJoint(b.name))continue;b.getWorldPosition(v).project(camera);
   const d=Math.hypot((v.x+1)*rect.width/2+rect.left-e.clientX,(1-v.y)*rect.height/2+rect.top-e.clientY);
   if(d<dBest&&Math.abs(v.z)<1){dBest=d;best=[a,b.name];}}
  if(best){pause();[actor,active]=best;draft=null;refresh();drawSoon();}
 }
 for(const b of all('[data-view]'))b.onclick=()=>{yaw={front:0,side:Math.PI/2,quarter:.56}[b.dataset.view];pitch=b.dataset.view==='quarter'?.31:.13;rotate();};
 $('zoomIn').onclick=()=>{zoom=asNum(zoom-.16,.46,1.85);rotate();};$('zoomOut').onclick=()=>{zoom=asNum(zoom+.16,.46,1.85);rotate();};
 for(const id of ['skeleton','zones','ab'])$(id).onchange=()=>drawSoon();
 rotate();
 return {g,sc,camera,reach,chest,spark,dots,line,geom,loader:new T.GLTFLoader(),rigs:{}};
}
const bankCache=new Map();
async function bank(id){
 if(!bankCache.has(id))bankCache.set(id,fetch('../assets/hareket/'+id+'.json').then(r=>{if(!r.ok)throw Error('Hareket bankası bulunamadı.');return r.json();}).catch(e=>{bankCache.delete(id);throw e;}));
 return bankCache.get(id);
}
const showJoint=n=>!/^(index|middle|pinky|ring|thumb|weapon|ik_|twist)/i.test(n)&&!n.includes('twist');
function dispose(r){if(!r)return;app.sc.remove(r.host);const used=new Set();r.host.traverse(n=>{if(!n.isMesh)return;used.add(n.geometry);for(const m of [].concat(n.material)){used.add(m);for(const v of Object.values(m))if(v?.isTexture)used.add(v);}});for(const n of used)n?.dispose?.();}
function rig(g,b,which){
 const model=g.scene,host=new T.Group(),align=new T.Group(),bones=new Map(),rest=new Map();
 host.add(align);align.add(model);model.traverse(n=>{
 if(n.isBone){bones.set(n.name,n);rest.set(n.name,[n.position.clone(),n.quaternion.clone()]);}
 if(n.isMesh){n.frustumCulled=false;if(/^(kg_start_|Sphere)/.test(n.name)||n.name==='kg_shoes')n.visible=false;}
 });
 model.updateMatrixWorld(true);const box=new T.Box3().setFromObject(model),mid=box.getCenter(new T.Vector3()),height=box.max.y-box.min.y;
 if(!(height>.01)||!bones.has('pelvis'))throw Error('Model iskeleti okunamadı.');
 const scale=1.83/height;align.scale.setScalar(scale);align.position.set(-mid.x*scale,-box.min.y*scale,-mid.z*scale);
 const markerMat=new T.MeshBasicMaterial({color:which==='a'?0xddc18b:0xa2c9af,depthTest:false});
 const dots=new Map();for(const n of bones.keys()){if(!showJoint(n))continue;const d=new T.Mesh(app.geom,markerMat);d.scale.setScalar(.022);d.renderOrder=4;dots.set(n,d);}
 return {host,model,bones,boneList:[...bones.values()],rest,bank:b,clips:new Map(),dots,markerMat};
}
async function loadRigs(){
 const n=++token, id=project.hero,other=id==='sovalye'?'cadi':'sovalye';ready=false;refresh();$('stageState').textContent='Modeller ve hareket bankaları yükleniyor…';
 try{
  const pair=await Promise.all([id,other].map(async (id,i)=>{const b=await bank(id);return rig(await app.loader.loadAsync('../assets/hero/'+id+'.glb'),b,actors[i]);}));
  if(n!==token){pair.forEach(dispose);return;}
  for(const a of actors){dispose(app.rigs[a]);app.rigs[a]?.markerMat.dispose();app.dots[a].clear();}
  actors.forEach((a,i)=>{const r=pair[i];app.rigs[a]=r;app.sc.add(r.host);app.dots[a].add(...r.dots.values());});
  ready=true;$('stageState').textContent='';refresh();recheck();drawSoon();
 }catch(e){if(n===token){$('stageState').textContent=e.message||'3B model açılamadı.';msg('Sayfayı yenileyerek modeli tekrar yükleyebilirsin.');refresh();}}
}
function bindings(r,n){
 if(n==='rest'||!r.bank.klip[n])return [];
 if(!r.clips.has(n)){
  const c=r.bank.klip[n], tt=Float32Array.from({length:c.n},(_,i)=>c.sn*i/(c.n-1)), ss=[];
  for(const [j,w,b64] of c.t){
   const bone=r.bones.get(r.bank.kemik[j]);if(!bone)continue;const raw=atob(b64);if(raw.length!==c.n*w*2)continue;
   const scale=w===4?32767:12000,v=Float32Array.from({length:raw.length/2},(_,k)=>(((raw.charCodeAt(k*2)|raw.charCodeAt(k*2+1)<<8)<<16)>>16)/scale);
   if(w===4)for(let i=0;i<v.length;i+=4){const norm=Math.hypot(...v.subarray(i,i+4))||1;for(let j=0;j<4;j++)v[i+j]/=norm;}
   const prop=w===4?'quaternion':'position',Track=w===4?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
   ss.push([bone[prop],new Track(bone.name+'.'+prop,tt,v).createInterpolant()]);
  }
  r.clips.set(n,ss);
 }
 return r.clips.get(n);
}
let rot,tmp1,tmp2;
function applyRig(r,a,t,original,reaction=null,allowDraft=false){
 for(const [n,b] of r.bones){const [p,q]=r.rest.get(n);b.position.copy(p);b.quaternion.copy(q);}
 const base=project[a].base, selected=reaction&&reaction.clip!==null?reaction.clip:base;
 let tm=t/FPS;
 if(reaction&&reaction.clip!==null)tm=reaction.elapsed/FPS;
 else if(/^(idle|alert|walk|run|sprint|back|strafe_[lr])$/.test(selected)){const length=r.bank.klip[selected]?.sn;if(length>0)tm%=length;}
 for(const [v,e] of bindings(r,selected))v.fromArray(e.evaluate(tm));
 if(!original){
  for(const n of Object.keys(project[a].keys)){const b=r.bones.get(n);if(b)offset(b,allowDraft&&actor===a&&active===n&&draft?draft:valueAt(project[a].keys[n],t));}
  if(allowDraft&&actor===a&&draft&&!project[a].keys[active]&&r.bones.has(active))offset(r.bones.get(active),draft);
 }
 r.host.position.set((a==='a'?-1:1)*project.distance*.5+(reaction?.dx||0),0,0);
 r.host.rotation.set(0,(a==='a'?1:-1)*Math.PI*.5,0);r.host.updateMatrixWorld(true);
}
function offset(b,v){b.quaternion.multiply(rot.q.setFromEuler(rot.e.set(v[0]*rad,v[1]*rad,v[2]*rad,'XYZ')));b.position.x+=v[3];b.position.y+=v[4];b.position.z+=v[5];}
function point(r,n,v){const b=r.bones.get(n)||r.bones.get('pelvis');return b.getWorldPosition(v);}
function stateReact(t,list=checks){
 const last=list.findLast(h=>h.hit&&h.f<=t&&h.mode!=='none');if(!last)return null;
 const e=t-last.f,clips={stagger:'hit_f',heavy:'hit_s',guard:'block',fall:'fall'};
 const clip=clips[last.mode], dur=(app.rigs.b.bank.klip[clip]?.sn||.4)*FPS;
 return {elapsed:Math.min(e,dur),clip:e<=dur||last.mode==='fall'?clip:null,dx:last.push*(1-Math.pow(1-ratio(e/12),2))};
}
function recheck(){
 if(!ready)return;checks=[];
 for(const h of project.hits){applyRig(app.rigs.a,'a',h.f,false);applyRig(app.rigs.b,'b',h.f,false,stateReact(h.f,checks));const d=point(app.rigs.a,h.origin,tmp1).distanceTo(point(app.rigs.b,h.target,tmp2));checks.push({...h,d,hit:d<=h.radius});}
}
function paint(t){
 const orig=$('ab').checked, zone=$('zones').checked, sk=$('skeleton').checked;
 applyRig(app.rigs.a,'a',t,orig,null,true);applyRig(app.rigs.b,'b',t,orig,orig?null:stateReact(t),true);
 for(const a of actors){const r=app.rigs[a],l=app.line[a], pos=l.geometry.attributes.position;app.dots[a].visible=l.visible=sk;let i=0;
 if(sk){for(const [n,d]of r.dots){const b=r.bones.get(n);b.getWorldPosition(d.position);d.scale.setScalar(n===active&&a===actor ? .045 : .019);if(b.parent?.isBone&&i+1<pos.count){pos.setXYZ(i++,d.position.x,d.position.y,d.position.z);b.parent.getWorldPosition(tmp1);pos.setXYZ(i++,tmp1.x,tmp1.y,tmp1.z);}}pos.needsUpdate=true;l.geometry.setDrawRange(0,i);}
 }
 const h=checks.findLast(x=>x.f<=Math.round(t)),v=checks[editHit], live=!!h&&t-h.f<13&&!orig;
 app.reach.visible=app.chest.visible=zone&&!orig;app.spark.visible=zone&&live&&h.hit;
 const source=live?h:v;point(app.rigs.a,source?.origin||originBones[0],app.reach.position);point(app.rigs.b,source?.target||targetBones[0],app.chest.position);
 app.reach.scale.setScalar((live?h:v)?.radius||.52);app.chest.scale.setScalar(.075);app.reach.material.color.set(live?(h.hit?0x81c9a3:0xdb806a):0xc9ab69);
 if(app.spark.visible){app.spark.position.copy(app.chest.position);app.spark.scale.setScalar(.075+.15*ratio((t-h.f)/12));app.spark.material.opacity=.68*(1-ratio((t-h.f)/13));}
 const selected=live?h:v, summary=selected?'Kare '+selected.f+' · '+(selected.hit?'TEMAS':'ISKA')+' · '+selected.d.toFixed(2).replace('.',',')+' m':'';
 if($('contact').textContent!==(orig?'Orijinal klip · anahtarlar ve tepkiler kapalı':summary))$('contact').textContent=orig?'Orijinal klip · anahtarlar ve tepkiler kapalı':summary;
}
function drawSoon(){dirty=true;if(!raf)raf=requestAnimationFrame(tick);}
function tick(now){raf=0;if(!app)return;
 if(ready&&playing){
  if(now>=freezeUntil){const next=frame+Math.min(100,now-last)*FPS/1000*(+$('speed').value);const hit=checks.find(h=>h.hit&&h.freeze>0&&frame<h.f&&h.f<=next);
   if(hit&&!$('ab').checked){frame=hit.f;freezeUntil=now+hit.freeze;}else if(next>=project.length){if($('loop').checked){frame=0;freezeUntil=0;}else{frame=project.length;pause();showPose();}}else frame=next;
  }last=now;setTime();dirty=true;
 }
 if(dirty){if(ready)paint(frame);app.g.render(app.sc,app.camera);dirty=false;}
 if(playing)raf=requestAnimationFrame(tick);
}
$('png').onclick=()=>{if(!ready)return;paint(frame);app.g.render(app.sc,app.camera);app.g.domElement.toBlob(b=>{if(b)download(b,'ashbelow-kare-'+Math.round(frame)+'.png');},'image/png');};
$('bake').onclick=()=>{
 if(!ready)return;pause();const clips={};
 for(const a of actors){
  const r=app.rigs[a], frames=project.length+1,times=Array.from({length:frames},(_,i)=>i/FPS);
  const tracks=r.boneList.flatMap(b=>[new T.QuaternionKeyframeTrack(b.name+'.quaternion',[0],[0,0,0,1]),new T.VectorKeyframeTrack(b.name+'.position',[0],[0,0,0])]);
  const stores=tracks.map(()=>[]);
  for(const f of times.keys()){
   applyRig(r,a,f,false,a==='b'?stateReact(f):null);
   tracks.forEach((tr,i)=>{const b=r.bones.get(tr.name.split('.')[0]);const vals=(i%2?b.position:b.quaternion).toArray();
   if(i%2===0&&f>0){const last=stores[i].slice(-4);if(last.reduce((s,v,j)=>s+v*vals[j],0)<0)for(let j=0;j<4;j++)vals[j]*=-1;}
   stores[i].push(...vals.map(x=>+x.toFixed(6)));});
  }
  tracks.forEach((tr,i)=>{tr.times=Float32Array.from(times);tr.values=Float32Array.from(stores[i]);});clips[a]=T.AnimationClip.toJSON(new T.AnimationClip(project.name+' '+a,project.length/FPS,tracks));
 }
 json({v:1,fps:FPS,hero:project.hero,name:project.name,clips,stage:{distance:project.distance,hits:project.hits}},'ashbelow-klip.json');drawSoon();msg('İki karakterin işlenmiş 3B eklem izi indirildi.');
};
try{rot={q:new T.Quaternion(),e:new T.Euler()};tmp1=new T.Vector3();tmp2=new T.Vector3();app=setup();loadRigs();}catch(e){refresh();$('stageState').textContent='3B sahne açılamadı. WebGL destekleyen bir tarayıcı kullan.';msg(e.message);}
})();
