/* 541: shared equipment iconography, no gameplay state. */
const KMI541=(()=>{
 const art={
 great:['M5 40l8-9 7 4 17-25 12-5-3 14-23 20 4 7-5 4-7-9-6 4z','M21 35l22-23M35 19l7 1'],
 wand:['M9 43l23-23-4-5 6-3 3-8 3 7 8 3-7 4-2 7-4-3-22 25z','M14 40l18-18'],
 scythe:['M9 43l21-29 3-7q11-2 17 9-9-6-14 2L14 48z','M15 41l20-27'],

 knight:['M11 7 21 9l6 4 6-4 10-2 6 12-7 5-1 21-14 5-14-5-1-21-7-5z','M13 23q14 13 28 0M18 14l-2 22M36 14l2 22M17 40l10 4 10-4'],
 witch:['M14 8q4 3 13 5 9-2 13-5l7 10-10 7-2 12 7 11q-15 5-30 0l7-11-2-12-10-7z','M18 13l9 11 9-11M27 24v22M21 34l-3 12m15-12 3 12'],
 helm:['M11 40V23Q11 8 27 6q16 2 16 17v17l-8 7-8-4-8 4z','M14 25l13 4 13-4M27 16v23'],
 hood:['M7 43 12 22 27 6l15 16 5 21-20 6z','M17 30l10-12 10 12-10 13z'],
 sword:['M14 38 33 10l13-4-5 14-24 21 3 4-4 4-4-5-5 2-2-4 5-3-4-4 4-3z','M17 36 40 12'],
 staff:['M23 43l8-19-4-6 5-11 11-2 5 11-7 11-5-1-8 21-5 3z','M37 10l6 7-6 5-5-5z'],
 shield:['M10 9l17 4 17-4v20Q42 42 27 49 12 42 10 29z','M27 17v23M18 26h18'],
 axe:['M14 44l15-20-5-6L37 6l11 5-8 16-7 1-15 22z','M30 18l11-8'],
 hammer:['M10 43l20-22-7-6 8-9 17 14-8 10-6-5-19 22z','M28 12l14 12'],
 dagger:['M10 39l10-6 13-22 13-5-5 13-17 18-1 8-5-2-5 5-5-5z','M22 34l18-22'],
 spear:['M10 40l22-22 1-7 15-5-5 15-7 1-22 23-5 2z','m36 18 8-8'],
 bow:['M8 43q2-32 35-35l5 5-8 2Q15 18 14 42l-4 5z','M12 42 44 12M19 30l16-6'],
 crossbow:['M8 14q19 13 38 0l2 6q-8 7-17 8v18h-8V28q-9-1-17-8z','M13 19l14 13 14-13'],
 orb:['M17 38 11 26l6-16 17-4 11 13-4 16-10 6-2 8h-8l2-8z','M17 26l10-13 10 13-10 10z'],
 glove:['M12 38l-3-13 5-4 5 9V11h5v13-16h5v16-15h5v17-11h5v15l4-7 4 3-7 15-7 8H18z','M19 38h17'],
 boot:['M18 8h20l-1 25 9 7v7H8v-9l9-5z','M15 39h25M20 14h14'],
 pants:['M14 8h26l4 39H31l-4-18-4 18H10z','M14 17h26M27 18v10'],
 belt:['M6 19h42v17H6z','M21 18h12v19H21zM24 27h6'],
 ring:['M14 14 21 7h13l7 7-7 10a14 14 0 1 1-15 0z','M18 14h19M22 14l5 8 5-8M17 35a10 8 0 1 0 20 0 10 8 0 1 0-20 0'],
 amulet:['M13 7q2 13 14 20Q39 20 41 7l5 2q-3 14-13 20l6 8-12 13-12-13 6-8Q11 23 8 9z','M27 30l6 7-6 7-6-7z'],
 cape:['M18 9h18l7 15 3 24-19-4-19 4 3-24z','M21 17l-4 24m16-24 4 24M27 15v24'],
 boots:['M18 8h20l-1 25 9 7v7H8v-9l9-5z','M15 39h25M20 14h14'],
 };
 const pal=[['#94a2aa','#323d43'],['#c9946a','#623a30'],['#a3b489','#394838'],['#81afb6','#344d57'],['#ab9cbd','#4a3c5e'],['#ccb17a','#665033']];
 const pattern=['M21 31h12m-9 4h6','M23 29l4 6 4-6','M21 32l6-3 6 3-6 3z','M24 34l3-5 3 5','M23 29h8v6h-8z','M23 32h8m-4-4v8'];
 const cache=new Map();
 const render=(slot,m=0,f=0)=>{const a=Object.hasOwn(art,slot)?art[slot]:null;if(!a)return '';m=(m%pal.length+pal.length)%pal.length;f=(f%6+6)%6;const key=slot+m+f;if(cache.has(key))return cache.get(key);const [edge,fill]=pal[m];const o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54" aria-hidden="true" focusable="false" class="gear541"><path d="'+a[0]+'" fill="#121619" stroke="#0a0c0e" stroke-width="5" stroke-linejoin="round"/><path d="'+a[0]+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="2.15" stroke-linejoin="round"/><path d="'+a[1]+'" fill="none" stroke="'+edge+'" opacity=".86" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'+(['knight','witch'].includes(slot)?'<path d="'+pattern[f]+'" fill="none" stroke="'+edge+'" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>';cache.set(key,o);return o};
 const norm=x=>String(x??'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
 // Canonical ASCII slots/classes are already exactly normalized. This
 // table owns no per-item/user text and never retains a mutable item.
 const aliases541={'silah':'weapon','zira':'armor','zirh':'armor','govde':'armor','body':'armor','bas':'helm','baslik':'helm','kafa':'helm','mifer':'helm','migfer':'helm','kalkan':'shield','gloves':'glove','eldiven':'glove','el':'glove','cizme':'boot','bot':'boot','ayak':'boot','kemer':'belt','pantolon':'pants','bacak':'pants','yuzuk':'ring','kolye':'amulet','muska':'amulet','pelerin':'cape'};
 const mage541=new Set(['cadi','witch','rahibe','rahip']);
 const canonical541=new Set([...Object.keys(art),...Object.keys(aliases541),...mage541,'weapon','armor','helm','legs','sovalye','avci','knight','']);
 const stableNorm541=x=>typeof x==='string'&&canonical541.has(x)?x:norm(x);
 const knightShape541=['sword','axe','hammer','hammer','scythe','spear','dagger','hammer','great','axe'],witchShape541=['staff','staff','wand','staff','wand','wand','orb','staff','orb','orb'];
 const magePal541=[3,2,4,1,0,5],knightPal541=[0,1,2,5,3,4];
 // for..of is the same Unicode code-point iteration as the original
 // spread; charCodeAt(0) intentionally retains the original hash.
 function hash(s){let h=0;for(const c of s)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return h;}
 function pick(item,cls,fallback='',knownSlot,bicim=false){
  const row=item||{},raw=stableNorm541(knownSlot||row.slot||row.kind||row.type||row.tip);
  const model=/^(knight|witch)-(weapon|armor|helm)-(\d+)-\d+$/.exec(String(row.id||''));
  const series=model?Number(model[3])-(model[1]==='witch'?1:0):-1;
  const mage=mage541.has(stableNorm541(cls));
  let shape=aliases541[raw]||raw;
  const modelWeapon=model&&model[2]==='weapon'&&series>=0&&series<10;
  // An exact model's weapon family overrides the heuristic. Shape-only
  // queries never need color/family, or a name except for heuristic weapons.
  let name;
  if(!bicim||(!modelWeapon&&shape==='weapon'))name=norm(row.ad||(row.unid?row.base:row.name)||row.base||row.isim||'');
  if(modelWeapon)shape=(model[1]==='knight'?knightShape541:witchShape541)[series];
  else if(shape==='weapon'){
    const context=norm([row.m,row.wtype,row.form,row.weaponType,row.silahTip,name].filter(Boolean).join(' '));
    shape=/arbalet|crossbow|xbow/.test(context)?'crossbow':/yay|bow/.test(context)?'bow':/teber|balta|axe/.test(context)?'axe':/topuz|cekic|gurz|hammer|mace/.test(context)?'hammer':/mizrak|spear/.test(context)?'spear':/hancer|bicak|dagger/.test(context)?'dagger':/kure|orb/.test(context)?'orb':/staff|asa/.test(context)?'staff':/wand|degnek/.test(context)?'wand':/scythe|tirpan/.test(context)?'scythe':/great|agir kilic/.test(context)?'great':mage?'staff':'sword';
  }
  if(shape==='armor')shape=mage?'witch':'knight';
  if(shape==='helm'&&mage)shape='hood';
  if(bicim)return shape;
  const family=Number.isInteger(row.f)&&row.f>=0?row.f%6:series>=0?series%6:hash(name)%6;
  const material=/bakir|copper|deri|leather|pasli/.test(name)?1:/yosun|moss|orman/.test(name)?2:/firti|storm|buz|ice|kobalt|cobalt/.test(name)?3:/muska|gece|night|menekse/.test(name)?4:/bronz|altin|gold|bronze|kehribar/.test(name)?5:mage?magePal541[family]:knightPal541[family];
  return render(shape,material,family)||fallback;
 }
 /* 744: resim gelene kadar tek renk biçim. Parça, sınıf ve silah tipi okunur; eski renkli çizim görünmez. */
 const yol541=s=>Object.hasOwn(art,s)?art[s][0]:'M27 7 43 27 27 47 11 27z';
 const siluet=(it,cls,slot)=>'<svg viewBox="0 0 54 54" aria-hidden="true" focusable="false"><path d="'+yol541(pick(it,cls,'',slot,true))+'" fill="#3b342d" stroke="#6d5e4c" stroke-width="1.6" stroke-linejoin="round"/></svg>';
 return {render,pick,siluet};
})();
