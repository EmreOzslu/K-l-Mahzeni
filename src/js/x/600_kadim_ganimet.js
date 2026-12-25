/* 600 · Kadim ganimet: yapıya bakan düşüş + Hatıralı özellik (Opus · 5 büyük gelişim, 2/5)
 Neden: D4'ün "Greater Affix"i ve PoE2'nin yapıya göre değer biçen ganimeti, yerdeki eşyayı "bakmaya değer"
 yapıyor. Bizde nadirler bütün özellik havuzundan eşit çekiliyordu: ateş büyücüsüne fiziksel saldırı hızı.
 1) Yapıya bakan çekiliş: yalnız düşmandan düşen eşyada (dropLoot içinde), yuvalı becerilerin elementi ve
    etiketleri kullanım sıklığıyla tartılır; yapına uyan hasar özellikleri ×2, hiç uymayanlar ×0,45 ağırlık.
    Savunma ve direnç özellikleri değişmez. Satıcı ve zanaat etkilenmez (dropLoot dışı).
 2) Hatıralı (◆) özellik: değer ×1,5. Şans eşya seviyesiyle artar (il 25 altı yok, en çok %18), İniş Yükü
    (522) ve Zincir İnfazıyla (599) biraz daha. İpucunda üstte ◆ satırı ve "Yapına uygun" etiketi görünür.
 3) Patron/lord ölünce bir hedefli nadir: en zayıf (ya da boş) yuvan için, yapına uyan en az bir özellikle.
    İnfazla düşen seçkinde %35 ihtimal. Kozmetik/misafir yollarına dokunmaz (guestNet).
 Not: mod nesnesine yalnız ka600:1 eklenir; kayıt biçimi aynı kalır. */
const KG600=(()=>{
 const DMG=new Set(['physFlat','fireFlat','coldFlat','lightFlat','physP','fireP','coldP','lightP','spellP','aspd','cspd','leech','stunP','freezeP','ignite','shock','crit','critM','areaP','luck','luckMana','luckVuln']);
 const EL={phys:['physFlat','physP','leech','stunP'],fire:['fireFlat','fireP','ignite'],cold:['coldFlat','coldP','freezeP'],light:['lightFlat','lightP','shock']};
 const TAG={attack:['aspd','crit','critM','luck','luckVuln'],melee:['leech','stunP'],projectile:['aspd','crit'],spell:['spellP','cspd','crit','critM','manaRegen'],area:['areaP'],chain:['shock','lightP'],minion:['spirit','cdr'],warcry:['cdr','spirit'],curse:['cdr','areaP'],trap:['cdr','crit']};
 const S={uses:{},drop:0,hold:0};
 const fn=f=>typeof f==='function';
 const guest=()=>typeof guestNet==='function'&&guestNet();
 /* ---- yapı profili: anahtar → 0..1 ---- */
 function profile(){
  const sc={};if(typeof P==='undefined'||!P||!P.load||typeof SKILLS==='undefined')return sc;
  const ids=P.load.filter(id=>id&&SKILLS[id]);if(!ids.length)return sc;
  let tot=0;const w=ids.map(id=>{const v=1+Math.min(40,S.uses[id]||0)/4;tot+=v;return v;});
  ids.forEach((id,i)=>{const sk=SKILLS[id],share=w[i]/tot,keys=new Set(EL[sk.el||'phys']||[]);
   for(const t of sk.tags||[])for(const k of TAG[t]||[])keys.add(k);
   for(const k of keys)sc[k]=(sc[k]||0)+share;});
  return sc;
 }
 function weightOf(a,sc){
  const base=a.w||5,s=sc[a.k]||0;
  if(s>=.2)return base*2;
  if(DMG.has(a.k)&&s<=0)return base*.45;
  return base;
 }
 function relevant(it,sc){sc=sc||profile();let n=0;for(const m of it.mods||[])if((sc[m.k]||0)>=.2)n++;return n;}
 function greaterChance(il){
  let c=Math.max(0,Math.min(.18,((il||0)-25)*.006));if(!c)return 0;
  const ash=typeof P!=='undefined'&&P?Math.min(10,P.ash522|0):0;c+=ash*.004;
  if(S.boost)c+=.06;return Math.min(.26,c);
 }
 function greaterVal(a,v){const g=v*1.5;return a.f?Math.round(g*10)/10:Math.max(1,Math.round(g));}
 /* ---- addRandMod: yalnız düşüş içinde ---- */
 if(typeof addRandMod==='function'){const _ar=addRandMod;addRandMod=function(it){
  if(!S.drop||!it||it.kind!=='gear'||it.rar===4||typeof affPool!=='function')return _ar.apply(this,arguments);
  const pool=affPool(it);if(!pool.length)return false;const sc=S.sc||(S.sc=profile());
  const a=wpick(pool,x=>weightOf(x,sc));let v=rollAff(a,it.il);const m={k:a.k,v};
  if(Math.random()<greaterChance(it.il)){m.v=greaterVal(a,v);m.ka600=1;}
  it.mods.push(m);return true;};}
 function inDrop(f){return function(){S.drop++;if(S.drop===1)S.sc=null;try{return f.apply(this,arguments);}finally{S.drop--;if(!S.drop)S.sc=null;}};}
 if(typeof dropLoot==='function')dropLoot=inDrop(dropLoot);
 /* ---- hedefli nadir ---- */
 function weakestSlot(){
  const order=typeof EQS!=='undefined'?EQS:['weapon','helm','armor','gloves','boots','belt','amulet','ring1','ring2'];
  let best=null,bs=1e9;
  for(const s of order){const it=P.eq&&P.eq[s];const v=it?(it.il||0)+(it.rar||0)*6:-1;if(v<bs){bs=v;best=s;}}
  return best==='ring1'||best==='ring2'?'ring':best;
 }
 function targetedRare(il){
  if(typeof makeGear!=='function')return null;const slot=weakestSlot()||undefined;
  S.drop++;S.boost=1;S.sc=null;let it;
  try{it=makeGear(il,2,slot);
   const sc=S.sc||profile();
   if(it&&it.kind==='gear'&&!relevant(it,sc)){const pool=affPool(it).filter(a=>(sc[a.k]||0)>=.2);
    if(pool.length&&it.mods.length){const a=wpick(pool,x=>x.w||5);it.mods[it.mods.length-1]={k:a.k,v:rollAff(a,it.il)};if(fn(typeof nameItem!=='undefined'?nameItem:null)){it.rname=null;nameItem(it);}}}
   if(it)it.ka600t=1;
  }finally{S.drop--;S.boost=0;S.sc=null;}
  return it;
 }
 function onKill(e){
  if(!e||e.ally||e.owner||e.summon||guest()||typeof Z==='undefined'||!Z||Z.kind==='town'||typeof dropItem!=='function')return;
  if(typeof NET!=='undefined'&&NET&&NET.cosm)return;
  const boss=e.boss||e.lord,inf=e.infazd599&&e.rar>=2;
  if(!boss&&!(inf&&Math.random()<.35))return;
  const il=(Z.alvl||e.lvl||1)+(boss?1:0);
  const it=targetedRare(il);if(it)dropItem(it,e.x+(Math.random()-.5)*1.6,e.z+(Math.random()-.5)*1.6);
 }
 /* ---- ipucu ---- */
 function tipExtra(it){
  if(!it||it.kind!=='gear'||it.unid||!it.mods)return '';
  const gs=it.mods.filter(m=>m.ka600);const sc=profile();const rel=it.rar>=1&&it.rar<4?relevant(it,sc):0;
  if(!gs.length&&rel<2)return '';
  let h='<div class="ka600">';
  if(rel>=2)h+=`<span class="fit">${T16('Yapına uygun','Fits your build')}</span>`;
  for(const m of gs)h+=`<div class="g">◆ ${T16('Hatıralı','Remembered')}: ${modText(m.k,m.v)}</div>`;
  return h+'</div>';
 }
 if(typeof tipHTML==='function'){const _t=tipHTML;tipHTML=function(it){const h=_t.apply(this,arguments);try{const x=tipExtra(it);if(!x)return h;const i=h.indexOf('</h3></div>');return i<0?h+x:h.slice(0,i+11)+x+h.slice(i+11);}catch(e){return h;}};}
 if(typeof ON!=='undefined'){
  ON.add('skill',i=>{try{const id=P.load[i];if(id){S.uses[id]=(S.uses[id]||0)+1;if(S.uses[id]>60)for(const k in S.uses)S.uses[k]*=.5;}}catch(e){}},-50,'kg600');
  ON.add('kill',onKill,-40,'kg600');
 }
 return {S,profile,weightOf,relevant,greaterChance,greaterVal,targetedRare,weakestSlot,tipExtra,onKill};
})();
