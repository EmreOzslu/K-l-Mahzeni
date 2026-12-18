{
 const awSlots=['helm','weapon','armor','boots','gloves'];
 const awLabels={helm:'Miğfer',weapon:'Silah',armor:'Zırh',boots:'Ayakkabı',gloves:'Eldiven'};
 const awScope={sovalye:globalThis.AshKnight300,cadi:globalThis.AshWitch300};
 const awChosen=new Map(), awFitted=new Map(), awFailed=new Map();
 let awRig=null,awClass='',awSlot='armor',awError='';
 const awBase=eq170,awRender=renderPanel;
 function awFree(group){for(const el of group.children.slice()){el.parent?.remove(el);el.geometry?.dispose();el.material?.dispose();}}
 function awRemove(slot){
   const t=awFitted.get(slot);if(!t)return;
   try{t.undo();}catch(e){console.warn('Ash Atelier reset',e);}
   awFitted.delete(slot);
 }
 function awReset(){for(const slot of awSlots)awRemove(slot);awRig=null;awFailed.clear();}
 function awInvalidate(){
   const e=document.querySelector('#panel .ashEffigy');if(!e)return;
   for(const key of ['ArrowLeft','ArrowRight'])e.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));
 }
 function awKnight(T,kit,item,K){
   const base=K.parts?.kg_base;const sk=base?.skeleton;
   if(!sk||!base.bindMatrix)throw Error('Şövalye rig tabanı yok');
   const fresh=kit.fabricate(T,item,'low'),nodes=[];
   const at={foot_l:kit.axes.footL,foot_r:kit.axes.footR,hand_l:kit.axes.handL,hand_r:kit.axes.handR};
   try{
     // Resolve every parent in advance. Use inverse *bind* matrices, not current animation.
     for(const el of fresh.children){
       const n=el.userData.attachment,i=sk.bones.findIndex(b=>b.name===n);
       if(i<0||!sk.boneInverses[i])throw Error('Eksik kemik: '+n);
       const f=sk.boneInverses[i],m=f.clone().multiply(base.bindMatrix);
       if(at[n]){
         const rest=new T.Vector3().setFromMatrixPosition(m.clone().invert());
         rest.sub(new T.Vector3(...at[n]));
         if(item.slot==='weapon')rest.z-=.011;
         m.multiply(new T.Matrix4().makeTranslation(rest.x,rest.y,rest.z));
       }
       nodes.push({el,bone:sk.bones[i],m});
     }
     for(const {el,bone,m} of nodes){
       el.matrixAutoUpdate=false;el.matrix.copy(m);el.matrixWorldNeedsUpdate=true;el.frustumCulled=false;
       el.name='ash-'+item.id+'-'+el.userData.attachment;bone.add(el);
     }
   }catch(e){for(const {el} of nodes)if(el.parent!==fresh){el.parent?.remove(el);el.geometry?.dispose();el.material?.dispose();}awFree(fresh);throw e;}
   return ()=>{for(const {el} of nodes){el.parent?.remove(el);el.geometry?.dispose();el.material?.dispose();}};
 }
 function awHide(slot,r,K){
   if(slot==='weapon'){
     for(const o of [r.weapon,r.weaponL10,r.shield,r.book2])if(o)o.visible=false;
     return;
   }
   const p=K.parts;
   const a=slot==='armor'?['kg_armor','kg_start_armor']:slot==='boots'?['kg_boots','kg_start_boots','kg_shoes']:slot==='gloves'?['kg_gloves','kg_start_gloves']:['kg_helm'];
   for(const k of a)if(p[k]){if(typeof ashSetSlotVisible031==='function')ashSetSlotVisible031(p,k,false);else p[k].visible=false;}
   if(slot==='armor')for(const o of K.kafes||[])o.visible=false;
 }
 function awSync(r,K){
   if(!K?.s||!K?.parts||MODE==='create'||P?.rig!==r||!awScope[P.cls])return;
   if(awRig!==r){awReset();awRig=r;}
   const kit=awScope[P.cls];
   for(const slot of awSlots){
     const id=awChosen.get(slot),current=awFitted.get(slot);
     if(current?.id!==id){
       if(current)awRemove(slot);
       if(id&&awFailed.get(slot)!==id&&P.eq?.[slot]){
         const it=kit.items.find(x=>x.id===id&&x.slot===slot);
         if(it){
           try{
             const undo=P.cls==='cadi'?globalThis.AshWitchNativeFit.mount(THREE,K.s,it,'low').restore:awKnight(THREE,kit,it,K);
             awFitted.set(slot,{id,undo});awError='';awInvalidate();
           }catch(e){awFailed.set(slot,id);awError=(e?.message||'Model açılamadı');}
         }
       }
     }
     if(awFitted.has(slot)){
       if(!P.eq?.[slot]){awRemove(slot);awInvalidate();}
       else awHide(slot,r,K);
     }
   }
 }
 // Explicit trial mode only. Normal players use the original item/rig route unchanged.
 eq170=function(r,K){
   const out=awBase.apply(this,arguments);
   if(!P||!awScope[P.cls]||P.rig!==r)return out;
   if(awClass!==P.cls){awClass=P.cls;awChosen.clear();awReset();}
   awSync(r,K);return out;
 };
 function awUpdate(selectSlot,id){
   if(!P?.rig?.kg170)return;
   awError='';
   // Dispose outside the frame loop; the selection is session-only and stats untouched.
   if(id)awChosen.set(selectSlot,id);else awChosen.delete(selectSlot);
   awFailed.delete(selectSlot);eq170(P.rig,P.rig.kg170);awInvalidate();
   // Respect stock weapon and shield visibility on return to the original appearance.
   if(selectSlot==='weapon'&&!id){
     P.rig.wkey=null;
     if(P.eq?.weapon&&P.rig.weapon)P.rig.weapon.visible=true;
     updatePlayerVisual(0);
   }
   if(awError)document.querySelector('.ashAWStatus')?.replaceChildren(awError);
 }
 function awDock(){
   if(typeof PANEL==='undefined'||PANEL!=='inv'||!P||!awScope[P.cls])return;
   const host=document.querySelector('#pBody .dollw')??document.querySelector('#pBody');
   if(!host||host.querySelector('.ashAWDock'))return;
   const mk=(tag,s)=>{const n=document.createElement(tag);if(s!=null)n.textContent=s;return n};
   const d=mk('details');d.className='ashAWDock';
   const sum=mk('summary',T16('Ekipman atölyesi · prova','Gear atelier · trial'));d.append(sum);
   const slot=mk('select');slot.setAttribute('aria-label',T16('Ekipman yuvası','Gear slot'));
   for(const k of awSlots){const n=mk('option',awLabels[k]);n.value=k;slot.append(n);}
   slot.value=awSlot;
   const model=mk('select');model.setAttribute('aria-label',T16('Ekipman görünümü','Gear appearance'));
   const note=mk('small');note.className='ashAWStatus';note.setAttribute('aria-live','polite');
   const fill=()=>{
     awSlot=slot.value;
     model.replaceChildren();const original=mk('option',T16('Orijinal görünüm','Original appearance'));original.value='';model.append(original);
     for(const x of awScope[P.cls].items.filter(it=>it.slot===awSlot)){const o=mk('option',x.name);o.value=x.id;model.append(o);}
     model.value=awChosen.get(awSlot)||'';
     model.disabled=!P.eq?.[awSlot]||!P.rig?.kg170;
     note.textContent=awError||(model.disabled?T16('Önce bu yuvaya eşya kuşan.','Equip an item in this slot first.'):T16('Görünüm oturumluk; kayıt ve eşya gücü değişmez.','Session appearance; no save or item power changes.'));
   };
   const reset=mk('button',T16('Tümünü sıfırla','Reset all'));reset.type='button';reset.className='btn';
   slot.addEventListener('change',fill);d.addEventListener('toggle',fill);
   model.addEventListener('change',()=>awUpdate(awSlot,model.value));
   reset.addEventListener('click',()=>{awChosen.clear();for(const k of awSlots)awRemove(k);awUpdate('weapon','');fill();});
   d.append(slot,model,reset,note);host.prepend(d);fill();
 }
 renderPanel=function(){const out=awRender.apply(this,arguments);try{awDock();}catch(e){console.warn('Ash Atelier dock',e);}return out;};
}
