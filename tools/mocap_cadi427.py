#!/usr/bin/env python3
"""Fırtına Cadısı · ACCAD Female1 duruş, yürüyüş ve koşu → cadi.glb yerel kemik klipleri.

ACCAD Open Motion Project, The Ohio State University, CC BY 3.0
https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
Kaynak: depodaki atölye örneği (editor/mocap, Female1_A02_Sway, Female1_B03_Walk1, Female1_C02_RunToStand 1–15).
Yöntem 375 (duruş: ayaklar sabit, iki kemik IK) ve 379 (adım: düzleştirilmiş yol, kapalı dikiş) ile aynı;
iskelet cadi.glb'den okunur. Çıktı: src/js/x/427_cadi_mocap.js içindeki /*CLIP427*/ bloğu.
  python3 tools/mocap_cadi427.py          # doğrula (dosyadaki blok ile aynı mı)
  python3 tools/mocap_cadi427.py --write  # yeniden pişir
"""
import argparse,base64,hashlib,json,re,struct,zlib
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation as R
from scipy.ndimage import gaussian_filter1d
from mocap_kasaba348 import decode

ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/427_cadi_mocap.js'
GLB=ROOT/'assets/hero/cadi.glb'
BONES=('pelvis spine_01 spine_02 spine_03 neck_01 head '
       'thigh_l thigh_r calf_l calf_r foot_l foot_r '
       'upperarm_l upperarm_r lowerarm_l lowerarm_r hand_l hand_r clavicle_l clavicle_r').split()
UP=np.array([0.,1.,0.])
# Kaynak eklem sırası (editor/mocap/index.json 'joints'):
HIP,NECK,HEAD,LARM,RARM,LUP,LKNEE,LFOOT,LTOE,RUP,RKNEE,RFOOT,RTOE=0,4,5,7,11,14,15,16,17,18,19,20,21

def unit(v): return v/max(1e-9,float(np.linalg.norm(v)))
def between(a,b):
    a,b=unit(a),unit(b)
    if a@b<-.9999:return R.from_rotvec(np.array([0,0,np.pi]))
    return R.from_quat(np.r_[np.cross(a,b),1.+a@b])
def axes(side,up):
    x=unit(side);z=unit(np.cross(x,up))
    return R.from_matrix(np.stack([x,np.cross(z,x),z],axis=1))

def source(mid):
    src=ROOT/'editor/mocap'
    m=next(k for k in json.loads((src/'index.json').read_text())['motions'] if k['id']==mid)
    data=zlib.decompress((src/f"part-{m['part']:02}.bin").read_bytes())[m['a']:m['a']+m['l']]
    return decode(data,m['n'])*.01,m,hashlib.sha256(data).hexdigest()

def skeleton():
    raw=GLB.read_bytes()
    g=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
    pos,rot,parent={},{},{}
    def visit(i,origin,basis,p):
        n=g['nodes'][i];name=n.get('name','')
        assert np.allclose(n.get('scale',[1,1,1]),1,atol=1e-5)
        world=origin+basis.apply(n.get('translation',[0,0,0]))
        r=basis*R.from_quat(n.get('rotation',[0,0,0,1]))
        pos[name],rot[name],parent[name]=world,r,p
        for j in n.get('children',[]):visit(j,world,r,name)
    for i in g['scenes'][g['scene']]['nodes']:visit(i,np.zeros(3),R.identity(),'')
    return pos,rot,parent,hashlib.sha256(raw).hexdigest()

def resample(a,n,closed):
    m=len(a)-(0 if closed else 1)
    x=np.arange(n)*m/n
    src=np.concatenate([a,a[:1]]) if closed else a
    flat=src.reshape(len(src),-1)
    return np.stack([np.interp(x,np.arange(len(src)),v) for v in flat.T],axis=1).reshape((n,)+a.shape[1:])

# ---------- duruş: 375 ile aynı, ayaklar cadının kendi duruşunda sabit ----------
def idle_points():
    a,m,sha=source('Female1_A02_Sway')
    across=np.mean(a[:,LARM]-a[:,RARM],axis=0);across[1]=0
    frame=axes(across,UP).as_matrix()
    a=(a-.5*(a[:,LFOOT:LFOOT+1]+a[:,RFOOT:RFOOT+1]))@frame
    a=gaussian_filter1d(a,1.2,axis=0,mode='nearest')
    mid=.5*(a[0]+a[-1])
    for b in (a,a[::-1]):
        for i,t in enumerate(np.linspace(0,1,10)):b[i]=mid+(b[i]-mid)*t*t*(3-2*t)
    return resample(a,120,False),m,sha

def pose(p,pos,bind,parent,pv,pelvis,clear,legs,tame=0.):
    """Bir kare: kaynak eklem konumlarından GLB yerel kemik dönüşleri."""
    torso=axes(p[LARM]-p[RARM],p[NECK]-p[HIP])
    W={parent['pelvis']:bind[parent['pelvis']],'pelvis':pelvis*bind['pelvis']}
    aim=lambda n,ch,v:between(pos[ch]-pos[n],v)*bind[n]
    for n,k in [('spine_01',.32),('spine_02',.67),('spine_03',1.)]:
        W[n]=pelvis*R.from_rotvec((pelvis.inv()*torso).as_rotvec()*k)*bind[n]
    W['neck_01']=between(pos['head']-pos['neck_01'],p[HEAD]-p[NECK])*bind['neck_01']
    W['head']=axes(p[LARM]-p[RARM],(p[HEAD]-p[NECK])+UP*.11)*bind['head']
    for side,sign,arm in [('l',1,LARM),('r',-1,RARM)]:
        clav,upper,fore,hand=[k+'_'+side for k in ('clavicle','upperarm','lowerarm','hand')]
        W[clav]=torso*bind[clav]
        x=p[arm+1]-p[arm];y=p[arm+2]-p[arm+1]
        if tame:
            # Bu koşu kaydında kollar yana açılıyor ve ön kol omuz hizasına kalkıyor (18 Hz örnek + işaretçi gürültüsü).
            # Kol yerine bacak evresinden temiz koşu kolu: aynı taraf bacağın tersine ±35° önden arkaya,
            # dirsek ~85° bükük, el gövde önüne hafif içe. Gövde, kalça ve bacaklar kayıttan.
            up_,kn_=(LUP,LKNEE) if side=='l' else (RUP,RKNEE)
            th=torso.inv().apply(p[kn_]-p[up_]);a=-np.clip(np.arctan2(th[2],-th[1])/.5,-1,1)*.61
            xl=np.array([sign*.13,-np.cos(a),np.sin(a)]);e=min(a+1.48,1.62)
            yl=np.array([-sign*.22,-np.cos(e),np.sin(e)])
            x=torso.apply(xl)*.2;y=torso.apply(yl)*.2
        # Cüppe ve kalça payı: kollar gövdeden biraz dışarıda.
        W[upper]=aim(upper,fore,x+np.array([sign*clear,0.,0.]))
        W[fore]=aim(fore,hand,y+np.array([sign*clear*.5,0.,0.]))
        W[hand]=between(-UP,y)*bind[hand]
    for side,(leg,calf,foot,knee,f,pitch) in legs.items():
        W['thigh_'+side]=aim('thigh_'+side,'calf_'+side,knee-leg)
        W['calf_'+side]=aim('calf_'+side,'foot_'+side,f-knee)
        W['foot_'+side]=pitch*bind['foot_'+side]
    return np.r_[pv-pos['pelvis'],np.array([(W[parent[n]].inv()*W[n]).as_quat() for n in BONES]).ravel()]

def ik(u,f,l1,l2,pole):
    axis=unit(f-u);d=min(np.linalg.norm(f-u),l1+l2-1e-4)
    m=(l1*l1-l2*l2+d*d)/(2*d)
    pole=unit(pole-axis*(axis@pole))
    return u+m*axis+np.sqrt(max(0,l1*l1-m*m))*pole

def idle(a):
    pos,bind,parent,_=skeleton()
    l1=np.linalg.norm(pos['thigh_l']-pos['calf_l']);l2=np.linalg.norm(pos['calf_l']-pos['foot_l'])
    span=a[:,LUP]-a[:,RUP];center=(a[:,LUP]+a[:,RUP])*.5
    legscale=(pos['thigh_l'][1]-pos['foot_l'][1])/np.mean(center[:,1])
    # Kadın duruşu: dar taban, bir ayak hafif önde.
    ankle={'l':np.array([abs(pos['thigh_l'][0])*1.0,pos['foot_l'][1],.035]),
           'r':np.array([-abs(pos['thigh_l'][0])*1.0,pos['foot_l'][1],-.035])}
    out=[]
    for i,p in enumerate(a):
        hip=center[i];pelvis=axes(span[i],UP)
        pv=np.array([hip[0]*legscale,pos['pelvis'][1]+(hip[1]-center[:,1].mean())*legscale,(hip[2]-center[:,2].mean())*legscale])
        legs={}
        for side,sign,up,kn in [('l',1,LUP,LKNEE),('r',-1,RUP,RKNEE)]:
            thigh=pelvis.apply(pos['thigh_'+side]-pos['pelvis'])
            delta=ankle[side]-thigh-pv
            lim=np.sqrt(max(1e-6,(l1+l2-.008)**2-delta[0]**2-delta[2]**2))
            pv[1]=min(pv[1],ankle[side][1]+lim-thigh[1])
        for side,sign,up,kn in [('l',1,LUP,LKNEE),('r',-1,RUP,RKNEE)]:
            u=pelvis.apply(pos['thigh_'+side]-pos['pelvis'])+pv
            pole=p[kn]-(p[kn-1]+p[kn+1])*.5
            j=ik(u,ankle[side],l1,l2,pole)
            legs[side]=(u,None,None,j,ankle[side],R.from_rotvec(UP*.09*sign))
        out.append(pose(p,pos,bind,parent,pv,pelvis,.028,legs))
    return np.array(out)

# ---------- adım: 379 gibi, tek döngü, düzleştirilmiş yol ----------
def gait(mid,n,lo=.3,hi=.85):
    a,m,sha=source(mid)
    hip=a[:,HIP].copy()
    s=gaussian_filter1d(a[:,LFOOT,1]-a[:,RFOOT,1]+0*hip[:,1],1.,mode='nearest')
    # Sol ayağın en yüksek iki ardışık anı = bir tam döngü (kayıt ortasındaki sabit hızdan).
    f=len(a);rng=range(max(1,int(f*lo)),min(f-1,int(f*hi)))
    peaks=[i for i in rng if s[i]>=s[i-1] and s[i]>s[i+1] and s[i]>np.percentile(s,70)]
    assert len(peaks)>=2,(mid,peaks)
    i0,i1=peaks[0],peaks[1]
    seg=a[i0:i1+1].copy()
    travel=seg[-1,HIP]-seg[0,HIP];travel[1]=0
    z=unit(travel);x=np.cross(UP,z)
    p=(seg-seg[0,HIP]*[1,0,1])@np.column_stack((x,UP,z))
    stride=p[-1,HIP,2]
    p[:,:,2]-=np.linspace(0,stride,len(p))[:,None]
    diff=p[-1]-p[0]
    k=max(2,len(p)//5)
    for j in range(k):
        b=.25*(1+np.cos(j*np.pi/(k-1)))*diff;p[j]+=b;p[-j-1]-=b
    p=resample(p[:-1],n,True)
    p=gaussian_filter1d(p,.6,axis=0,mode='wrap')
    return p,stride,(i0,i1),m,sha

def locomotion(p,stride,clear,TAME=0.):
    pos,bind,parent,_=skeleton()
    l1=np.linalg.norm(pos['thigh_l']-pos['calf_l']);l2=np.linalg.norm(pos['calf_l']-pos['foot_l'])
    src=np.mean(np.linalg.norm(p[:,LUP]-p[:,LKNEE],axis=1)+np.linalg.norm(p[:,LKNEE]-p[:,LFOOT],axis=1))
    sc=(l1+l2)/src
    ankY=pos['foot_l'][1]
    ground=np.percentile(np.r_[p[:,LFOOT,1],p[:,RFOOT,1]],4)
    MX={LFOOT:p[:,LFOOT,0].mean(),RFOOT:p[:,RFOOT,0].mean()};SL=1 if pos['thigh_l'][0]>0 else -1
    out=[]
    for f in p:
        pelvis=axes(f[LUP]-f[RUP],UP)
        pv=np.array([f[HIP,0]*sc,0.,f[HIP,2]*sc])
        legs={};need=[]
        for side,sign,up,kn,ft,toe in [('l',SL,LUP,LKNEE,LFOOT,LTOE),('r',-SL,RUP,RKNEE,RFOOT,RTOE)]:
            foot=np.array([sign*abs(pos['thigh_l'][0])*.92+(f[ft,0]-MX[ft])*sc,
                           ankY+max(0,(f[ft,1]-ground))*sc,
                           (f[ft,2])*sc])
            need.append((side,sign,kn,foot,toe,ft))
        # Kalça yüksekliği: kaynak kalça − zemin, ölçekli; ayağa yetişmeyen bacak kalçayı indirir.
        pv[1]=ankY+(f[HIP,1]-ground)*sc+(pos['pelvis'][1]-pos['thigh_l'][1])
        for side,sign,kn,foot,toe,ft in need:
            thigh=pelvis.apply(pos['thigh_'+side]-pos['pelvis'])
            delta=foot-thigh-pv
            lim=np.sqrt(max(1e-6,(l1+l2-.006)**2-delta[0]**2-delta[2]**2))
            pv[1]=min(pv[1],foot[1]+lim-thigh[1])
        for side,sign,kn,foot,toe,ft in need:
            u=pelvis.apply(pos['thigh_'+side]-pos['pelvis'])+pv
            pole=f[kn]-(f[kn-1]+f[kn+1])*.5+np.array([0,0,.02])
            j=ik(u,foot,l1,l2,pole)
            t=f[toe]-f[ft];pitch=np.clip(np.arctan2(-t[1],np.hypot(t[0],t[2]))+.05,-.5,.75)
            legs[side]=(u,None,None,j,foot,R.from_euler('YX',[.05*sign,pitch]))
        out.append(pose(f,pos,bind,parent,pv,pelvis,clear,legs,TAME))
    q=np.array(out)
    return q,stride*sc

def pack(data):
    q=data[:,3:].reshape(len(data),len(BONES),4)
    q*=np.sign((q*q[0]).sum(axis=2,keepdims=True))
    q*=np.sign((q*np.roll(q,1,axis=0)).sum(axis=2,keepdims=True))
    data[:,3:]=q.reshape(len(data),-1)
    assert np.all(np.abs(data)<1)
    return base64.b64encode(np.rint(data*32767).astype('<i2').tobytes()).decode()

def generate():
    _,_,_,gsha=skeleton()
    a,mi,shi=idle_points()
    clips={'names':BONES,'glb':gsha[:12],
           'idle':{'n':len(a),'dur':round(mi['duration']*1000,1),'src':mi['id'],'sha':shi[:12],'raw':pack(idle(a))}}
    for key,mid,n,clear in [('walk','Female1_B03_Walk1',36,.03),('run','Female1_C02_RunToStand',24,.012)]:
        p,stride,cut,m,sha=gait(mid,n,*( (.25,.9) if key=='walk' else (.0,.4)))
        q,span=locomotion(p,stride,clear,.72 if key=='run' else 0.)
        clips[key]={'n':n,'span':round(float(span),5),'src':m['id'],'cut':list(cut),'sha':sha[:12],'raw':pack(q)}
    return json.dumps(clips,separators=(',',':'))

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('--write',action='store_true')
    o=ap.parse_args();val=generate()
    s=MODULE.read_text()
    out,k=re.subn(r'/\*CLIP427\*/.*?/\*END427\*/',lambda _:'/*CLIP427*/'+val+'/*END427*/',s,flags=re.S)
    assert k==1
    if o.write:MODULE.write_text(out)
    else:assert out==s,'--write ile yeniden pişir'
    c=json.loads(val)
    print('idle',c['idle']['n'],'walk',c['walk']['n'],c['walk']['span'],c['walk']['cut'],'run',c['run']['n'],c['run']['span'],c['run']['cut'],
          hashlib.sha256(val.encode()).hexdigest()[:16])
