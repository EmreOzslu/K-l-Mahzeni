import assert from 'node:assert/strict';

// In a clean Playwright context, call checkEntry(page, true) on the title screen.
// No game state injection, character creation, account interaction or network writes.
export async function checkEntry(page, touch=false) {
 const press = selector=>touch?page.locator(selector).tap():page.locator(selector).click();
 const visibleCenter = locator=>locator.evaluate(n=>{
  const {x,y,width,height}=n.getBoundingClientRect();
  return x>=-0.5 && y>=-0.5 && x+width<=innerWidth+.5 && y+height<=innerHeight+.5 &&
         n.contains(document.elementFromPoint(x+width/2,y+height/2));
 });
 await press('#bNew');
 await page.locator('#classReview178').waitFor();
 const en = await page.locator('html').getAttribute('lang')==='en';
 const name=page.locator('#cName'), next=page.locator('#cGo');
 const preview=page.locator('#classReview178');
 assert(await visibleCenter(name)&&await visibleCenter(next));
 assert(await visibleCenter(page.locator('.folioDetail178 > summary')));
 assert(await preview.evaluate(el=>el.scrollTop===0));
 assert.equal(await page.locator('#clsCards .clsc').count(),8);
 assert.equal(await page.locator('#clsCards .soon406').count(),6);
 for(const [id,tr,eng] of [['bekci','zincirli gürz','chain flail'],['rahibe','mızrak','spear'],['dansci','çift bıçak','twin blades']]){
  const text=await page.locator('#clsCards [data-cls="'+id+'"] small').textContent();
  assert.equal(text.split(' · ').at(-1),en?eng:tr);
 }
 await press('#cGo');
 assert.equal(await page.locator('#cErr').textContent(),en?'Enter a name':'Lütfen bir isim gir');
 await name.fill('Kartal');
 await press('.moreSkills523 > summary');
 assert.equal(await page.locator('#clsInfo .skill523:visible').count(),20);
 await page.locator('#clsInfo .skill523').last().scrollIntoViewIfNeeded();
 assert(await visibleCenter(name)&&await visibleCenter(next));
 await press('#cCloak [data-ck="4"]');
 assert.equal(await page.locator('#cCloak .sw.on').getAttribute('data-ck'),'4');
 await press('#cHC');
 assert(await page.locator('#cHC').isChecked());
 await press('#cHC');
 for(const id of ['cadi','avci','rahip','arbalet','rahibe','bekci','dansci','sovalye']){
  await press('#clsCards [data-cls="'+id+'"]');
  const live=id==='sovalye'||id==='cadi';
  assert.equal(await next.isEnabled(),live);
  assert.equal(await name.isVisible(),live);
  assert.equal(await page.locator('#cCloak').isVisible(),live);
  assert.equal(await page.locator('#cHCw').isVisible(),live);
  assert(await preview.evaluate(el=>el.scrollTop===0));
  if(live){assert(await visibleCenter(name)&&await visibleCenter(next));assert.equal(await name.inputValue(),'Kartal');}
 }
 await press('#cBack');
}
