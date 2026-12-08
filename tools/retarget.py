#!/usr/bin/env python3
"""Rig eşleme köprüsü: skinli GLB kliplerini prosedürel rig'imizin parçalarına çevirir (docs/fikir/RETARGET.md).
  python3 tools/retarget.py kemik DOSYA.glb                      kemik ağacı + önerilen eşleme + yön denetimi
  python3 tools/retarget.py cevir DOSYA.glb --klip Walk --ad q_walk [--fps 30] [--cikti assets/anim/q_walk.json]
Yalnız standart kütüphane + numpy. GLB depoya girmez; yalnız türetilen küçük JSON girer."""
import sys,os,json,struct,argparse
import numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# kaynak kemik (taraf: .L/.R, sahne x işaretine bakılır) -> bizim rig parçası. Taraf: kaynak +x tarafı = bizim R (x>0).
MAP=[('Hips','hips'),('Chest','chest'),('Head','head'),
 ('UpperArm','arm'),('LowerArm','elbow'),('UpperLeg','leg'),('LowerLeg','knee')]
# bizim rig'in ata zinciri (yerel = ata_delta^-1 * delta) ve dinlenme yönü (kemiğin çocuğa baktığı yön); None = kuvvet yok (Sb=I)
PARENT={'hips':None,'chest':'hips','head':'chest','arm':'chest','elbow':'arm','leg':'hips','knee':'leg'}
CHILD={'arm':'LowerArm','elbow':'Wrist','leg':'LowerLeg','knee':'Foot'}  # kaynak: yön için çocuk kemik öneki
REST_DIR={'arm':(0,-1,0),'elbow':(0,-1,0),'leg':(0,-1,0),'knee':(0,-1,0)}
OUT_ORDER=['hips','chest','head','armL','elbowL','armR','elbowR','legL','kneeL','legR','kneeR']

NODE_DEC=r"""
const fs=require('fs');global.self=global;global.window=global;eval(fs.readFileSync(process.argv[1],'utf8'));
const b=fs.readFileSync(process.argv[2]);const n=b.readUInt32LE(12);const j=JSON.parse(b.slice(20,20+n).toString());const o=20+n;const m=b.readUInt32LE(o);const bin=b.slice(o+8,o+8+m);
(async()=>{await MeshoptDecoder.ready;const out=[],idx={};let pos=0;
j.bufferViews.forEach((bv,i)=>{const e=bv.extensions&&bv.extensions.EXT_meshopt_compression;if(!e)return;
 const src=new Uint8Array(bin.buffer,bin.byteOffset+(e.byteOffset||0),e.byteLength);const dst=new Uint8Array(e.count*e.byteStride);
 MeshoptDecoder.decodeGltfBuffer(dst,e.count,e.byteStride,src,e.mode,e.filter||'NONE');out.push(Buffer.from(dst));idx[i]=[pos,dst.length];pos+=dst.length;});
fs.writeFileSync(process.argv[3],Buffer.concat(out));fs.writeFileSync(process.argv[3]+'.json',JSON.stringify(idx));})();
"""
def load(p):
    b=open(p,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n])
    o=20+n;m=struct.unpack('<I',b[o:o+4])[0];bin_=b[o+8:o+8+m]
    if 'EXT_meshopt_compression' in j.get('extensionsUsed',[]):  # meshopt: vendor/three-r147 çözücüsü node ile
        import subprocess,tempfile
        d=tempfile.mkdtemp();t=os.path.join(d,'dec.bin');dec=os.path.join(ROOT,'vendor','three-r147','examples','js','libs','meshopt_decoder.js')
        subprocess.run(['node','-e',NODE_DEC,dec,p,t],check=True,cwd=d);idx=json.load(open(t+'.json'));raw=open(t,'rb').read()
        for i,(a,l) in idx.items():
            bv=j['bufferViews'][int(i)];bv['_dec']=raw[a:a+l]
    return j,bin_
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j,B,i):
    a=j['accessors'][i];bv=j['bufferViews'][a['bufferView']];c=NC[a['type']];dt=np.dtype(CT[a['componentType']])
    if '_dec' in bv:B=bv['_dec'];off=a.get('byteOffset',0);st=bv['extensions']['EXT_meshopt_compression']['byteStride']
    else:off=bv.get('byteOffset',0)+a.get('byteOffset',0);st=bv.get('byteStride',0)
    if st and st!=c*dt.itemsize:
        raw=np.frombuffer(B,np.uint8,count=a['count']*st,offset=off).reshape(a['count'],st)[:,:c*dt.itemsize].copy();return raw.view(dt).reshape(a['count'],c)
    return np.frombuffer(B,dt,count=a['count']*c,offset=off).reshape(a['count'],c).astype(np.float64)
# kuaterniyon (x,y,z,w)
def qmul(a,b):
    x1,y1,z1,w1=a;x2,y2,z2,w2=b
    return np.array([w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2,w1*w2-x1*x2-y1*y2-z1*z2])
def qinv(a):return np.array([-a[0],-a[1],-a[2],a[3]])
def qnorm(a):return a/np.linalg.norm(a)
def qrot(q,v):
    return qmul(qmul(q,np.array([v[0],v[1],v[2],0.0])),qinv(q))[:3]
def qarc(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);d=float(np.dot(a,b))
    if d<-0.999999:
        ax=np.cross(a,[1,0,0]);
        if np.linalg.norm(ax)<1e-6:ax=np.cross(a,[0,0,1])
        ax=ax/np.linalg.norm(ax);return np.array([ax[0],ax[1],ax[2],0.0])
    c=np.cross(a,b);return qnorm(np.array([c[0],c[1],c[2],1+d]))
def qslerp(a,b,t):
    d=float(np.dot(a,b))
    if d<0:b=-b;d=-d
    if d>0.9995:return qnorm(a+(b-a)*t)
    th=np.arccos(d);s=np.sin(th);return (np.sin((1-t)*th)*a+np.sin(t*th)*b)/s
def m2q(M):
    R=M[:3,:3];sx=np.linalg.norm(R[:,0]);sy=np.linalg.norm(R[:,1]);sz=np.linalg.norm(R[:,2]);R=R/np.array([sx,sy,sz])
    t=R[0,0]+R[1,1]+R[2,2]
    if t>0:s=np.sqrt(t+1)*2;q=[(R[2,1]-R[1,2])/s,(R[0,2]-R[2,0])/s,(R[1,0]-R[0,1])/s,s/4]
    elif R[0,0]>R[1,1] and R[0,0]>R[2,2]:s=np.sqrt(1+R[0,0]-R[1,1]-R[2,2])*2;q=[s/4,(R[0,1]+R[1,0])/s,(R[0,2]+R[2,0])/s,(R[2,1]-R[1,2])/s]
    elif R[1,1]>R[2,2]:s=np.sqrt(1+R[1,1]-R[0,0]-R[2,2])*2;q=[(R[0,1]+R[1,0])/s,s/4,(R[1,2]+R[2,1])/s,(R[0,2]-R[2,0])/s]
    else:s=np.sqrt(1+R[2,2]-R[0,0]-R[1,1])*2;q=[(R[0,2]+R[2,0])/s,(R[1,2]+R[2,1])/s,s/4,(R[1,0]-R[0,1])/s]
    return qnorm(np.array(q))
def q2m(q):
    x,y,z,w=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def trs(n):
    M=np.eye(4)
    if 'matrix' in n:return np.array(n['matrix']).reshape(4,4).T
    S=np.diag(list(n.get('scale',[1,1,1]))+[1]);R=np.eye(4);R[:3,:3]=q2m(np.array(n.get('rotation',[0,0,0,1])));T=np.eye(4);T[:3,3]=n.get('translation',[0,0,0]);return T@R@S
class Rig:
    def __init__(s,j,B):
        s.j=j;s.B=B;s.nodes=j['nodes'];s.par={}
        for i,n in enumerate(s.nodes):
            for c in n.get('children',[]):s.par[c]=i
        sk=j['skins'][0];s.joints=sk['joints'];ibm=acc(j,B,sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
        s.names={i:s.nodes[i].get('name','') for i in range(len(s.nodes))};s.byname={v:k for k,v in s.names.items()}
        s.bindW={jn:np.linalg.inv(ibm[k]) for k,jn in enumerate(s.joints)}
        mi=[i for i,n in enumerate(s.nodes) if n.get('skin')==0][0];Q=np.array([0,0,0,1.0]);k=mi  # kaplama düğümünün dünya dönüşü (Z-yukarı bağlama -> Y-yukarı dünya)
        chain=[]
        while k is not None:chain.append(k);k=s.par.get(k)
        for k in reversed(chain):Q=qmul(Q,np.array(s.nodes[k].get('rotation',[0,0,0,1.0])))
        s.mq=Q
        s.pos={jn:qrot(Q,s.bindW[jn][:3,3]) for jn in s.joints};s.rq={jn:qnorm(qmul(Q,m2q(s.bindW[jn]))) for jn in s.joints}
    def anim(s,name):
        for a in s.j['animations']:
            if a['name'].split('|')[-1]==name or a['name']==name:return a
        raise SystemExit('klip yok: '+name+' | var: '+', '.join(x['name'].split('|')[-1] for x in s.j['animations']))
    def sample(s,a,t):
        """t anında her düğümün yerel dönüşü; bağlı olmayan kanallar bind (düğüm) değerinde kalır. Dünya dönüşlerini döndürür."""
        ch={}
        for c in a['channels']:
            sm=a['samplers'][c['sampler']];ti=acc(s.j,s.B,sm['input'])[:,0];vo=acc(s.j,s.B,sm['output']);ch[(c['target']['node'],c['target']['path'])]=(ti,vo)
        return ch
    def world_rots(s,ch,t,nodes):
        R={}
        def local(i,path,dflt):
            k=(i,path)
            if k not in ch:return dflt
            ti,vo=ch[k];
            if t<=ti[0]:return vo[0]
            if t>=ti[-1]:return vo[-1]
            h=int(np.searchsorted(ti,t))-1;u=(t-ti[h])/(ti[h+1]-ti[h])
            return qslerp(qnorm(vo[h]),qnorm(vo[h+1]),u) if path=='rotation' else vo[h]+(vo[h+1]-vo[h])*u
        def w(i):
            if i in R:return R[i]
            n=s.nodes[i];q=qnorm(np.array(local(i,'rotation',n.get('rotation',[0,0,0,1]))))
            R[i]=qmul(w(s.par[i]),q) if i in s.par else q;return R[i]
        for i in nodes:w(i)
        return R
def sides(rig,bone):
    """.L/.R adlı kaynak kemik -> (taraf, düğüm). Taraf bağlama dünya x işaretinden: x>0 = bizim R."""
    out={}
    for nm in (bone+'.L',bone+'.R'):
        if nm in rig.byname:
            i=rig.byname[nm];out['R' if rig.pos[i][0]>0 else 'L']=i
    return out
def plan(rig):
    """parça adı -> (kaynak düğüm, Sb)"""
    pl={}
    for src,part in MAP:
        if part in ('hips','chest','head'):pl[part]=(rig.byname[src],np.array([0,0,0,1.0]));continue
        for sd,i in sides(rig,src).items():
            cn=rig.byname[CHILD[part][:-0] if False else CHILD[part]+('.L' if rig.names[i].endswith('.L') else '.R')] if CHILD[part]+'.L' in rig.byname else None
            d=rig.pos[cn]-rig.pos[i];pl[part+sd]=(i,qarc(d,np.array(REST_DIR[part],float)))
    return pl
def cmd_kemik(p):
    j,B=load(p);rig=Rig(j,B)
    def pr(i,d):
        if i in rig.joints:print('  '*d+rig.names[i],' bağlama konumu=%s'%np.round(rig.pos[i],3))
        for c in rig.nodes[i].get('children',[]):pr(c,d+(1 if i in rig.joints else 0))
    pr(0,0)
    L=rig.byname.get('Shoulder.L');print('\nYön: Shoulder.L bağlama x=%.3f -> %s'%(rig.pos[L][0],'+z bakar (eşleme beklenen gibi)' if rig.pos[L][0]>0 else '-z bakar: 180° y düzeltmesi gerekir'))
    print('\nÖnerilen eşleme (kaynak -> bizim parça):')
    for k,(i,sb) in plan(rig).items():print('  %-8s <- %-12s Sb(x,y,z,w)=%s'%(k,rig.names[i],np.round(sb,3)))
    print('\nKlipler:',', '.join(a['name'].split('|')[-1] for a in j['animations']))
def cmd_cevir(p,klip,ad,fps,cikti):
    j,B=load(p);rig=Rig(j,B);pl=plan(rig);a=rig.anim(klip);ch=rig.sample(a,0)
    dur=max(float(ti[-1]) for ti,_ in ch.values());n=int(round(dur*fps))  # döngü: son kare = ilk kare, atılır
    nodes=[i for i,_ in pl.values()]
    restW=rig.rq  # bağlama dünya dönüşü
    parts=[k for k in OUT_ORDER if k in pl];frames={k:[] for k in parts}
    for f in range(n):
        W=rig.world_rots(ch,f/fps,nodes);D={}
        for k in parts:
            i,sb=pl[k];d=qmul(W[i],qinv(restW[i]));D[k]=qnorm(qmul(d,qinv(sb)))  # hedef dünya dönüşü = W_anim * (Sb*W_rest)^-1: kaynak kemik 'bizim dinlenme yönüne sarkmış' hâlinden animdeki hâline
        for k in parts:
            base=k[:-1] if k[-1] in 'LR' and k not in('hips','chest','head') else k;sd=k[-1] if base!=k else ''
            pa=PARENT[base];loc=D[k] if pa is None else qmul(qinv(D[pa+sd if pa not in('hips','chest','head') else pa]),D[k])
            loc=qnorm(loc);
            if f and np.dot(loc,frames[k][-1])<0:loc=-loc
            frames[k].append(loc)
    # bizim rig'in L parçası x<0'da (sd=-1); kaynak taraf anahtarı x işaretine göre kuruldu (R = x>0), eşleşir.
    q=lambda v:[int(round(c*32767)) for c in v]
    out={'ad':ad,'kaynak':'Quaternius adventurer, klip '+klip+' (CC0)','fps':fps,'kare':n,'sure':round(n/fps,4),'olcek':32767,'parca':parts,
         'veri':{k:[c for fr in frames[k] for c in q(fr)] for k in parts}}
    cikti=cikti or os.path.join(ROOT,'assets','anim',ad+'.json');os.makedirs(os.path.dirname(cikti),exist_ok=True)
    s=json.dumps(out,separators=(',',':'));open(cikti,'w').write(s);print('yazıldı',cikti,len(s),'bayt,',n,'kare,',round(n/fps,2),'sn,',len(parts),'parça')
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('cmd',choices=['kemik','cevir']);ap.add_argument('glb');ap.add_argument('--klip');ap.add_argument('--ad');ap.add_argument('--fps',type=int,default=30);ap.add_argument('--cikti')
    A=ap.parse_args()
    if A.cmd=='kemik':cmd_kemik(A.glb)
    else:
        if not A.klip or not A.ad:sys.exit('--klip ve --ad gerekli')
        cmd_cevir(A.glb,A.klip,A.ad,A.fps,A.cikti)
