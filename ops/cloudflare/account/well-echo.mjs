export function patchWellEcho26(source){
 const mount=' function mount(B,panel){\n  let origin=B.querySelector(\'.w626legacy\');';
 const route="  const nativeCard=origin.querySelector('.wpc10'),old=wrap.querySelector('.w626old'),confirmBox=wrap.querySelector('.w626bossCard');";
 const english='function en14(l){';
 for(const a of [mount,route,english])if(source.split(a).length!==2)throw Error('Well echo anchor changed');
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');"))throw Error('Well echo is for guarded web beta');
 const state=` // 26 · A visible echo at the old well; its keeper repeats the line below.
 const ashWellEcho26=new WeakMap();
 const soloEcho26=()=>!NET.on&&!NET.cosm&&!NET.tg;
 ON.add('wardenChestOpen',(z,it)=>{
  if(!P||P.dead||P.maxFloor!==1||P.acts!==0||!soloEcho26()||Z!==z||!realFloor(z)||
     z.floor!==1||z.ff!==1||z.act!==0||z.hand557!==1||it?.kind!=='gchest'||!it.used||
     !z.inter.includes(it)||z.exitIt?.hidden!==false||ashWellEcho26.has(P))return;
  ashWellEcho26.set(P,true);
 },0,'ash-well-echo26');
 const echoReady26=()=>Z===TOWN&&P&&!P.dead&&P.maxFloor===1&&P.acts===0&&soloEcho26()&&ashWellEcho26.get(P);
`;
 const show=`  const echo=echoReady26();
  if(echo){
   const n=document.createElement('small');
   n.dataset.ashWellEcho26='';n.style.display='block';n.style.marginTop='.55rem';
   n.textContent=T('Kuyudan: “Zincire bir halka daha lazım.”','From the well: “The chain needs one more link.”');
   wrap.querySelector('.w626art > div')?.append(n);
  }
`;
 return source.replace(mount,()=>state+mount).replace(route,()=>show+route)
  .replace(english,()=>"EN14S.l['Çıkrık hâlâ döner. Zincire bir halka daha lazım.']='The winch still turns. The chain needs one more link.';\n"+english);
}
