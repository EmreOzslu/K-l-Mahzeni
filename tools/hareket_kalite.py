#!/usr/bin/env python3
"""Oynanış kahramanı: gerçek GLB ayak teması/hasar bağımsızlığı (Chromium, QA profili)."""
import argparse

import functools
import http.server
import json
import math
import os
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
IDS = 'sovalye bekci cadi rahip avci arbalet rahibe dansci'.split()

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

SIM = r"""(fps)=> {
 const r=P.rig,K=r.kg170,was=last,sp=r.root.position.clone(),yp=r.yaw.rotation.y,
     old={x:P.x,z:P.z,moving:P.moving,face:P.face,act:P.act,actT:P.actT,actSk:P.actSk,actDur:P.actDur,actStamp:P.actStamp,pend:P.pend},wasK=SET.motion180;
 const times=[],beforeTimes=[],dt=1/fps,base=performance.now();
 function step(i,mode){
  const j=i*dt,side=j>4?Math.PI/2:0,speed=j<.55?j*2.45:j<2.5?1.35:j<3.9?3.15:j<5.1?1.85:j<5.45?.7:0;
  last=base+i*dt*1000;P.moving=speed;P.face=side;
  P.x+=Math.sin(side)*speed*dt;P.z+=Math.cos(side)*speed*dt;r.root.position.set(P.x,0,P.z);
  r.yaw.rotation.y=side;
  animRig(r,dt,{spd:speed,act:null,actT:0,actDur:0,hurt:0,T:j});
  const at=performance.now();u170(r);const elapsed=performance.now()-at;
  if(i>Math.ceil(fps*.65))(mode?times:beforeTimes).push(elapsed);
  if(K.gp0)for(const [bone,position] of K.gp0)bone.position.copy(position);
  if(K.bones.some(b=>!Number.isFinite(b.b.quaternion.w)))throw Error('nonfinite bone');
 }
 function start(pass){K.motion180=null;P.x=old.x;P.z=old.z;r.yaw.rotation.y=yp;r.ph=0;P.act=null;SET.motion180=pass;}
 try{
  const health=P.hp;
  MOTION180.debug={body:0,stance:0,before:0,after:0,peak:0};
  start(true);for(let i=1;i<=6*fps;i++)step(i,true);
  const result={...MOTION180.debug};
  const expected={x:P.x,z:P.z,h:P.hp,slot:SLOT};
  const state=K.motion180;
  if(!state||state.legs.length!==2||state.legs.some(x=>!x))throw Error('model legs missing');
  start(false);for(let i=1;i<=6*fps;i++)step(i,false);
  if(Math.hypot(expected.x-P.x,expected.z-P.z)>1e-8||health!==P.hp||expected.slot!==SLOT)throw Error('gameplay changed');
  SET.motion180=true;
  let off=0;for(const [key,value] of [['roll',.12],['jump',.2],['leap',true],['riding',true],['dead',true],['whirl',true],['dashS',true]]){
   const x=P[key];P[key]=value;if(gate180(P,r))throw Error('missing guard '+key);P[key]=x;off++;
  }
  const skin=KG170.C[P.cls]?.g?.scene;if(!skin)throw Error('actual class asset absent');
  const targets=K.grip.R?.filter(o=>o&&o.isObject3D).length||0;
  // Fixture uses the real class starter skill and bank, without advancing combat simulation.
  const sk=SKILLS[P.load[0]];
  P.act=sk.anim;P.actSk=sk;P.actDur=.46;P.actStamp=(P.actStamp||0)+1;
  P.actT=0;P.pend={t:.142};last+=20;const pending=P.pend;
  const clip=attack180(P),c=bank173(P.cls)?.data?.klip[clip];
  if(!c||!c.vurgu)throw Error('attack bank missing');
  applyBody180(r,K,P,last);
  const hit=K.motion180.contact;
  P.actT=.142;P.pend.t=0;last+=142;applyBody180(r,K,P,last);
  const aligned=Math.abs(MOTION180.debug.phase-c.vurgu/c.sn);
  if(P.pend!==pending||P.actT!==.142||P.hp!==health||aligned>.002)throw Error('fire timing changed');
  times.sort((a,b)=>a-b);beforeTimes.sort((a,b)=>a-b);
  return {...result,guardCount:off,gripChain:targets,accentDiff:aligned,hit,baselineP95:beforeTimes[Math.floor(beforeTimes.length*.95)],p95ms:times[Math.floor(times.length*.95)]};
 }finally{
  last=was;SET.motion180=wasK;Object.assign(P,old);r.root.position.copy(sp);r.yaw.rotation.y=yp;K.motion180=null;MOTION180.debug=null;
 }
}"""

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--class-id', choices=IDS, action='append')
    parser.add_argument('--fps', type=int, nargs='+', default=[30, 60, 120])
    parser.add_argument('--chrome-config', default=os.environ.get('KM_ANIM_CHROME_CONFIG'))
    args = parser.parse_args()
    config = json.loads(Path(args.chrome_config).read_text()) if args.chrome_config else {}
    launch = {'args': config.get('args', ['--use-gl=angle', '--use-angle=swiftshader']) + ['--enable-unsafe-swiftshader']}
    if config.get('path'):
        launch['executable_path'] = config['path']
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=ROOT)) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            b = pw.chromium.launch(**launch)
            p = b.new_page(viewport={'width': 950, 'height': 620}, reduced_motion='reduce')
            errors = []
            p.on('pageerror', lambda err: errors.append(str(err)))
            p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_exp77','3');localStorage.setItem('km_ver_seen','qa')")
            p.goto(f'http://127.0.0.1:{server.server_address[1]}/', wait_until='domcontentloaded')
            p.wait_for_selector('#bNew:enabled', timeout=30000)
            def ev(js):
                return p.evaluate('(js)=>window.__ev(js)', js)
            assert ev("(()=>{SET.sound=false;SET.motion180=true;SET.kafes173=true;P.intro27=1;P.prolog10=1;return !!window.__ev})()")
            for cls in args.class_id or IDS:
                ev("(()=>{const x=newPlayer("+json.dumps(cls)+",'Motion QA',0);x.intro27=1;x.prolog10=1;if(P?.rig){scene.remove(P.rig.root);disposeRig(P.rig);P.rig=null}startGame(x,false);return 1})()")
                p.wait_for_function("""(c)=>window.__ev('MODE==="play" && P.cls==='+JSON.stringify(c)+' && !!P.rig?.kg170 && !!bank173(P.cls)?.data')""", arg=cls, timeout=30000)
                for rate in args.fps:
                    r = ev('('+SIM+')('+str(rate)+')')
                    assert r['body'] >= rate*4 and r['stance'] > 8 and r['before']>0 and r['after'] <= r['before']*.60, (cls, rate, r)
                    assert r['guardCount']==7 and r['gripChain']>=5, (cls, r)
                    assert math.isfinite(r['p95ms']), r
                    print(json.dumps({'class': cls, 'fps': rate, 'support_samples': r['stance'], 'drift_saved_pct': round((1-r['after']/r['before'])*100,1),'p95_ms_existing':round(r['baselineP95'],3),'p95_ms_new':round(r['p95ms'],3),'accent_error':round(r['accentDiff'],4)}), flush=True)
            assert not errors, errors
            b.close()

if __name__ == '__main__':
    main()
