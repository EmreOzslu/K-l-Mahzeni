import fs from 'node:fs';

function verify(source,partySource){
 const assert=(v,m)=>{if(!v)throw Error(m);};
 class Node{
  constructor(tag){this.tag=tag;this.children=[];this.style={};this.dataset={};this.hidden=false;this.handlers={};this.attrs={};this.value='';this.textContent='';}
  setAttribute(k,v){this.attrs[k]=String(v);}
  getAttribute(k){return Object.hasOwn(this.attrs,k)?this.attrs[k]:null;}
  append(...c){for(const x of c)this.children.push(x);}
  prepend(...c){this.children.unshift(...c);}
  addEventListener(k,f){(this.handlers[k]??=[]).push(f);}
  fire(k,obj={}){for(const f of this.handlers[k]||[])f(obj);}
  replaceChildren(...c){this.children=c.flatMap(x=>x.tag==='fragment'?x.children:[x]);}
  get options(){return this.children;}
  contains(e){return this===e||this.children.some(c=>c.contains(e));}
  focus(){this.focused=true;}
  querySelector(s){return this.children.flatMap(x=>[x,x.querySelector(s)]).find(x=>x&&(s==='#nCode'?x.id==='nCode':s==='.ashPartyCue'?x.className==='sub ashPartyCue':x.attrs['data-net']===s.slice(10,-1)))||null}
 }
 class Ws{
  static opened=[];
  constructor(){this.readyState=1;this.bufferedAmount=0;this.events={};this.sent=[];Ws.opened.push(this);}
  addEventListener(k,f){this.events[k]=f;}
  send(s){this.sent.push(JSON.parse(s));}
  receive(m){this.events.message({currentTarget:this,data:JSON.stringify(m)});}
  close(code,reason){this.readyState=3;this.events.close?.({code,reason});}
 }
 const document=new Node('document'),window=new Node('window');
 document.body=new Node('body');document.body.classList={contains:()=>false};
 document.createElement=x=>new Node(x);document.createElementNS=(_,x)=>new Node(x);document.createDocumentFragment=()=>new Node('fragment');
 document.querySelector=()=>({content:'a'.repeat(40)});document.hidden=false;
 const nav={onLine:true};let now=100,tick,frame=[],partyCalls=0;
 const locate=(n,id)=>{if(n.id===id)return n;for(const c of n.children){const v=locate(c,id);if(v)return v;}};
 const g={network:{remote:{},peers:[]},c:{sovalye:{n:'Kül Şövalyesi'},cadi:{n:'Fırtına Cadısı'}},s:{maxHp:100},look(){return{};},source(){return {mt:[0,0,0,.2,0]};},
  get time(){return now;},raf:f=>{frame.push(f);return frame.length;},getTick:f=>{tick=f;return 3;},onParty:k=>{if(k==='net')partyCalls++;}};
 const run=new Function('document','window','navigator','WebSocket','g',
 'const URL=class{constructor(){this.protocol="https:";}},location={href:"https://game.test/"},performance={now:()=>g.time},requestAnimationFrame=g.raf,setInterval=g.getTick,clearInterval=()=>{},T16=(a,b)=>a;\n'+
 'let MODE="play",P={x:1,z:2,cls:"sovalye",name:"Test",lvl:4},Z={kind:"dungeon"};const NET=g.network,CLASSES=g.c,ST=g.s,XTICK=[],AshSync={source:g.source,within:()=>true,localFx(){}},zoneKey=()=>Z.kind,netLook=g.look,brorestDrop=(i,a)=>delete a[i],brorestReceive=(p,q,a)=>{a[q.i]=q;g.poses=(g.poses||0)+1;},brorestRender=()=>{},hubOpen26=g.onParty;let bcast=()=>{},netPS=()=>{};\n'+source+'\nreturn {town(){Z.kind="town";},dungeon(){Z.kind="dungeon";}};');
 const env=run(document,window,nav,Ws,g),push=()=>{const f=frame;frame=[];for(const x of f)x();};
 const id=n=>'00000000-0000-4000-a000-'+String(n).padStart(12,'0');
 const me=id(0),a={i:id(1),zone:'town',n:'Dorn',c:'sovalye',l:12},b={i:id(2),zone:'instance',n:'Kara',c:'cadi',l:9};
 const ws=Ws.opened[0],roster=locate(document.body,'kmBrorestRoster'),badge=locate(roster,'kmBrorestToggle'),list=locate(roster,'kmBrorestPlayers');
 const search=list.children[2].children[0],scope=list.children[2].children[1],party=list.children[2].children[2],result=list.children[4];
 const strings=n=>[n.textContent,...n.children.flatMap(strings)];
 ws.receive({k:'snapshot',i:me,rows:[a,b],poses:[]});tick();push();
 assert(ws.sent.at(-1)?.zone==='instance'&&!('x' in ws.sent.at(-1))&&!('z' in ws.sent.at(-1)),'dungeon position sent');
 assert(badge.attrs['aria-label'].includes('3 çevrimiçi'),'global total');
 assert(list.hidden,'default folded');badge.fire('click');assert(!list.hidden&&badge.attrs['aria-expanded']==='true','tap opens');
 assert(strings(result).includes('Dorn')&&strings(result).includes('Kara'),'cross-zone roster in dungeon');
 search.value='kara';search.fire('input');push();assert(strings(result).includes('Kara')&&!strings(result).includes('Dorn'),'search');
 search.value='';scope.value='town';scope.fire('change');push();assert(strings(result).includes('Dorn')&&!strings(result).includes('Kara'),'zone filters');
 party.fire('click');assert(partyCalls===1&&list.hidden,'explicit party shortcut');
 const pose={...a,x:1,z:2,s:3,release:'a'.repeat(40)};
 ws.receive({k:'pose',q:pose});assert(!g.poses,'avatars excluded in private dungeon');
 env.town();now+=130;tick();push();assert(ws.sent.at(-1).zone==='town'&&'x' in ws.sent.at(-1),'town state');
 ws.receive({k:'pose',q:{...pose,zone:'instance'}});assert(!g.poses,'instance pose refused');
 ws.receive({k:'pose',q:pose});assert(g.poses===1,'town pose accepted');
 ws.receive({k:'pose',q:{...pose,s:1}});assert(g.poses===1,'older animation pose refused');
 env.dungeon();ws.bufferedAmount=24000;now+=1;tick();assert(ws.sent.at(-1).zone==='instance'&&!('x' in ws.sent.at(-1)),'zone change prioritized');
 ws.bufferedAmount=0;
 ws.receive({k:'snapshot',i:me,rows:null,poses:[]});push();assert(badge.attrs['aria-label'].includes('3 çevrimiçi'),'bad snapshot ignored');
 ws.receive({k:'snapshot',i:me,rows:[a],poses:[]});push();assert(badge.attrs['aria-label'].includes('2 çevrimiçi'),'snapshot repairs roster');
 const crowd=Array.from({length:99},(_,i)=>({i:id(i+1),zone:'instance',n:'Gezgin '+i,c:'cadi',l:10}));
 ws.receive({k:'snapshot',i:me,rows:crowd,poses:[]});push();assert(badge.attrs['aria-label'].includes('100 çevrimiçi'),'100-row roster');
 nav.onLine=false;window.fire('offline');push();assert(badge.attrs['aria-label'].includes('İnternet yok'),'offline label');
 nav.onLine=true;window.fire('online');push();const next=Ws.opened.at(-1);
 assert(next!==ws,'reconnect triggered');next.receive({k:'snapshot',i:me,rows:[a],poses:[]});push();assert(badge.attrs['aria-label'].includes('2 çevrimiçi'),'reconnect verified');
 now+=270001;next.receive({k:'snapshot',i:me,rows:[a],poses:[]});tick();const renewed=Ws.opened.at(-1);assert(renewed!==next&&next.readyState===1,'lease handoff waits for snapshot');
 renewed.receive({k:'snapshot',i:me,rows:[a],poses:[]});push();assert(next.readyState===3&&badge.attrs['aria-label'].includes('2 çevrimiçi'),'lease switch verified without blank roster');
 badge.fire('click');let stopped=false;roster.fire('keydown',{key:'Escape',preventDefault(){},stopPropagation(){stopped=true;}});
 assert(list.hidden&&stopped&&badge.focused,'escape closes and restores focus');
 const pb=new Node('body'),input=new Node('input'),join=new Node('button'),share=new Node('button');
 input.id='nCode';join.attrs['data-net']='rjoin';share.attrs['data-net']='rshare';pb.append(input,join,share);
 const fp=new Function('document','navigator','panel','net','netui','let bindNet=()=>{};const PANEL="net",NET=net,NETUI=netui,$=()=>panel,T16=(a,b)=>a;'+partySource+'\nreturn bindNet;');
 fp(document,nav,pb,{on:true,peers:[{open:true,ch:{readyState:'open'}}]},{busy:false})();
 assert(pb.children[0].textContent.includes('2 oyuncu')&&join.disabled&&share.hidden,'party status and unsupported share');
 input.value='d2f7k';input.fire('input');assert(input.value==='D2F7K'&&!join.disabled,'room code normalization');
}

verify(fs.readFileSync(new URL('./brorest-game.js',import.meta.url),'utf8'),fs.readFileSync(new URL('./party-quality.js',import.meta.url),'utf8'));
console.log('Brorest HUD, global roster, instance isolation, party UI and reconnect checks passed.');
