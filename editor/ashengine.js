'use strict';
(()=>{
const $=id=>document.getElementById(id),T=THREE,A=AshEngine585;
const pages=[
 ['Geçiş stüdyosu','', '⇄','Animasyon'],['Hareket','animasyon','◫'],['Poz','poz','♙'],['Mocap','mocap','◌'],
 ['Akrobasi','akrobatik-kaynak361','↗','Prova'],['Myrwen','myrwen-prova','✧'],['NPC','npc-prova','♧'],['Şövalye','sovalye-ocak','♜'],
 ['Varlık','index','◇','Üretim'],['Referans','referans','▣'],['Üretim masası','hiz','≡']
];
let tool=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,dirty=true;
function menu(open){$('tools').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);}
$('menu').onclick=()=>menu(!$('tools').classList.contains('open'));
$('help').onclick=()=>$('guide').showModal();
pages.forEach(([label,path,icon,group],i)=>{
 if(group){const h=document.createElement('h2');h.textContent=group;$('tools').append(h);}
 const b=document.createElement('button'),s=document.createElement('span');
 s.textContent=icon;s.ariaHidden='true';b.append(s,label);$('tools').append(b);
 b.classList.toggle('active',i===0);
 b.onclick=()=>{
  menu(false);
  if(tool===i)return;
  if(tool&&!confirm('Atölyeden çıkılsın mı? Kaydetmediğin düzenlemeler kaybolabilir.'))return;
  tool=i;$('title').textContent=label;
  for(const item of $('tools').querySelectorAll('button'))item.classList.toggle('active',item===b);
  $('studio').hidden=!!tool;$('work').hidden=!tool;
  const url=path+'.html'+(path==='poz'?'?sinif='+config.hero+'&klip='+config.b:'');
  $('frame').title=label;$('frame').src=tool?url:'about:blank';$('direct').href=url;
  $('save').hidden=!!tool;
  clock=0;if(!tool)resize();
 };
});
const key='ashengine.transition.1',defaults={v:1,hero:'sovalye',a:'run',b:'heavy',cut:76,duration:95,curve:'smooth',mask:'upper'};
let config=defaults,rig=null,at=0,join=0,end=1,span=0,hard=false,loadId=0,raf=0,clock=0;
function validate(x){
 if(x?.v!==1||!['sovalye','cadi'].includes(x.hero)||!['upper','all'].includes(x.mask)||
  !['quick','linear','smooth'].includes(x.curve)||![x.a,x.b].every(n=>typeof n==='string'&&/^[a-z_]{2,24}$/.test(n))||
  !Number.isInteger(x.cut)||x.cut<10||x.cut>100||!Number.isInteger(x.duration)||x.duration<20||x.duration>600)throw Error('Geçersiz geçiş dosyası.');
 return Object.fromEntries(Object.keys(defaults).map(k=>[k,x[k]]));
}
try{config=validate(JSON.parse(localStorage.getItem(key)));}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(config));$('save').textContent='Yerel kayıt ✓';}
 catch{$('save').textContent='JSON ile kaydet';}
}
const stage=$('stage'),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.05,60);
let renderer;
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true});}
catch{$('load').textContent='3B prova için WebGL gerekli. Diğer atölyeler menüde.';return;}
renderer.outputEncoding=T.sRGBEncoding;renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
stage.append(renderer.domElement);
const loader=new T.GLTFLoader(),sun=new T.DirectionalLight(0xffe0bd,1.55),rim=new T.DirectionalLight(0x8fd8f7,1.9);
sun.position.set(3,5,3);rim.position.set(-3,3,-3);scene.add(sun,rim,new T.HemisphereLight(0xfff7e4,0x646376,1.18));
const grid=new T.GridHelper(12,48,0x787775,0x69737c);
grid.material.transparent=true;grid.material.opacity=.21;scene.add(grid);
for(const radius of [.74,.78,1.3]){
 const ring=new T.Mesh(new T.RingGeometry(radius,radius+.006,96),new T.MeshBasicMaterial({color:0xeab677,transparent:true,opacity:.53}));
 ring.rotation.x=-Math.PI/2;scene.add(ring);
}
const shadow=new T.Mesh(new T.CircleGeometry(.45,48),new T.MeshBasicMaterial({color:0x050507,transparent:true,opacity:.38}));
shadow.rotation.x=-Math.PI/2;shadow.scale.y=.67;shadow.position.y=.003;scene.add(shadow);
let yaw=.63,pitch=.16,zoom=1,drag=null;
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();redraw();
}
new ResizeObserver(resize).observe(stage);
function view(y,p=.16,z=1){yaw=y;pitch=Math.max(-.22,Math.min(1.28,p));zoom=Math.max(.45,Math.min(1.85,z));redraw();}
$('front').onclick=()=>view(0,0);$('side').onclick=()=>view(Math.PI/2,0);$('home').onclick=()=>view(.63);
$('in').onclick=()=>view(yaw,pitch,zoom*.88);$('out').onclick=()=>view(yaw,pitch,zoom*1.15);
const canvas=renderer.domElement;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch];};
canvas.onpointermove=e=>{if(drag)view(drag[2]-(e.clientX-drag[0])*.012,drag[3]+(e.clientY-drag[1])*.009,zoom);};
canvas.onlostpointercapture=()=>drag=null;
canvas.onwheel=e=>{e.preventDefault();view(yaw,pitch,zoom*Math.exp(.001*e.deltaY));};
function dispose(model){
 model.traverse(n=>{if(n.isMesh){n.geometry.dispose();n.skeleton?.dispose();
  for(const m of [].concat(n.material)){for(const t of Object.values(m))if(t?.isTexture)t.dispose();m.dispose();}
 }});
}
async function open(next){
 const id=++loadId;$('load').hidden=false;$('load').textContent='Hareketler yükleniyor…';
 try{
  const bank=rig?.bank.id===next.hero?rig.bank:await fetch('../assets/hareket/'+next.hero+'.json').then(r=>r.json());
  if(id!==loadId)return;
  for(const k of [next.a,next.b])if(!Object.hasOwn(bank.klip,k))throw Error('Klip bulunamadı.');
  if(rig?.bank!==bank){
   const {scene:model}=await loader.loadAsync('../assets/hero/'+next.hero+'.glb');
   if(id!==loadId){dispose(model);return;}
   const bones=new Map(),rest=[];
   model.traverse(n=>{
    if(n.isBone){bones.set(n.name,n);rest.push([n,n.position.clone(),n.quaternion.clone()]);}
    if(n.isMesh){n.frustumCulled=false;if(/^(kg_start_|Sphere)/.test(n.name)||n.name==='kg_shoes')n.visible=false;}
   });
   const box=new T.Box3().setFromObject(model),scale=1.83/(box.max.y-box.min.y);
   const center=box.getCenter(new T.Vector3()),host=new T.Group();host.add(model);host.scale.setScalar(scale);
   host.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale);
   const helper=new T.SkeletonHelper(model);helper.material.depthTest=false;helper.renderOrder=10;
   if(rig){scene.remove(rig.host,rig.helper);rig.helper.geometry.dispose();rig.helper.material.dispose();dispose(rig.host);}
   scene.add(host,helper);rig={host,helper,bones,rest,bank,cache:new Map()};
   for(const k of ['a','b'])$(k).replaceChildren(...Object.entries(bank.klip).map(([v,c])=>new Option(c.ad+' · '+c.sn.toFixed(2)+' sn',v)));
  }
  config=next;
  for(const k of Object.keys(defaults))if($(k))$(k).value=config[k];
  $('heroName').textContent=bank.ad;$('load').hidden=true;at=0;refresh();
 }catch(e){
  if(id!==loadId)return;
  $('hero').value=config.hero;
  $('load').textContent='Yüklenemedi. '+e.message;
  if(rig){$('load').hidden=true;$('note').textContent=e.message;}
  else if(next!==defaults){await open(defaults);}
 }
}
function tracks(key){
 if(rig.cache.has(key))return rig.cache.get(key);
 const c=rig.bank.klip[key],times=Float32Array.from({length:c.n},(_,i)=>c.sn*i/(c.n-1)),out=[];
 for(const [j,w,data] of c.t){
  const bone=rig.bones.get(rig.bank.kemik[j]);if(!bone)continue;
  const raw=atob(data),scale=w===4?32767:12000;
  const values=Float32Array.from({length:raw.length/2},(_,k)=>(((raw.charCodeAt(k*2)|raw.charCodeAt(k*2+1)<<8)<<16)>>16)/scale);
  const Track=w===4?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
  out.push([w===4?bone.quaternion:bone.position,new Track(bone.name,times,values).createInterpolant()]);
 }
 rig.cache.set(key,out);return out;
}
function sample(tr,t){
 for(const [b,p,q] of rig.rest){b.position.copy(p);b.quaternion.copy(q);}
 for(const [target,track] of tr){target.fromArray(track.evaluate(t));if(target.isQuaternion)target.normalize();}
}
function refresh(){
 if(!rig)return;
 const a=rig.bank.klip[config.a],b=rig.bank.klip[config.b];
 join=a.sn*config.cut/100;end=join+b.sn;span=hard?0:Math.min(config.duration/1000,b.sn);
 rig.list=A.channels([...rig.bones.values()],config.mask==='all');
 rig.a=tracks(config.a);rig.b=tracks(config.b);sample(rig.a,join);
 for(const c of rig.list)c.from.copy(c.b.quaternion);
 $('ms').textContent=Math.round(span*1000)+' ms';$('pct').textContent=config.cut+'%';
 $('ta').textContent=a.ad;$('tb').textContent=b.ad;
 $('ta').style.width=$('tb').style.left=$('mix').style.left=join/end*100+'%';
 $('mix').style.width=span/end*100+'%';$('seek').max=end;
 $('info').textContent=rig.list.length+' eklem · '+Object.keys(rig.bank.klip).length+' klip · 30 kare/sn';
 at=Math.min(at,end);save();redraw();
}
function redraw(){if(!raf&&!tool&&!document.hidden)raf=requestAnimationFrame(tick);}
function tick(now){
 raf=0;if(tool||!rig)return;
 if(playing&&clock)at=(at+Math.min(.08,(now-clock)/1000)*Number($('rate').value))%end;
 clock=now;
 if(at<join)sample(rig.a,at);
 else{
  sample(rig.b,at-join);
  if(span&&at<join+span)A.blend(rig.list,A.weight((at-join)/span,config.curve));
 }
 rig.helper.visible=$('bones').checked;
 const d=zoom*Math.max(3.95,2.65/cam.aspect);
 cam.position.set(d*Math.sin(yaw)*Math.cos(pitch),.95+d*Math.sin(pitch),d*Math.cos(yaw)*Math.cos(pitch));cam.lookAt(0,.95,0);
 renderer.render(scene,cam);
 $('seek').value=at;$('time').textContent=at.toFixed(2)+' / '+end.toFixed(2)+' sn';
 $('motion').textContent=at<join?'A · '+rig.bank.klip[config.a].ad:span&&at<join+span?'A → B · %'+Math.round(100*A.weight((at-join)/span,config.curve)):'B · '+rig.bank.klip[config.b].ad;
 if(playing)redraw();
}
function play(v){playing=v;clock=0;$('play').textContent=v?'Duraklat':'Oynat';redraw();}
function seek(t){at=Math.max(0,Math.min(end,t));play(false);}
$('play').onclick=()=>play(!playing);$('seek').oninput=e=>seek(+e.target.value);
$('join').onclick=()=>seek(join);$('next').onclick=()=>seek(at+1/30);$('prev').onclick=()=>seek(at-1/30);
$('compare').onclick=e=>{hard=!hard;e.target.setAttribute('aria-pressed',hard);refresh();};
$('swap').onclick=()=>open({...config,a:config.b,b:config.a});
for(const el of document.querySelectorAll('[data-pair]'))el.onclick=()=>{const [a,b]=el.dataset.pair.split(' ');open({...config,a,b});play(true);};
$('hero').onchange=e=>open({...config,hero:e.target.value});
for(const key of ['a','b','curve','mask','cut','duration'])$(key).oninput=e=>{
 if(!rig)return;
 config[key]=e.target.type==='range'?Number(e.target.value):e.target.value;refresh();
};
$('bones').onchange=redraw;
document.onkeydown=e=>{
 if(e.key==='Escape')menu(false);
 if(tool||$('guide').open||e.target.matches('input,select')||e.code==='Space'&&e.target.matches('button'))return;
 const fn={Space:'play',ArrowRight:'next',ArrowLeft:'prev'}[e.code];
 if(fn){e.preventDefault();$(fn).click();}
};
$('export').onclick=()=>{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(config,null,2)],{type:'application/json'}));
 link.download='AshEngine-'+config.hero+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{if(f.size>4096)throw Error();await open(validate(JSON.parse(await f.text())));}
 catch{$('note').textContent='Geçersiz dosya. AshEngine geçiş JSON dosyasını seç.';}
};
document.addEventListener('visibilitychange',()=>{clock=0;redraw();});
resize();play(playing);open(config);
})();
