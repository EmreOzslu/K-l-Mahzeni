import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {ashSameVoteParty040,ashInstallVote040,patchPartyReadiness040} from './party-readiness.mjs';
const src=fs.readFileSync(process.argv[2]||'/tmp/ash-play1535/candidate.html','utf8');
function part(a,b){const i=src.indexOf('function '+a+'('),j=src.indexOf('function '+b+'(',i+1);assert(i>=0&&j>i,a);return src.slice(i,j);}
const native=part('rcStart','rcShow')+part('rcAnswer','rcTick')+part('peerGone','renderPanelIf').replace(/function netLeave.*\n/,'');
function fixture(host=true){
 const sent=[],moves=[],notes=[],peers=[{pid:host?1:0,open:true}];
 const ctx=vm.createContext({NET:{on:true,host,pid:host?0:1,remote:{},peers},P:{name:host?'Şövalye':'Cadı'},Math,
 performance:{now:()=>1000},T16:a=>a, bcast:m=>sent.push(m),sendP:(p,m)=>sent.push(m),msg:m=>notes.push(m),
 '$':()=>({classList:{add(){}}}),esc:x=>x,sfx(){},rcShow(){},rcTick(){},onPeerOpen(){},renderPanelIf(){},dropRemote(){},
 netLeave(){ctx.NET.peers=[];ctx.NET.on=false;},enterFloor:(f,s)=>moves.push([f,s]),goTown:()=>moves.push('town')});
 vm.runInContext(native+'\n'+ashSameVoteParty040.toString()+'\n'+ashInstallVote040.toString()+'\nashInstallVote040();',ctx);
 return {c:ctx,peers,sent,moves,notes};
}
const a=fixture(),b=fixture(false);
a.c.rcStart(2,1313);const invite=a.sent[0];b.c.rcRecv(b.peers[0],invite);
assert.equal(a.moves.length,0);assert.equal(b.moves.length,0);
assert.equal(b.c.NET.rc.f,2);
a.c.rcRecv(a.peers[0],{k:'rcr',id:invite.id,i:1,ok:1});
a.c.rcRecv(a.peers[0],{k:'rcr',id:invite.id,i:1,ok:1});
assert.deepEqual(a.moves,[[2,1313]]);assert.equal(a.sent.filter(m=>m.k==='rcg').length,1);
b.c.rcRecv(b.peers[0],a.sent.find(m=>m.k==='rcg'));assert.equal(b.c.NET.rc,null);
const d=fixture();d.c.rcStart(2,24);const old=d.c.NET.rc.id;d.c.peerGone(d.peers[0]);
d.c.rcRecv({pid:1},{k:'rcr',id:old,i:1,ok:1});assert.equal(d.moves.length,0);assert.equal(d.c.NET.rc,null);assert.equal(d.sent.filter(m=>m.k==='rcx').length,1);
const e=fixture(false);e.c.rcRecv(e.peers[0],invite);e.c.peerGone(e.peers[0]);
assert.equal(e.c.NET.rc,null);assert.equal(e.c.NET.on,false);assert.deepEqual(e.moves,[]);
const f=fixture();f.c.rcStart(2,27);const p={pid:2,open:true};f.c.NET.peers.push(p);f.c.onPeerOpen(p);
assert.equal(f.c.NET.rc,null);assert.equal(f.moves.length,0);
const g=fixture();g.c.rcStart(2,81);const id=g.c.NET.rc.id;g.c.NET.peers=[{pid:1,open:true}];
g.c.rcRecv(g.c.NET.peers[0],{k:'rcr',id,i:1,ok:1});assert.equal(g.c.NET.rc,null);assert.equal(g.moves.length,0);
const w=fixture();w.c.rcStart(2,79);w.c.netLeave();assert.equal(w.c.NET.rc,null);assert.equal(w.c.NET.on,false);
assert.match(patchPartyReadiness040(src),/ashInstallVote040\(\);\n\}\)\(\);/);
console.log('PASS native vote with deterministic transport stubs: normal consent once, stale duplicate, member gone, leader gone, join, replaced connection, voluntary leave');
