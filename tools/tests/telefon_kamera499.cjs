const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),f=fs.readFileSync(path.join(root,'src/js/cekirdek/03_engine.js'),'utf8');
const start=f.indexOf('function lens03'),end=f.indexOf('const _v3=',start);
for(const [ua,mob,tv,small,touch,expect] of [
 ['Android',true,false,true,5,true],['iPhone',true,false,true,5,true],
 ['iPad',true,false,true,5,false],['Macintosh',true,false,true,5,false],
 ['Android KulMahzeniTV',true,true,true,1,false],['Android',true,false,false,5,false],['Desktop',false,false,false,0,false]
]){
 const ctx={navigator:{userAgent:ua,maxTouchPoints:touch},MOBILE:mob,TV10:tv,MODE:'play',Z:{kind:'dungeon'},
  IN27:{on:false},SHIP176:{active:null},K21:{},REH96:{on:false},VP03:{w:900,h:400}};
 const out=vm.runInNewContext(f.slice(start,end)+`({old:wide03,view:lensForPlay499(gameView03(),${small}),portrait:(VP03.w=300,VP03.h=650,lensForPlay499(gameView03(),true)===tall03),ship:(SHIP176.active={},lensForPlay499(gameView03(),true)===null)})`,ctx);
 const length=o=>Math.hypot(o.h,o.back),angle=o=>Math.atan2(o.h,o.back);
 assert.ok(Math.abs(length(out.view)/length(out.old)-(expect?.85*1.14:1))<1e-10);
 assert.ok(Math.abs(angle(out.view)/angle(out.old)-(expect?.9:1))<1e-10);
 assert.ok(out.portrait&&out.ship);
}
console.log('PASS phone range .85×1.14 / pitch .90, tablet, TV, portrait and cinematics unchanged');
