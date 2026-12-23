#!/usr/bin/env python3
"""865 · Kemik Mahkemesi kabul testi. Kullanım: mahkeme865_web.py index.html çıktı --mod=kare|kural|yer [--sinif=] [--prm=lang=en] [--masa] [--log]
Kurulum (tarayıcı, sanal saat, kare alma) sabah830_web.py'den gelir."""
import os,sys
B=os.path.dirname(os.path.abspath(__file__));K=open(B+'/sabah830_web.py').read();i=K.index('    exec(compile(open(');j=K.index('\n',i)
SAHNE_KOD=r'''
MOD=A('mod','kare')
import atexit;atexit.register(lambda:print('JSH',json.dumps(js[:6],ensure_ascii=False)[:3000],flush=True))
HAZ="""(()=>{const r=MAH865.K().r,L=P.load;P.load=%s;P.mah865={r:Object.assign(MAH865.yeni(),{n:86,c:{[P.load[1]]:41,[P.load[2]]:17,[P.load[3]]:6},t:{archer:[31,'fire'],zombie:[22,'phys'],caster:[14,'cold'],hound:[9,'fire']},e:{phys:26,fire:48,cold:12,light:0},uz:58,yk:12,pu:3,ik:7,ta:2,ya:23,zn:6,mn:.12,y:{t:'brute',n:'Kabuklu Velda',f:5,g:210,e:'fire'}}),ara:9,no:%d};calcStats();return 1})()"""
def hazirla(no=1): ev(HAZ%(json.dumps(LOAD),no))
SK="const sk=(n,ciz)=>{for(let i=0;i<n;i++){if(!P.dead&&MAH865.S.J)P.hp=ST.maxHp;if(MAH865.S.J&&!MAH865.S.J.acik&&BOON_OPEN){window.__acan=(document.querySelector('#rcO')?.innerText||'').slice(0,60)||'boş';BOON_OPEN=false;}adim(1);if(SAH866.S.raf){CAM7.zone=Z;CAM7.z+=(-1.5-CAM7.z)*.1;SAH866.kare(.033);}}};"
def bas(s):
    v=fn("const b=document.querySelector('#rcO %s');if(!b)return 'YOK '+(document.querySelector('#rcO')?.innerText||'').slice(0,60);const a0=MAH865.S.J&&MAH865.S.J.adim;__vt+=400;b.click();return 'ok '+a0+'>'+(MAH865.S.J&&MAH865.S.J.adim)+' → '+(document.querySelector('#rcO')?.innerText||'').slice(0,50).replace(/\\n/g,' | ')"%s);print('BAS',s,v,flush=True);return v
def dur(): return json.loads(fn("const m=P.mah865||{};return JSON.stringify({ban:m.ban||null,ar:m.ar||null,ara:m.ara,no:m.no,n:m.r&&m.r.n,haz:MAH865.S.J&&MAH865.S.J.haz||0,bit:MAH865.S.J&&MAH865.S.J.bit||0,sah:!!SAH866.S.J,cds:P.cds,bo:BOON_OPEN,rc:(document.querySelector('#rcO')||{}).className||'',W:MAH865.S.J&&MAH865.S.J.W.map(w=>[w.n,w.s,w.yalan,w.k])})"))
def oda():
    """yakını boşalt, üç ölü say, odadan odaya gezip mahkemenin kurulduğu yeri bul"""
    return fn(SK+"__tohum(5);sk(3);MAH865.S.kk=3;MAH865.S.tot=60;for(const r of Z.rooms.slice(1)){if(r===Z.exitRoom)continue;const q=freeSpot(Z,(r.cx??(r.x+r.w/2|0))+.5,(r.cy??(r.y+r.h/2|0))+1.5);git(q.x,q.z);for(const e of Z.enemies.slice())if(Math.hypot(e.x-q.x,e.z-q.z)<17){e.dead=9;e.rig.root.visible=false;}document.querySelectorAll('.xdoor').forEach(x=>x.remove());modalClose();BOON_OPEN=false;sk(2);MAH865.S.sus=1.7;sk(14);if(SAH866.S.J)return [Z.rooms.indexOf(r),r.w,r.h];}return null")
def bekle_kur():
    print('ODA',oda(),flush=True)
    for _ in range(14):
        d=dur()
        if d['haz']: return d
        if not d['sah']: break
        fn(SK+"for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<22){e.dead=9;e.rig.root.visible=false;}HS=SLOW=0;P.hp=ST.maxHp;sk(20);return 1")
    d=dur()
    if not d['haz']: print('KAYIP',fn("return JSON.stringify([P.dead,P.hp,Z.kind,Z.floor,Z.seed,Z.name,P.x,P.z,MAH865.S.J&&[MAH865.S.J.bit,MAH865.S.J.s,MAH865.S.J.z===Z,MAH865.S.J.x,MAH865.S.J.zz],MAH865.S.t,SAH866.S.c,SAH866.S.k,SAH866.S.kuy.length,!!SAH866.S.J,BOON_OPEN,PANEL,window.__acan||''])"),flush=True)
    return d
def tikla_it(): fn("for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<22){e.dead=9;e.rig.root.visible=false;}const it=MAH865.S.J.it;git(it.x,it.z);return 1");fn(SK+"sk(25);return 1");fn("MAH865.S.J.it.act();return 1");print('ACT',fn("return [MAH865.S.J.haz,BOON_OPEN,(document.querySelector('#rcO')?.innerText||'').slice(0,60)]"),flush=True)
if MOD=='kare':
    kat=katlar[0];hazirla();ev(f"enterFloor({kat},{A('tohum','11')});1")
    pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}\")&&"+W,timeout=120000);pg.wait_for_timeout(600);dondur();ev("tam();1")
    F=[];print('ODA',oda(),flush=True)
    for i in range(6): F.append((f'yuksel {i}',kare()));fn(SK+"sk(14);return 1")
    print('NEDEN',fn("return JSON.stringify({u:MAH865.uygun(Z),s:MAH865.sirasi(),t:MAH865.S.t,kk:MAH865.S.kk,tot:MAH865.S.tot,sus:MAH865.S.sus,el:Z.el713,ds:!!Z.ds767,L:P.load,yer:SAH866.yer(Z),W:!!MAH865.tanikSec(MAH865.K().r)})"),flush=True)
    for _ in range(6):
        if dur()['haz']: break
        fn(SK+"P.hp=ST.maxHp;sk(20);return 1")
    d=dur();ok('mahkeme kuruldu',bool(d['haz']),json.dumps(d,ensure_ascii=False)[:900]);levha('yuksel',F)
    if not d['haz']: b.close();sys.exit(1)
    print('BİLGİ',fn("render();const S=SAH866.S,g=S.g,m=g.children[0],V=new THREE.Vector3(0,1,-2).applyMatrix4(g.matrixWorld);const w=V.toArray();V.project(camera);let par=[];for(let q=g;q;q=q.parent)par.push([q.type,q.visible,q.matrixAutoUpdate]);const pr=renderer.properties.get(m.material);return JSON.stringify({J:[S.J.x,S.J.zz,S.J.ol],P:[P.x,P.z],h:S.h,mw:Array.from(m.matrixWorld.elements).slice(12),w,ndc:V.toArray(),cam:camera.position.toArray(),par,k:S.m.uniforms.k.value,c:S.m.uniforms.c.value,lay:m.layers.mask,cl:camera.layers.mask,prog:!!(pr&&pr.currentProgram),diag:pr&&pr.currentProgram&&pr.currentProgram.diagnostics||null,n:m.geometry.attributes.position.count,ix:m.geometry.index.count,L:S.L.map(f=>{let a=0,b=0;f.g.traverse(q=>{if(q.isMesh){a++;if(q.layers.mask&1&&q.visible)b++;}});return[a,b]})})"),flush=True)
    print('BİLGİ',fn("render();const i=renderer.info;const a=i.render.calls,b=i.render.triangles;SAH866.S.g.visible=false;render();const c=i.render.calls,e=i.render.triangles;SAH866.S.g.visible=true;return JSON.stringify({cagri:a,mahkeme:a-c,ucgen:b-e,L:SAH866.S.L.map(f=>[f.e.t,f.bo,f.boy])})"),flush=True)
    tikla_it();fn(SK+"sk(20);return 1");tek('1_yargic')
    for i in range(3): bas('[data-n]');fn(SK+"sk(30);return 1");tek(f'2_tanik{i+1}')
    for _ in range(3):
        if fn("return !!document.querySelector('#rcO [data-s]')"): break
        bas('[data-n]')
    fn(SK+"sk(20);return 1");tek('3_savunma')
    bas('[data-s="1"]');fn(SK+"sk(10);return 1");tek('4_yalanci')
    y=[i for i,w in enumerate(dur()['W']) if w[2]][0];bas(f'[data-w="{y}"]');G=[]
    for i in range(6): fn(SK+"sk(6);return 1");G.append((f'huk {i}',kare()))
    levha('5_hukum',G);bas('[data-n]');fn(SK+"sk(16);return 1");tek('6_cikis');fn(SK+"sk(70);return 1");tek('7_muhur')
    d=dur();ok('sahne kalktı',not d['sah'],str(d['ban']));ok('mühür basılı',bool(d['ban']) and d['ban']['yari']>0)
if MOD=='kural':
    def tur(kat,tohum,no=1):  # yer yoksa çağıran başka tohum dener
        hazirla(no);ev(f"enterFloor({kat},{tohum});1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}&&Z.seed==={tohum}\")&&"+W,timeout=120000);pg.wait_for_timeout(500);dondur();ev("tam();1");d=bekle_kur()
        return d
    def gec():
        tikla_it()
        for i in range(6):
            if fn("return !!document.querySelector('#rcO [data-s]')"): break
            bas('[data-n]')
    LV0=int(A('sv','30'));K1=LOAD[1];K2=LOAD[2]
    # 1 kayıt: gerçek beceri ve öldürme sayılıyor
    kat_git(4,3);fn("P.mah865=null;P.load=%s;tam();genis();git(orta[0],orta[1]);return 1"%json.dumps(LOAD))
    fn(SK+"for(let i=0;i<3;i++){tam();P.mp=ST.maxMp;const e=dogur('zombie',1.4,.4,{ag:i>0});useSkill(1);sk(20);if(!e.dead){e.hp=1;dealHit(e,skillInst(P.load[1]),9);}}tam();useSkill(0);sk(10);P.fl=[3,3];P.hp=ST.maxHp*.5;sk(8);flask(0);sk(12);doRoll();sk(9);return 1")
    r=json.loads(fn("return JSON.stringify(MAH865.K().r)"));print('KAYIT',r)
    ok('beceri sayılıyor',r['c'].get(K1,0)>=2,str(r['c']));ok('temel saldırı sayılmıyor',LOAD[0] not in r['c']);ok('ölüler sayılıyor',r['n']>=3 and r['t'].get('zombie',[0])[0]>=3);ok('iksir ve takla',r['ik']==1 and r['ta']>=1,str([r['ik'],r['ta']]))
    coz()
    # 2 boyun eğme
    d=tur(6,21);ok('kuruldu 6',bool(d['haz']),str(d.get('W')));
    if not d['haz']: b.close();sys.exit(1)
    ok('tek yalancı',sum(1 for w in d['W'] if w[2])==1);ok('üç ayrı konu',len({w[3] for w in d['W']})==3)
    gec();bas('[data-s="0"]');d=dur();ok('boyun: mühür',d['ban'] and d['ban']['k']==[K1] and d['ban']['kat']==6,str(d['ban']));bas('[data-n]');fn(SK+"sk(12);return 1")
    ok('beceri atılamıyor',fn("tam();P.mah865&&0;"+SK+"sk(9);P.mp=ST.maxMp;const a=useSkill(1);return a")in(False,None));ok('ikinci beceri atılıyor',fn(SK+"P.busy=0;P.mp=ST.maxMp;const a=useSkill(2);sk(5);return a") is True)
    ok('düğmede kemik',fn("return !!document.querySelector('#s1.muh865 .mu865')&&!document.querySelector('#s2.muh865')"))
    coz();ev("enterFloor(6,22);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.seed===22\")&&"+W,timeout=120000);pg.wait_for_timeout(500);dondur();fn(SK+"sk(20);return 1");d=dur();ok('aynı kata dönünce sürüyor',bool(d['ban']) and d['cds'].get(K1,0)>50,str(d['ban']))
    coz();ev("enterFloor(7,23);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===7\")&&"+W,timeout=120000);pg.wait_for_timeout(500);dondur();fn(SK+"sk(90);return 1");d=dur();ok('sonraki katta kalktı, ödül var',not d['ban'] and d['ar'] and d['ar']['k']==K1 and d['cds'].get(K1,0)<1,str([d['ban'],d['ar'],d['cds']]))
    ok('%30 sert',fn("tam();const s=skillInst(P.load[1]);const C={m:1};const e=dogur('zombie',2,0,{don:1});ON.emit('preHit',e,s,C);return C.m")>=1.29);coz()
    # 3 yanlış ad
    d=tur(8,31)
    for s_ in (32,33,34):
        if d['haz']: break
        coz();d=tur(8,s_)
    ok('kuruldu 8',bool(d['haz']));gec();bas('[data-s="1"]');w=[i for i,x in enumerate(d['W']) if not x[2]][0];bas(f'[data-w="{w}"]');d=dur();ok('yanlış: iki mühür',d['ban'] and d['ban']['k']==[K1,K2],str(d['ban']));bas('[data-n]');coz()
    # 4 doğru ad: yarıda biter
    d=tur(9,41)
    for s_ in (42,43,44,45,46):
        if d['haz']: break
        coz();d=tur(9,s_)
    ok('kuruldu 9',bool(d['haz']));gec();bas('[data-s="1"]');w=[i for i,x in enumerate(d['W']) if x[2]][0];bas(f'[data-w="{w}"]');d=dur();ok('doğru: yarım ceza',d['ban'] and d['ban'].get('yari',0)>=6,str(d['ban']));y0=fn("return Z.ground.filter(o=>o.it&&o.it.rar===2).length+P.inv.filter(i=>i&&i.rar===2).length");bas('[data-n]');fn(SK+"sk(30);return 1");y1=fn("return Z.ground.filter(o=>o.it&&o.it.rar===2).length+P.inv.filter(i=>i&&i.rar===2).length");ok('yalancı eşya bıraktı',y1>y0,str([y0,y1]))
    fn(SK+"const n=(P.mah865.ban||{}).yari||0;let i=0;for(const e of Z.enemies.slice()){if(i>=n)break;if(e.dead||e.ally)continue;e.hp=1;e.shieldT=0;killEnemy(e);i++;}sk(20);return 1");d=dur();ok('yarıda kalktı',not d['ban'],str(d['ban']));coz()
    # 5 yargıçla dövüş
    d=tur(11,51)
    for s_ in (52,55,56,57,58):
        if d['haz']: break
        coz();d=tur(11,s_)
    ok('kuruldu 11',bool(d['haz']));gec();bas('[data-s="2"]');bas('[data-n]');fn(SK+"sk(20);return 1");ok('yargıç indi',fn("return !!Z.enemies.find(e=>e.yar865&&!e.dead)"),str(fn("const e=Z.enemies.find(e=>e.yar865);return e&&[e.name,Math.round(e.hp)]")));tek('yargic_dovus')
    fn(SK+"const e=Z.enemies.find(e=>e.yar865);e.shieldT=0;e.hp=1;killEnemy(e);sk(40);return 1");d=dur();ok('yargıç düşünce mühür kırıldı',not d['ban'],str(d['ban']));coz()
    # 6 gıyap
    d=tur(12,61)
    for s_ in (62,63,64):
        if d['haz']: break
        coz();d=tur(12,s_)
    ok('kuruldu 12',bool(d['haz']));
    fn("const z=Z;window.__z865=z;switchZone(TOWN,{x:30,z:26});return 1") if fn("return typeof TOWN!=='undefined'") else None
    if fn("return !!window.__z865"):
        fn(SK+"sk(8);const a=!SAH866.S.J;const J=MAH865.S.J;switchZone(__z865,{x:J.x,z:J.zz+2});return a");fn(SK+"sk(75);return 1");d=dur();ok('kasabadan dönünce mahkeme yerinde',bool(d['haz'] and d['sah']))
    fn(SK+"const J=MAH865.S.J;let en=null,b=99;for(const r of Z.rooms){const x=(r.cx??r.x)+.5,z=(r.cy??r.y)+.5,q=Math.hypot(x-J.x,z-J.zz);if(q>20&&q<b){b=q;en=[x,z];}}git(en[0],en[1]);sk(12);return 1");d=dur();ok('gıyabında hüküm',d['ban'] and d['ban']['k']==[K1] and not d['ban'].get('odul'),str(d['ban']));coz()
    # 7 olmaması gereken yerler
    for kat in (5,10,2):
        d=tur(kat,71+kat);ok(f'{kat}. katta mahkeme yok',not d['haz'] and not d['sah']);coz()
    hazirla();fn("P.mah865.r.n=20;return 1");ev("enterFloor(13,77);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===13\")&&"+W,timeout=120000);pg.wait_for_timeout(500);dondur();oda();ok('az ölüyle mahkeme yok',not dur()['sah']);coz()
    # 8 kayıt
    fn("MAH865.muhurle({k:[P.load[1]],odul:1});save();return 1");ok('kayda yazıldı',fn("const q=JSON.parse(localStorage.getItem(SAVEK)||'{}');return !!(q.mah865&&q.mah865.ban)"))
    # 9 tanık denetimi: 400 rastgele kayıtta tek yalan, yalan kayıtla çelişir
    print('TANIK',fn("let h=0,bos=0;const R=(a,b)=>a+Math.random()*(b-a)|0;for(let i=0;i<400;i++){const r=MAH865.yeni();r.n=R(45,300);const T=['zombie','archer','caster','brute'];let k=r.n;for(const t of T){const v=R(1,k/2+2);r.t[t]=[v,'fire'];k-=v;}let q=r.n;for(const e of ['fire','cold','phys']){const v=R(0,q);r.e[e]=v;q-=v;}r.uz=R(0,r.n);r.yk=r.n-r.uz;r.pu=R(0,r.n*.5);r.ik=R(0,12);r.ta=R(0,40);r.ya=R(0,60);r.zn=R(1,9);r.mn=Math.random();const W=MAH865.tanikSec(r);if(!W){bos++;continue;}if(W.filter(w=>w.yalan).length!==1||new Set(W.map(w=>w.k)).size!==3)h++;}return JSON.stringify({hata:h,bos})"))
js[:]=[q for q in js if 'offerBoons' not in q] if MOD=='kural' else js
if MOD=='yer':
    n=v=0
    for kat in katlar:
        for t in (3,17,29):
            ev(f"enterFloor({kat},{t});1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}&&Z.seed==={t}\")&&"+W,timeout=120000);pg.wait_for_timeout(1300)
            dondur();q=json.loads(fn("let n=0,ok=0,kk=0,mx=0;for(const r of Z.rooms.slice(1)){if(r===Z.exitRoom)continue;const q=freeSpot(Z,(r.cx??(r.x+r.w/2|0))+.5,(r.cy??(r.y+r.h/2|0))+1.5);P.x=q.x;P.z=q.z;const t=performance.now0(),y=SAH866.yer(Z);mx=Math.max(mx,performance.now0()-t);n++;if(y){ok++;if(y.o<1)kk++;}}return JSON.stringify([ok,n,kk,+mx.toFixed(1)])"));coz();n+=1;v+=q[0]>=2;print('YER',kat,t,q,flush=True)
    print('YER ORAN',v,n);ok('katların %85inde en az iki oda uygun',v>=n*.85)
'''
K=K[:i]+'    exec(compile(SAHNE_KOD,"mahkeme865","exec"))'+K[j:]
sys.argv[0]=os.path.join(B,'sabah830_web.py')
exec(compile(K.replace("'lang=tr'","'lang=tr'").replace('?lang=tr{','?lang={A("dil","tr")}{').replace("lang:'tr'","lang:'%DIL%'").replace("replace('%Q%',Q)","replace('%Q%',Q).replace('%DIL%',A('dil','tr'))").replace("print('sabah830:'","print('mahkeme865:'"),B+'/sabah830_web.py','exec'),{'SAHNE_KOD':SAHNE_KOD,'__name__':'__main__','__file__':B+'/sabah830_web.py'})
