/* First-floor equipment coaching follows actual pickup/equip; never selects or equips an item. */
const UP235={owner:null,item:null,until:0,ready:0,fx:null,done:new WeakSet(),next:0};
function tr235(tr,en){return typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;}
function style235(el,on){
 el.classList.toggle('first-up235',on);
 if(!on)el.removeAttribute('aria-label');
}
{const old=upToast;upToast=function(it){
 const out=old.apply(this,arguments),el=document.getElementById('upq');
 if(!el||!P)return out;
 if(Z?.kind!=='dungeon'||Z.floor!==1||(P.maxFloor||1)>1||P.lvl>3||UP235.done.has(P)||SET.tut25===false){
  style235(el,false);UP235.item=null;return out;
 }
 const auto=MOB9()&&autoEquipEnabled9(),dev=dev131();
 const label=tr235('İlk ekipman yükseltmen','Your first gear upgrade');
 const action=auto?tr235('Otomatik kuşanma açık','Auto-equip is on'):dev==='pad'?tr235('Çantayı aç, eşyayı seç','Open the bag and select it'):MOB9()?tr235('Dokun: kuşan','Tap to equip'):tr235('G: kuşan','G: equip');
 style235(el,true);
 el.querySelector('b').textContent=label;el.querySelector('u').textContent=action;
 el.setAttribute('aria-label',label+': '+it.name+'. '+action);
 const now=performance.now();UP235.owner=P;UP235.item=it;UP235.until=now+7200;UP235.ready=now+350;
 return out;
};}
// The pointer that just picked up loot must not also activate a newly appeared toast.
document.getElementById('upq')?.addEventListener('click',e=>{
 if(UP235.item&&performance.now()<UP235.ready){e.preventDefault();e.stopImmediatePropagation();}
},true);
function check235(){
 const {owner,item,until}=UP235;
 if(!item)return;
 if(P!==owner||MODE!=='play'||P.dead||performance.now()>until){UP235.item=null;return;}
 if(!Object.values(P.eq).includes(item))return;
 UP235.done.add(P);UP235.item=null;
 const el=document.getElementById('upq');if(el?.classList.contains('first-up235'))el.classList.remove('on');
 let fx=UP235.fx;
 if(!fx){fx=document.createElement('div');fx.id='equipped235';fx.setAttribute('role','status');document.body.appendChild(fx);UP235.fx=fx;}
 fx.textContent=tr235('Kuşanıldı: ','Equipped: ')+item.name;fx.classList.add('on');
 clearTimeout(fx._wait);fx._wait=setTimeout(()=>fx.classList.remove('on'),4200);
}
{const old=hud;hud=function(){
 const out=old.apply(this,arguments),now=performance.now();
 if(UP235.item&&now>=UP235.next){UP235.next=now+150;check235();}
 return out;
};}
{const old=showTitle;showTitle=function(){
 UP235.item=null;UP235.fx?.classList.remove('on');const el=document.getElementById('upq');if(el?.classList.contains('first-up235'))el.classList.remove('on');
 return old.apply(this,arguments);
};}
