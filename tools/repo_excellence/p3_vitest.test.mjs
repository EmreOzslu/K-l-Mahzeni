// R200/82/84: actual runtime-independent functions, no I/O or live player state.
import {describe,it,expect} from 'vitest';
import {week1055,score1055,law1055,Weekly1055Error} from '../../ops/cloudflare/account/weekly1055.mjs';
const DAY=86400000, MAX=8640000000000000;
function reject(fn,code){
 try{fn();}catch(e){expect(e).toBeInstanceOf(Weekly1055Error);expect(e.code).toBe(code);return;}
 throw Error('Invalid input was accepted: '+code);
}
describe('weekly rule pure functions',()=>{
 it('maps exact UTC Monday boundaries, including epoch and Date-range edge',()=>{
   expect(week1055(0)).toBe(0);
   for(const [day,week] of [[3,0],[4,1],[10,1],[11,2],[17,2],[18,3],[24,3],[25,4]]){
    expect(week1055(day*DAY)).toBe(week);
    expect(week1055(day*DAY+DAY-1)).toBe(week);
   }
   const monday=Date.UTC(2026,11,21);
   expect(week1055(monday-1)).toBe(2972);
   expect(week1055(monday)).toBe(2973);
   expect(week1055(monday+7*DAY-1)).toBe(2973);
   expect(week1055(monday+7*DAY)).toBe(2974);
   expect(week1055(MAX)).toBe(14285714);
 });
 it('rejects invalid dates rather than silently coercing or overflowing',()=>{
  for(const invalid of [-1,MAX+1,0.1,NaN,Infinity,-Infinity,null,undefined,'0',{},[]])
    reject(()=>week1055(invalid),'time_invalid');
 });
 it('uses exact floor and capped kill values independently of elapsed time on incomplete runs',()=>{
   for(const [f,k,p] of [[0,0,0],[0,1,2],[0,299,598],[0,300,600],[0,301,600],[0,600,600],[1,0,1000],[1,10,1020],[1,600,1600],[2,299,2598],[2,300,2600]]){
    for(const sec of [0,1,44,45,899,900,901,14400])expect(score1055(f,sec,k)).toBe(p);
   }
 });
 it('grants time bonus only for all 3 floors; exact 45s, 900s and kill cap edges',()=>{
  for(const [seconds,kills,points] of [[45,0,3855],[45,300,4455],[46,300,4454],[899,0,3001],[899,299,3599],[900,0,3000],[900,300,3600],[901,300,3600],[14400,600,3600]])
    expect(score1055(3,seconds,kills)).toBe(points);
 });
 it('rejects every out-of-domain axis and 3-floor early completion',()=>{
   for(const invalid of [-1,4,0.1,NaN,Infinity,null,undefined,'3',{},[]])reject(()=>score1055(invalid,60,2),'invalid_score');
   for(const invalid of [-1,14401,0.1,NaN,Infinity,null,undefined,'60',{},[]])reject(()=>score1055(2,invalid,2),'invalid_score');
   for(const invalid of [-1,601,0.1,NaN,Infinity,null,undefined,'2',{},[]])reject(()=>score1055(2,60,invalid),'invalid_score');
   for(const seconds of [0,1,44])reject(()=>score1055(3,seconds,10),'invalid_score');
 });
 it('keeps deterministic challenge golden values and bounded distinct curse/seed shape',()=>{
  expect(law1055(0)).toEqual({w:0,l:['hizli','kalabalik'],kat:[5,4,26],seed:[677373,9120746,35417387]});
  expect(law1055(3000)).toEqual({w:3000,l:['uyanik','av'],kat:[14,14,34],seed:[72120390,14896419,2381621]});
  expect(law1055(2973)).toEqual({w:2973,l:['av','tas'],kat:[19,19,37],seed:[15410954,82481982,83380871]});
  for(const w of [0,1,2973,3000,14285714]){
   const value=law1055(w);expect(law1055(w)).toEqual(value);expect(value.w).toBe(w);
   expect(new Set(value.l).size).toBe(2);expect(value.kat).toHaveLength(3);
   expect(value.kat.slice(0,2).every(x=>Number.isInteger(x)&&x>=4&&x<=21)).toBe(true);
   expect(value.kat[2]).toBeGreaterThanOrEqual(26);expect(value.kat[2]).toBeLessThanOrEqual(47);
   expect(value.seed).toHaveLength(3);expect(value.seed.every(x=>Number.isInteger(x)&&x>=1&&x<=1e8)).toBe(true);
  }
  for(const w of [-1,14285715,NaN,'0',null])reject(()=>law1055(w),'invalid_week');
 });
});
