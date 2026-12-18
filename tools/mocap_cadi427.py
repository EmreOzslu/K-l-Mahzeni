#!/usr/bin/env python3
"""Fırtına Cadısı tam duruş klibi (427). Yalnız NumPy; SciPy gerekmez (tools/rot427.py).

ACCAD / The Ohio State University Open Motion Project, Female1_A02_Sway, CC BY 3.0.
Kaynak: atölyedeki editor/mocap örneği (ham BVH oyuna girmez). 375'in şövalye yöntemi,
cadi.glb iskeleti, dar ve hafif kaydırılmış duruş, elbise için kol açıklığı.
--archive Female1.zip ham BVH ile atölye örneğini doğrular.
"""
import argparse,base64,hashlib,json,re,struct,zlib,zipfile
from pathlib import Path
import numpy as np
from rot427 import R,gauss1d
from mocap_kasaba348 import decode

ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/427_cadi_durus.js'
MOTION='Female1_A02_Sway'
N=112
DURATION=12033.3
BONES=('pelvis spine_01 spine_02 spine_03 neck_01 head '
       'thigh_l thigh_r calf_l calf_r foot_l foot_r '
       'upperarm_l upperarm_r lowerarm_l lowerarm_r hand_l hand_r clavicle_l clavicle_r').split()
UP=np.array([0.,1.,0.])
def unit(v): return v/np.linalg.norm(v)
def between(a,b):
    a,b=unit(a),unit(b)
    return R(np.r_[np.cross(a,b),1.+a@b])
def axes(side,up):
    x=unit(side);z=unit(np.cross(x,up))
    return R.from_matrix(np.stack([x,np.cross(z,x),z],axis=1))
def points(archive=None):
    src=ROOT/'editor/mocap'
    m=next(k for k in json.loads((src/'index.json').read_text())['motions'] if k['id']==MOTION)
    assert m['n']==218 and m['duration']==12.0333 and m['original']==MOTION+'.bvh'
    data=zlib.decompress((src/f"part-{m['part']:02}.bin").read_bytes())[m['a']:m['a']+m['l']]
    assert hashlib.sha256(data).hexdigest()=='afa76f5f05cab896526014f6539feb5eea3a00cdbf5c7583809dd8c12b845fb1'
    if archive:
        from editor_mocap347 import parse
        with zipfile.ZipFile(archive) as z: raw=z.read(m['original'])
        assert parse(raw)[0]==data
    a=decode(data,m['n'])*.01
    across=np.mean(a[:,7]-a[:,11],axis=0);across[1]=0
    frame=axes(across,UP).as_matrix()
    return (a-.5*(a[:,16:17]+a[:,20:21]))@frame
def skeleton():
    raw=(ROOT/'assets/hero/cadi.glb').read_bytes()
    assert hashlib.sha256(raw).hexdigest()=='4445b2834f9cc2874043beeb808e2eff3cce0d6b975442621ed797d1d3c588ce'
    g=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
    pos,rot,parent={},{},{}
    def visit(i,origin,basis,p):
        n=g['nodes'][i];name=n.get('name','')
        world=origin+basis.apply(n.get('translation',[0,0,0]))
        r=basis*R(n.get('rotation',[0,0,0,1]))
        pos[name],rot[name],parent[name]=world,r,p
        for j in n.get('children',[]):visit(j,world,r,name)
    for i in g['scenes'][g['scene']]['nodes']:visit(i,np.zeros(3),R.identity(),'')
    return pos,rot,parent
def loop(a):
    a=gauss1d(a,1.5)
    mid=.5*(a[0]+a[-1])
    for b in (a,a[::-1]):
        for i,t in enumerate(np.linspace(0,1,12)):
            b[i]=mid+(b[i]-mid)*t*t*(3-2*t)
    x=np.arange(N)*(len(a)-1)/N
    return np.stack([np.interp(x,np.arange(len(a)),v) for v in a.reshape(len(a),-1).T],axis=1).reshape(N,22,3)
def bake(a):
    pos,bind,parent=skeleton()
    ankle=np.array([.088,pos['foot_l'][1],-.07])  # dar, hafif kaydırılmış duruş
    span=a[:,14]-a[:,18];center=(a[:,14]+a[:,18])*.5
    legscale=.871/np.mean(center[:,1])
    l1=np.linalg.norm(pos['thigh_l']-pos['calf_l']);l2=np.linalg.norm(pos['calf_l']-pos['foot_l'])
    collar={}
    for arm in (7,11):
        collar[arm]=np.array([axes(p[7]-p[11],p[4]-hip).inv().apply(p[arm]-p[arm-1]) for p,hip in zip(a,center)])
    idle=[];hips=[]
    for i,p in enumerate(a):
        hip=center[i]
        torso=axes(p[7]-p[11],p[4]-hip)
        pelvis=axes(span[i],UP)
        pv=np.array([hip[0]*legscale,pos['pelvis'][1]-.018+(hip[1]-center[:,1].mean())*legscale,(hip[2]-center[:,2].mean())*legscale])
        feet,thigh={},{}
        for side,sign in [('l',1),('r',-1)]:
            feet[side]=ankle*[sign,1,sign]
            thigh[side]=pelvis.apply(pos['thigh_'+side]-pos['pelvis'])
            delta=feet[side]-thigh[side]-pv
            limit=np.sqrt((l1+l2-.009)**2-delta[0]**2-delta[2]**2)
            pv[1]=min(pv[1],feet[side][1]+limit-thigh[side][1])
        hips.append(pv-pos['pelvis'])
        W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
        def aim(n,ch,v):
            return between(pos[ch]-pos[n],v)*bind[n]
        for n,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
            W[n]=pelvis*R.from_rotvec((pelvis.inv()*torso).as_rotvec()*k)*bind[n]
        W['neck_01']=between(pos['head']-pos['neck_01'],p[5]-p[4])*bind['neck_01']
        W['head']=axes(p[7]-p[11],(p[5]-p[4])+UP*.103)*bind['head']
        for side,sign,arm,knee in [('l',1,7,15),('r',-1,11,19)]:
            clav,upper,fore,hand,leg,calf,foot=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand','thigh','calf','foot')]
            ride=between(collar[arm].mean(axis=0),collar[arm][i])
            W[clav]=torso*R.from_rotvec(.52*ride.as_rotvec())*bind[clav]
            # Elbise etekleri genişler: el ve önkol eteğe gömülmesin diye biraz dışarı
            x=p[arm+1]-p[arm]
            y=p[arm+2]-p[arm+1]
            W[upper]=aim(upper,fore,x+np.array([sign*.026,0.,0.]))
            W[fore]=aim(fore,hand,y+np.array([sign*.034,0.,.012]))
            W[hand]=between(-UP,y)*bind[hand]
            u=thigh[side]+pv;f=feet[side];axis=unit(f-u);d=np.linalg.norm(f-u)
            m=(l1*l1-l2*l2+d*d)/(2*d)
            pole=p[knee]-(p[knee-1]+p[knee+1])*.5
            pole=unit(pole-axis*(axis@pole))
            joint=u+m*axis+np.sqrt(l1*l1-m*m)*pole
            assert np.isclose(np.linalg.norm(joint-f),l2)
            W[leg]=aim(leg,calf,joint-u);W[calf]=aim(calf,foot,f-joint)
            W[foot]=R.from_rotvec(UP*.09*sign)*bind[foot]
        idle.append([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES])
    q=np.array(idle)
    q*=np.sign((q*q[0]).sum(axis=2,keepdims=True))
    assert np.min((q*np.roll(q,-1,axis=0)).sum(axis=2))>.997
    return np.column_stack([hips,q.reshape(N,-1)])
def generate(archive=None):
    samples=bake(loop(points(archive)))
    assert np.max(np.abs(samples))<1
    values=np.rint(samples*32767).astype('<i2').tobytes()
    return json.dumps(dict(frames=N,duration=DURATION,names=BONES,raw=base64.b64encode(values).decode()),separators=(',',':'))
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive',type=Path)
    parser.add_argument('--write',action='store_true')
    opts=parser.parse_args()
    payload=generate(opts.archive)
    before=MODULE.read_text()
    after,n=re.subn(r'/\*CLIP427\*/.*?/\*END427\*/',lambda _:'/*CLIP427*/'+payload+'/*END427*/',before,flags=re.S)
    assert n==1
    if opts.write:MODULE.write_text(after)
    else:assert before==after,'Run --write and review'
    print(MOTION,N,'keys x',len(BONES),'rotations + root:',hashlib.sha256(payload.encode()).hexdigest())
