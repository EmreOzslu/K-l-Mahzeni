import {readFileSync} from 'node:fs';
export function patchLandscapeBag(s) {
 const end='</head>';
 if(s.split(end).length!==2||s.includes('ashTouchBagGrid')||!s.includes('grid-template-areas:"srch arm bar" "doll bag bag"'))throw Error('Expected native landscape bag layout');
 const read=name=>readFileSync(new URL(name,import.meta.url),"utf8");
 const insert=(key,code)=>{const i=s.indexOf(key);if(i<0||s.indexOf(key,i+1)>=0)throw Error("inventory stage anchor: "+key);s=s.slice(0,i+key.length)+code+s.slice(i+key.length);};
 insert("const renderer=renderBoot03;", "\n"+read("./inventory-stage.js")+"\n");
 insert("if(compare&&acts)acts.after(compare);","\n  ashWardrobe.mount(doll);");
 insert("TRACE271.frame(r,last);","if(PANEL==='inv'&&cam===camera)ashWardrobe.frame(r);");
 return s.replace(end,`<style id="ashTouchBagGrid">
@media (pointer:coarse) and (orientation:landscape) and (max-height:540px){
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody{
  --ash-bag-doll:clamp(116px,20%,168px);
  --ash-bag-detail:clamp(172px,34%,300px);
  grid-template-columns:var(--ash-bag-doll) minmax(0,1fr) var(--ash-bag-detail)!important;
  grid-template-areas:"srch arm bar" "doll bag tip";
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5>.tipw{
  grid-area:tip!important;position:static!important;inset:auto!important;
  width:auto;min-width:0;align-self:stretch;max-height:100%!important;overflow:auto;
  z-index:auto;box-shadow:none;animation:none;box-sizing:border-box;
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5>.tipw:has(.tip0){
  display:block!important;
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5 .x593{
  position:static;float:right;
 }
 html body.duz593:not(.hud-pc) #panel[data-k02="inv"]>#pBody .inv5 #tip{
  clear:both;
 }
}
${read("./inventory-stage.css")}
</style>`+end);
}
