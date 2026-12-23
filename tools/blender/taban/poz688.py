#!/usr/bin/env python3
"""Çanta portresinin duruşu (688). Yönler dünya uzayında: +X karakterin solu, +Y yukarı, +Z ön. Çıktı modüle /*POZ688*/ arasına yazılır."""
import json,re,sys
from pathlib import Path
import numpy as np
KOK=Path(__file__).resolve().parents[3];sys.path.insert(0,str(KOK/'tools'))
from scipy.spatial.transform import Rotation as R
import mocap_durus375 as SV,mocap_cadi427 as CD
unit=lambda v:np.asarray(v,float)/np.linalg.norm(v)
def between(a,b):a,b=unit(a),unit(b);return R.from_quat(np.r_[np.cross(a,b),1.+a@b])
def cerceve(f,k):f=unit(f);k=unit(np.asarray(k)-f*np.dot(k,f));return R.from_matrix(np.stack([f,k,np.cross(f,k)],1))
E=lambda y=0,x=0,z=0:R.from_euler('YXZ',[y,x,z],degrees=True)
# tut: silahın avuçtaki noktası · f: parmak yönü · yk: silah başparmak (1) ya da serçe (-1) yanından çıkar · dir: dirseğin baktığı yön
POZ=dict(
 sovalye=dict(sk=SV,kalca=E(0,0,-1.5),govde=E(3,-3,1),bas=E(5,1,-1),
  th=dict(l=(.24,-.96,.12),r=(-.24,-.96,.06)),ca=dict(l=(.10,-.98,-.14),r=(-.10,-.98,-.12)),ay=dict(l=22,r=-22),silah=(0,-1,.05),tut=(-.015,1.12,.40),
  el=dict(r=dict(o=(0,0,0),f=(.70,0,.72),yk=-1,dir=(-1,-.35,-.25)),l=dict(o=(.012,.085,-.004),f=(-.70,0,.72),yk=-1,dir=(1,-.35,-.25)))),
 cadi=dict(sk=CD,kalca=E(-16,0,8),govde=E(10,-6,-6),bas=E(-4,-4,5),
  th=dict(l=(-.06,-.93,.33),r=(-.05,-1,.0)),ca=dict(l=(-.05,-.97,-.16),r=(.03,-.99,-.12)),ay=dict(l=10,r=-32),silah=(-.10,.99,.06),tut=(-.225,1.13,.31),
  el=dict(r=dict(o=(0,0,0),f=(.45,0,.9),yk=1,dir=(-1,-.5,-.6)),l=dict(avuc=(.315,1.37,.27),f=(.30,.55,.78),n=(-.35,.85,-.35),dir=(.55,-1,-.1)))))
def coz(p):
    sk=p['sk'];pos,bind,par=sk.skeleton();bind={k:R.from_quat(v.as_quat()) for k,v in bind.items()};B=sk.BONES;W={par['pelvis']:bind[par['pelvis']]};G={}
    def koy(n,g):G[n]=g;W[n]=g*bind[n]
    aim=lambda n,c,v,on:between(on.apply(pos[c]-pos[n]),v)*on
    koy('pelvis',p['kalca'])
    for n,k in(('spine_01',.32),('spine_02',.67),('spine_03',1.)):koy(n,p['kalca']*R.from_rotvec((p['kalca'].inv()*p['govde']).as_rotvec()*k))
    koy('neck_01',R.from_rotvec((p['govde']*(p['govde'].inv()*p['bas'])).as_rotvec()*.5)*R.identity());koy('head',p['bas'])
    f0=lambda s:pos['middle_01_'+s]-pos['hand_'+s];k0=lambda s:pos['index_01_'+s]-pos['pinky_01_'+s]
    for s in 'lr':
        koy('thigh_'+s,aim('thigh_'+s,'calf_'+s,p['th'][s],p['kalca']));koy('calf_'+s,aim('calf_'+s,'foot_'+s,p['ca'][s],G['thigh_'+s]));koy('foot_'+s,E(p['ay'][s]))
    for s in 'lr':koy('clavicle_'+s,p['govde'])
    P={'pelvis':pos['pelvis'].copy()}
    def yer(n):
        if n not in P:P[n]=yer(par[n])+G.get(par[n],R.identity()).apply(pos[n]-pos[par[n]])
        return P[n]
    fark=max(pos['foot_'+s][1]-yer('foot_'+s)[1] for s in 'lr');dp=np.array([-.5*(yer('foot_l')[0]+yer('foot_r')[0]),fark,0.])
    z=unit(p['silah']);x=unit(np.cross((0,0,1),z));el=R.from_matrix(np.stack([x,np.cross(z,x),z],1)).as_quat()
    for s in 'lr':  # iki kemikli ters kinematik
        e=p['el'][s];f=unit(e['f']);k=z*e['yk'] if 'yk' in e else np.cross(e['n'],f)*(1 if s=='l' else -1)
        if 'yk' in e:f=unit(f-k*np.dot(f,k));H=R.from_matrix(np.stack([f,k,np.cross(f,k)],1))
        else:H=cerceve(f,k)
        a0=unit(f0(s));b0=unit(k0(s)-a0*np.dot(k0(s),a0)) if 'yk' not in e else unit(k0(s));a0=a0 if 'yk' not in e else unit(a0-b0*np.dot(a0,b0))
        koy('hand_'+s,H*R.from_matrix(np.stack([a0,b0,np.cross(a0,b0)],1)).inv());g=G['hand_'+s].apply;av=g(np.cross(a0,b0))*(1 if s=='l' else -1)
        hd=(np.array(p['tut'])+e['o']-g(.80*f0(s))-av*.028 if 'yk' in e else np.array(e['avuc'],float))-dp
        om=yer('upperarm_'+s);l1=np.linalg.norm(pos['lowerarm_'+s]-pos['upperarm_'+s]);l2=np.linalg.norm(pos['hand_'+s]-pos['lowerarm_'+s]);d=np.linalg.norm(hd-om);print(s,'kol',round(d,3),'/',round(l1+l2,3));x=unit(hd-om);d=min(d,l1+l2-.004);m=(l1*l1-l2*l2+d*d)/(2*d);po=np.array(e['dir'],float);po=unit(po-x*(po@x));dk=om+x*m+po*np.sqrt(max(0,l1*l1-m*m))
        koy('upperarm_'+s,aim('upperarm_'+s,'lowerarm_'+s,dk-om,p['govde']));koy('lowerarm_'+s,aim('lowerarm_'+s,'hand_'+s,om+x*d-dk,G['upperarm_'+s]))
        # önkol bileğin dönüşünün yarısını taşır
        ek=(G['hand_'+s]*G['lowerarm_'+s].inv()).as_rotvec();ax=unit(om+x*d-dk);koy('lowerarm_'+s,R.from_rotvec(ax*np.clip(np.dot(ek,ax),-1.6,1.6)*.55)*G['lowerarm_'+s])
    avuc=np.array(p['tut'],float)
    sol=yer('hand_l')+dp+G['hand_l'].apply(.9*f0('l'))+np.array([0,.115,.0])
    y=lambda a:np.round(a,4).tolist()
    print({k:y(yer(k)+dp) for k in('foot_l','foot_r','hand_l','hand_r','head')})
    return dict(p=y(dp),q=[y((W[par[n]].inv()*W[n]).as_quat()) for n in B],n=list(B),s=y(avuc),e=y(el),k=y(sol))
if __name__=='__main__':
    M=KOK/'src/js/x/688_canta_poz.js';t=json.dumps({k:coz(v) for k,v in POZ.items()},separators=(',',':'));a=M.read_text();b,n=re.subn(r'/\*POZ688\*/.*?/\*SON688\*/',lambda _:'/*POZ688*/'+t+'/*SON688*/',a,flags=re.S);assert n==1;M.write_text(b)
