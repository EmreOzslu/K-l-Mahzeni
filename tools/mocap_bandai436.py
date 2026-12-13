#!/usr/bin/env python3
"""Beceri üst gövde vurguları (436): Bandai Namco Research Motiondataset, mevcut kayıtlarla hibrit.

Bandai Namco Research Inc., Bandai-Namco-Research-Motiondataset 1 ve 2, CC BY-NC 4.0
https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset
Ticari olmayan lisans: oyun satılırsa bu satırlar çıkarılmalı ya da izin alınmalı.

Ham BVH oyuna ve depoya girmez; --src veri kümesi klasörünü gösterir, dosyalar sha256 ile doğrulanır.
Hibrit: bacak, kalça ve kök atölyenin ACCAD/100STYLE kayıtlarında (375-389, 427, 432) kalır;
buradan yalnız gövde (göğüs/kalça), baş, omuz-kol ve dirsek açısı alınır, bekleme pozuna göre fark olarak,
atölyenin actStudy satır biçimine çevrilir: [u, gövde[3], sağ kol[4], sol kol[4], baş[3]] derece.
Yalnız NumPy (tools/rot427.py).
"""
import argparse,hashlib,json,re
from pathlib import Path
import numpy as np
from rot427 import gauss1d

ROOT=Path(__file__).resolve().parents[1]
MODULE=ROOT/'src/js/x/436_bandai_beceri.js'
# ad: dosya, sha256, pencere (başlangıç, bitiş kare), bekleme (kare aralığı), kazanç
CLIPS={
 'agir':dict(f='1/data/dataset-1_slash_normal_002.bvh',sha='bdf3d00a1f589a909e87b77e98bd43c81aba7f8fe0486d1f9bb8f26fbda901f3',w=(34,86),rest=(26,34)),
 'darbe':dict(f='1/data/dataset-1_punch_normal_002.bvh',sha='64f14b29c37aedb9b609e8af1cff764a5a34d1cde95be8bea6e258d350d16db4',w=(34,72),rest=(18,26)),
 'nara':dict(f='2/data/dataset-2_raise-up-both-hands_masculine_001.bvh',sha='514adc334aff0ff890fe3dbf0e453a2df1b9eb79914222c0e69c334655909d1d',w=(0,None),rest=(0,3)),
 'cagri':dict(f='2/data/dataset-2_raise-up-both-hands_feminine_001.bvh',sha='db96e8a0eb08df333d62b05771c94e656cf5bba58950f52e10aa8a34d1103a57',w=(0,None),rest=(0,3)),
 'el':dict(f='2/data/dataset-2_raise-up-right-hand_feminine_001.bvh',sha='7d6dc47167d2f718b45f4c767c212eb20a8b4656e1d3a9c7c398eb76123ae37f',w=(0,None),rest=(0,3)),
}
KEYS=12
def rz(a):c,s=np.cos(a),np.sin(a);z,o=np.zeros_like(a),np.ones_like(a);return np.stack([np.stack([c,-s,z],-1),np.stack([s,c,z],-1),np.stack([z,z,o],-1)],-2)
def rx(a):c,s=np.cos(a),np.sin(a);z,o=np.zeros_like(a),np.ones_like(a);return np.stack([np.stack([o,z,z],-1),np.stack([z,c,-s],-1),np.stack([z,s,c],-1)],-2)
def ry(a):c,s=np.cos(a),np.sin(a);z,o=np.zeros_like(a),np.ones_like(a);return np.stack([np.stack([c,z,s],-1),np.stack([z,o,z],-1),np.stack([-s,z,c],-1)],-2)
def parse(raw):
    head,motion=raw.split('MOTION')
    names,parent,stack,chans=[],[],[],[]
    for line in head.splitlines():
        w=line.split()
        if not w:continue
        if w[0] in('ROOT','JOINT','End'):
            names.append(w[1] if w[0]!='End' else None);parent.append(stack[-1] if stack else -1);cur=len(names)-1
        elif w[0]=='{':stack.append(cur)
        elif w[0]=='}':stack.pop()
        elif w[0]=='CHANNELS':
            assert w[2:]==['Xposition','Yposition','Zposition','Zrotation','Xrotation','Yrotation'],w
            chans.append(cur)
    m=motion.strip().split('\n')
    n=int(m[0].split()[1]);ft=float(m[1].split()[-1])
    data=np.array([[float(x) for x in l.split()] for l in m[2:2+n]])
    assert data.shape==(n,6*len(chans)) and abs(ft-1/30)<1e-4
    J=len(names);pos=np.zeros((n,J,3));W=np.zeros((n,J,3,3))
    for k,j in enumerate(chans):
        v=data[:,6*k:6*k+6];a=np.radians(v[:,3:])
        M=rz(a[:,0])@rx(a[:,1])@ry(a[:,2]);p=parent[j]
        if p<0:W[:,j]=M;pos[:,j]=v[:,:3]
        else:W[:,j]=W[:,p]@M;pos[:,j]=pos[:,p]+np.einsum('nij,nj->ni',W[:,p],v[:,:3])
    return {nm:i for i,nm in enumerate(names) if nm},pos,W
def unit(v):return v/np.linalg.norm(v,axis=-1,keepdims=True)
def euler(M):
    """three.js Euler 'YXZ' (q=Ry·Rx·Rz) derece: [x, y, z]."""
    x=np.degrees(np.arcsin(-np.clip(M[...,1,2],-1,1)))
    y=np.degrees(np.arctan2(M[...,0,2],M[...,2,2]));z=np.degrees(np.arctan2(M[...,1,0],M[...,1,1]))
    return np.stack([x,y,z],-1)
def rows(c,src):
    raw=(src/c['f']).read_bytes()
    h=hashlib.sha256(raw).hexdigest()
    assert not c['sha'] or h==c['sha'],(c['f'],h)
    I,pos,W=parse(raw.decode())
    s,e=c['w'];pos,W=pos[s:e],W[s:e];n=len(pos)
    r0,r1=c['rest'];r0-=s;r1-=s
    if r0<0:r0,r1=0,3
    # Duruş çerçevesi: X sol, Y yukarı, Z ön (oyun GLB'si gibi)
    lat=(pos[r0:r1,I['UpperLeg_L']]-pos[r0:r1,I['UpperLeg_R']]).mean(0);lat[1]=0;x=unit(lat)
    C=np.stack([x,[0,1,0],np.cross(x,[0,1,0])],1)
    rest=lambda A:A[r0:r1].mean(0)
    def rel(seg,par):
        """Parçanın ebeveyne göre dönüşü, beklemeye göre fark, duruş eksenlerinde."""
        Rr=np.einsum('nji,njk->nik',W[:,I[par]],W[:,I[seg]])
        R0=Rr[r0];P0=W[r0,I[par]]
        D=P0@Rr@R0.T@P0.T
        return euler(C.T@D@C)
    # Kalça (alt gövde atölyeden gelir): kalçanın dönüşü göğüse yarı yarıya katılır
    hips=euler(C.T@W[:,I['Hips']]@W[r0,I['Hips']].T@C)
    body=rel('Chest','Hips')+.5*hips*[1,1,1]
    head=rel('Head','Chest')
    arms=[]
    for side in 'RL':
        ua=rel('UpperArm_'+side,'Chest')
        a=pos[:,I['UpperArm_'+side]];b=pos[:,I['LowerArm_'+side]];hd=pos[:,I['Hand_'+side]]
        flex=np.degrees(np.arccos(np.clip((unit(b-a)*unit(hd-b)).sum(-1),-1,1)))
        arms.append(np.column_stack([ua,flex-flex[r0]]))
    seq=np.column_stack([body,arms[0],arms[1],head])
    seq=gauss1d(seq,1.2)
    seq-=seq[0]  # başta bekleme
    # bitişe doğru sıfıra yumuşak inmesi için sondan pencere
    fade=np.clip((n-1-np.arange(n))/max(1,n*.25),0,1);fade=fade*fade*(3-2*fade)
    seq*=fade[:,None]
    u=np.linspace(0,1,KEYS+2)[1:-1]
    S=np.stack([np.interp(u*(n-1),np.arange(n),v) for v in seq.T],1)
    out=[[round(float(t),3),[round(float(v)) for v in r[0:3]],[round(float(v)) for v in r[3:7]],[round(float(v)) for v in r[7:11]],[round(float(v)) for v in r[11:14]]] for t,r in zip(u,S)]
    return out,h,n/30
def generate(src):
    res={}
    for k,c in CLIPS.items():
        r,h,d=rows(c,src);res[k]=dict(rows=r,len=round(d,2));c['got']=h
    return res
if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--src',type=Path,required=True,help='Bandai-Namco-Research-Motiondataset/dataset klasörü (içinde Bandai-Namco-Research-Motiondataset-1 ve -2)')
    ap.add_argument('--write',action='store_true');ap.add_argument('--show',action='store_true')
    o=ap.parse_args()
    src=o.src
    for c in CLIPS.values():c['f']='Bandai-Namco-Research-Motiondataset-'+c['f']
    res=generate(src)
    payload=json.dumps(res,separators=(',',':'))
    if o.show:
        for k,v in res.items():
            print(k,v['len'],'s, sha',CLIPS[k]['got'][:16]);[print('  ',r) for r in v['rows']]
    if MODULE.exists():
        before=MODULE.read_text()
        after,n=re.subn(r'/\*ROWS436\*/.*?/\*END436\*/',lambda _:'/*ROWS436*/'+payload+'/*END436*/',before,flags=re.S)
        assert n==1
        if o.write:MODULE.write_text(after)
        elif not o.show:assert before==after,'Run --write and review'
    print('436 satırları',hashlib.sha256(payload.encode()).hexdigest()[:16])
