// 485 · açık bölüm sınırı (1–100. kat): kat kapısı, patron katından iniş, kuyu/harita/uber, Kafes Asansör, banner/msg, SET.bolum485=false. node tools/tests/bolum485.cjs
const fs=require('fs'),vm=require('vm'),path=require('path');const R=process.cwd();
const ctx={console,Math,JSON,Number,String,Array,Object};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(`var SET={},MSG=[],BAN=[],LOG=[],XTICK=[],KILL=[],NPCK=null,P={inv:[],maxFloor:120,acts:2},Z=null,TOWN={kind:'town'};
var PRE=[];var ON={add(k,f){if(k==='kill')KILL.push(f);if(k==='preFloor')PRE.push(f);},has(k){return k==='preFloor'&&PRE.length>0;},first(k,a,b){for(const f of PRE){const r=f(a,b);if(r!==undefined)return r;}}};var TIMERS=[];function after(t,f){TIMERS.push(f);}
function msg(t){MSG.push(t);}function banner(t,s){BAN.push([t,s]);}function sfx(){}function esc(s){return String(s);}
function T16(a){return a;}
const ACTS=[{n:'A0'},{n:'A1'},{n:'A2'},{n:'A3'},{n:'A4'}];const FLOORS_PER_ACT=50,MAXFLOOR=250;
function realFloor(z){return z&&z.kind==='dungeon'&&!z.kuyu;}
function inDungeon(){return Z&&Z.kind==='dungeon';}
function enterFloor(f){LOG.push('floor:'+f);Z={kind:'dungeon',floor:f,ff:f-Math.floor((f-1)/50)*50,act:Math.floor((f-1)/50)};}
{const _e=enterFloor;enterFloor=function(f,seed){let a=arguments;if(ON.has('preFloor')){const g=ON.first('preFloor',f,seed);if(g!==undefined&&g!==f){a=[].slice.call(arguments);a[0]=f=g;}}return _e.apply(this,a);};}// 261'in kancası
function descend(){enterFloor(Z.floor+1);}
function goTown(){LOG.push('town');Z=TOWN;}
function enterKuyu(d){LOG.push('kuyu:'+d);}function kuyuOpen(){return true;}
function enterUber12(){LOG.push('uber');}function openMap(ws){LOG.push('map');}
var XP={kuyu:{html(){return 'KUYU-ESKI';}}};
function npcHTML(){if(NPCK==='device')return 'DEV-ESKI';if(NPCK!=='wp')return 'X';let h='<div class="sub">kp</div>';
 ACTS.forEach((A,ai)=>{const open=ai===0||P.acts>=ai;h+='<div class="wpa'+(open?'':' lk')+'"><div class="wph"><b>'+(ai+1)+'. '+A.n+'</b><small>s</small><i></i></div><div class="wpl">';
  for(const ff of [1,25,50]){const f=ai*50+ff;h+='<button class="wpn"'+(open?' data-wp="'+f+'"':' disabled')+'></button>';}h+='</div></div>';});return h;}`,ctx);
vm.runInContext(fs.readFileSync(path.join(R,'src/js/x/485_bolum1.js'),'utf8'),ctx,{filename:'485_bolum1.js'});
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('HATA',m);}};const E=s=>vm.runInContext(s,ctx);
ok(E('BOL485.ok')===0,'kurulum ilk kareye kadar beklemeli');E('XTICK.forEach(f=>f(0))');ok(E('BOL485.ok')===1,'kurulum');E('XTICK.forEach(f=>f(0))');
E('enterFloor(37)');ok(E('Z.floor')===37,'1. bölüm katı açık');
E('enterFloor(50)');ok(E('Z.floor')===50,'50. kat patronu açık');
E('enterFloor(50);descend()');ok(E('Z.floor')===51,'50 → 51: 2. bölüm açık');E('enterFloor(100)');ok(E('Z.floor')===100,'100. kat patronu açık');
E('LOG.length=0;enterFloor(101)');ok(E('Z.floor')===99,'101 → 99 kapı: '+E('Z.floor'));ok(/Çok yakında.*3\. bölüm/.test(E('MSG[MSG.length-1]')),'çok yakında mesajı');
E('enterFloor(220)');ok(E('Z.floor')===99,'eski kayıt derin kat → 99');
E('enterFloor(100);descend()');ok(E('Z===TOWN'),'son patron katından iniş kasabaya');ok(!E('LOG').includes('floor:101'),'101 hiç kurulmadı');
E('enterFloor(12);descend()');ok(E('Z.floor')===13,'normal iniş bozulmadı');
E('LOG.length=0;enterKuyu(3);enterUber12()');ok(E('LOG.length')===0,'kuyu/uber kapalı');ok(E('kuyuOpen()')===false,'kuyuOpen kapalı');
ok(/Çok yakında/.test(E('XP.kuyu.html()')),'kuyu paneli');
E('var WS={kind:"waystone"};openMap(WS)');ok(E('P.inv.indexOf(WS)')>=0&&!E('LOG').includes('map'),'harita taşı geri verildi');
E('NPCK="device"');ok(/Harita Cihazı/.test(E('npcHTML()')),'cihaz paneli');
E('NPCK="wp"');const h=E('npcHTML()');ok((h.match(/data-wp=/g)||[]).length===6,'ilk iki bölge düğmeleri: '+(h.match(/data-wp=/g)||[]).length);ok((h.match(/soon485/g)||[]).length===3,'3 bölge çok yakında');ok(h.split('<div class="wpa').length===6,'bölge sayısı korundu');
E('enterFloor(25);banner("Yeni bölüm açıldı","x")');ok(E('BAN[BAN.length-1][0]')==='Yeni bölüm açıldı','25. kat muhafızı 2. bölümü açar');
E('enterFloor(75);banner("Yeni bölüm açıldı","x")');ok(E('BAN[BAN.length-1][1]')==='3. bölüm çok yakında','75. kat muhafız bannerı');
E('msg("Sıradaki bölge: <b>A1</b>")');ok(/çok yakında/.test(E('MSG[MSG.length-1]')),'sıradaki bölge mesajı');
E('Z={kind:"dungeon",act:0,ff:50,floor:50};TIMERS.length=0;KILL.forEach(f=>f({boss:1}));TIMERS.forEach(f=>f())');ok(/1\. Bölüm tamamlandı/.test(E('BAN[BAN.length-1][0]')),'bölüm sonu bannerı');ok(/2\. bölüm açıldı/.test(E('BAN[BAN.length-1][1]')),'sonraki bölüm açıldı yazısı');
E('Z={kind:"dungeon",act:1,ff:50,floor:100};TIMERS.length=0;KILL.forEach(f=>f({boss:1}));TIMERS.forEach(f=>f())');ok(/2\. Bölüm tamamlandı/.test(E('BAN[BAN.length-1][0]'))&&/3\. bölüm çok yakında/.test(E('BAN[BAN.length-1][1]')),'2. bölüm sonu');
ok(E('P.maxFloor')===120&&E('P.acts')===2,'kayıt alanlarına dokunulmadı');
// kapatma
E('SET.bolum485=false;LOG.length=0;enterFloor(120);enterKuyu(4)');ok(E('Z.floor')===120&&E('LOG').includes('kuyu:4'),'SET.bolum485=false hepsini açar');
ok(E('kuyuOpen()')===true&&E('XP.kuyu.html()')==='KUYU-ESKI','kapalıyken eski paneller');
E('NPCK="wp"');ok((E('npcHTML()').match(/data-wp=/g)||[]).length===9,'kapalıyken asansör eski hâli');
console.log(bad?`bolum485: ${bad} hata`:'bolum485: hata 0');process.exit(bad?1:0);
