/* Run: node --test tools/test_item_atlas_retry.cjs */
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const {test}=require('node:test');
const files=['554_boyali_esya.js','556_yeni_esya_resimleri.js'];
const gear={kind:'gear',slot:'weapon',m:'sword',base:'fixture-sword',cls:'sovalye',il:10,bt:0,rar:0};
function setup(file){
 const attempts=[],classes=new Set(), selected=new Set();let now=0;
 const c={PANEL:'start',P:{cls:'sovalye'},h12:()=>0,baseOf:()=>({m:'sword',cls:'sovalye',t:0}),
  KMLOOK531:{currentId:()=>selected.has('weapon')?'chosen-weapon':null},
  ARMOR539:{currentId:()=>selected.has('armor')?'chosen-armor':null},
  KMHELM540:{currentId:()=>selected.has('helm')?'chosen-helm':null},
  performance:{now:()=>now},document:{documentElement:{classList:{add:n=>classes.add(n)}}},
  iconSVG:()=>'<svg data-older></svg>',cellHTML:()=>'<button class="ic5 item"></button>',
  Image:class{set src(v){this.url=v;attempts.push(this);}}};
 runInNewContext(readFileSync(join(__dirname,'../src/js/x',file),'utf8'),c);
 return {attempts,classes,selected,c,tick:t=>{now=t;}};
}
for(const file of files){
 test(file+' retry is lazy, capped and recovery retains exact icon',()=>{
  const x=setup(file);assert.match(x.c.iconSVG(gear),/data-older/);assert.equal(x.attempts.length,0);
  x.c.PANEL='inv';const markup=x.c.iconSVG(gear);assert.match(markup,/data-older/);assert.equal(x.attempts.length,1);
  for(let i=0;i<10;i++)assert.equal(x.c.iconSVG(gear),markup);
  x.attempts[0].onerror?.();x.tick(1499);assert.equal(x.c.iconSVG(gear),markup);assert.equal(x.attempts.length,1);
  x.tick(1500);x.c.PANEL='start';x.c.iconSVG(gear);assert.equal(x.attempts.length,1);
  x.c.PANEL='inv';assert.equal(x.c.iconSVG(gear),markup);assert.equal(x.attempts.length,2);
  assert.equal(x.attempts[0].url,x.attempts[1].url);
  const height=file.startsWith('554')?256:640;
  Object.assign(x.attempts[1],{naturalWidth:640,naturalHeight:height});x.attempts[1].onload();
  assert.equal(x.classes.size,1);x.tick(9000);x.c.iconSVG(gear);assert.equal(x.attempts.length,2);
 });
 test(file+' permanent error never loops, rarities and unidentified keep their existing art',()=>{
  const x=setup(file);x.c.PANEL='inv';
  for(const it of [{...gear,rar:4},{...gear,unid:true},{...gear,uid:'fixture-unique'}])assert.equal(x.c.iconSVG(it),'<svg data-older></svg>');
  assert.equal(x.attempts.length,0);const out=x.c.iconSVG(gear);
  x.attempts[0].onerror?.();x.tick(2000);x.c.iconSVG(gear);assert.equal(x.attempts.length,2);
  x.attempts[1].onerror?.();
  x.tick(1e6);for(let i=0;i<12;i++)assert.equal(x.c.iconSVG(gear),out);
  assert.equal(x.attempts.length,2);assert.equal(x.classes.size,0);
 });
}

test('556 preserves explicitly chosen armor, helm and weapon without requesting family art',()=>{
 const x=setup(files[1]);x.c.PANEL='inv';
 x.c.baseOf=()=>({m:'sword',cls:'sovalye',t:0,d:'arm'});
 for(const [slot,base] of [['armor','fixture-plaka'],['helm','fixture-helm'],['weapon','fixture-sword']]){
  const item={...gear,slot,base};
  x.selected.add(slot);
  assert.equal(x.c.iconSVG(item),'<svg data-older></svg>');
  assert.equal(x.attempts.length,0);
  x.selected.delete(slot);
 }
 for(const [slot,base] of [['armor','fixture-plaka'],['helm','fixture-helm'],['weapon','fixture-sword']])
  assert.match(x.c.iconSVG({...gear,slot,base}),/km556-portrait/);
 assert.ok(x.attempts.length>0);
});

for(const file of files){
 test(file+' decoded atlas of wrong width or height never replaces the fallback',()=>{
  const height=file.startsWith('554')?256:640;
  for(const [naturalWidth,naturalHeight] of [[639,height],[640,height-1]]){
   const x=setup(file);x.c.PANEL='inv';
   const markup=x.c.iconSVG(gear);assert.match(markup,/data-older/);
   assert.equal(x.attempts.length,1);
   Object.assign(x.attempts[0],{naturalWidth,naturalHeight});x.attempts[0].onload();
   x.tick(10000);assert.equal(x.c.iconSVG(gear),markup);
   assert.equal(x.classes.size,0);
   assert.equal(x.attempts.length,1);
  }
 });
}

test('556 independently tracks readiness and retry deadlines for separate atlas pages',()=>{
 const x=setup(files[1]);x.c.PANEL='inv';
 const axe={...gear,m:'axe',base:'fixture-axe'};
 x.c.baseOf=base=>({m:base===axe.base?'axe':'sword',cls:'sovalye',t:0});
 const swordMarkup=x.c.iconSVG(gear);assert.match(swordMarkup,/km556-p1/);
 x.attempts[0].onerror();
 x.tick(700);const axeMarkup=x.c.iconSVG(axe);assert.match(axeMarkup,/km556-p2/);
 assert.notEqual(x.attempts[0].url,x.attempts[1].url);
 Object.assign(x.attempts[1],{naturalWidth:640,naturalHeight:640});x.attempts[1].onload();
 assert.deepEqual([...x.classes],['km556-ready-2']);
 x.tick(1499);assert.equal(x.c.iconSVG(gear),swordMarkup);assert.equal(x.attempts.length,2);
 x.tick(1500);assert.equal(x.c.iconSVG(gear),swordMarkup);assert.equal(x.attempts.length,3);
 assert.equal(x.attempts[2].url,x.attempts[0].url);
 Object.assign(x.attempts[2],{naturalWidth:640,naturalHeight:640});x.attempts[2].onload();
 assert.deepEqual([...x.classes],['km556-ready-2','km556-ready-1']);
 x.tick(9000);assert.equal(x.c.iconSVG(axe),axeMarkup);assert.equal(x.attempts.length,3);
});
