"""Beş aday vuruş sesi seti (Emre seçecek). SES1151_KAYNAK=<npm game-sound-effects@0.2.6 public/sounds> python3 tools/ses5_aday.py KLASÖR"""
import sys,os,subprocess
import numpy as np
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';H=os.environ['SES1151_KAYNAK'];CIK=sys.argv[-1]
sys.path.insert(0,K+'tools');import ses1151 as m
SR=m.SR;yk,hiz,B,son,kat=m.yk,m.hiz,(lambda a,l,h:m.bant(a,l,h,2)),m.son,m.kat
O,KI,KR,FS=m.O,m.KI,m.KR,m.FS
def Y(s):return np.zeros(int(s*SR))
def al(k,i):return m.al(k,i)
def h5(k):return m.bas(m.oku('heavy589/'+k))
def bit(o,tepe=.9,k=1.15,alt=45):
    o=m.bant(o,alt,16000,2);o=m.doy(o,k);n=int(.06*SR);o[-n:]*=np.linspace(1,0,n)**2;return o*tepe/np.abs(o).max()
et=lambda i:yk(FS+'chop_food-%d'%(4,5,6)[i%3]);isl=lambda i:yk(O+'squish-%d'%(1,3,5,4)[i%4]);yum=lambda i,g='medium':yk(KI+'impactPunch_%s_00%d'%(g,i%5))
dal=lambda i:yk(O+'twig_snap-%d'%(i%2+1));bal=lambda i:yk(O+'wood_chop-%d'%(3,2,4,5)[i%4]);bic=lambda i:yk(KR+('knifeSlice','knifeSlice2')[i%2]);cek=lambda i:yk(KR+'drawKnife%d'%(i%3+1))
lev=lambda i,g='heavy':yk(KI+'impactPlate_%s_00%d'%(g,i%5));met=lambda i,g='heavy':yk(KI+'impactMetal_%s_00%d'%(g,i%5));zin=lambda i:yk(O+'chain-%d'%(i%4+1))
yer=lambda i:yk(O+'ground_slam-%d'%(i%5+1));kum=lambda i:yk(KR+'cloth%d'%(i%3+1));der=lambda:yk(KR+'dropLeather');cel=lambda i:m.ca('steel%d'%(i%3+1));sap=lambda:m.ca('pierce1');kut=lambda i:m.ca('mass%d'%(i%3+1))
yum2=lambda i:yk(KI+'impactSoft_heavy_00%d'%(i%5));tas=lambda i:yk(KI+'impactMining_00%d'%(i%5))
hava=lambda r:hiz(m.oku('combat-audio/sliceair'),r)
def K_(sure,L,oda=0,kuy=.08,k=1.15,alt=45,s=1):
    o=Y(sure)
    for a,g,ms in L:kat(o,a,g,ms)
    if oda:o=m.salon(o,np.random.default_rng(s),oda,kuy)
    return bit(o,k=k,alt=alt)
v=lambda i:(1,.96,1.04,.98)[i%4]
PAR={}
def h(k,i):
    """heavy589 dosyasındaki i. çekim: sessizlikten bölünür"""
    if k not in PAR:
        a=m.oku('heavy589/'+k);w=int(.01*SR);e=np.array([np.abs(a[q:q+w]).max() for q in range(0,len(a)-w,w)]);o=e>e.max()*.004;L=[];b=None;z=0
        for q,x in enumerate(o):
            if x:
                if b is None:b=q
                z=0
            elif b is not None:
                z+=1
                if z>=6:L.append((b,q-z+1));b=None
        if b is not None:L.append((b,len(o)))
        PAR[k]=[m.bas(a[p*w:r*w]) for p,r in L if r-p>12] or [a]
    L=PAR[k];return L[i%len(L)]
gov=lambda i:yk(O+'chop_food-1');tok=lambda i:yk(O+'chop_food-%d'%(1,3)[i%2]);dog=lambda i:yk(O+'chop_food-2',.0,.35);tap=lambda i:yk(O+'slap-1');toz=lambda i:yk(O+'dig-1');cat=lambda i:yk(O+'eat-%d'%(1,3,5,2)[i%4],0,.22);sic=lambda i:yk(O+'splash-%d'%(1,5,2)[i%3])
isl=lambda i:yk(O+'squish-%d'%(2,1,3)[i%3]);dem=lambda i:yk(O+'hammer-%d'%(3,5,4)[i%3]);kal=lambda i:m.ca('guard%d'%(i%3+1));bal=lambda i:yk(O+'wood_chop-%d'%(2,4)[i%2]);cok=lambda i:yk(O+'ground_slam-5')
EZ,YIK,KEM,ZIR,TASP,YAR,HUK='d04_ezme','d08_yikim','d03_kemik_catlama','d06_zirh_darbe','d05_tas_parcalanma','e02_zirh_yarilmasi','e01_kilicin_hukmu'
def ruz(r,i=0):
    """savuruş: gerçek yırtılan kumaş ve bıçak sürtmesi; tonal ıslık yok"""
    a=B(hiz(bic(i),r),500,9000);n=int(.2*SR);a=a[:n]*np.sin(np.pi*np.linspace(0,1,min(n,len(a))))**2;return a
S={}
# 1 Kasap
S['1']=dict(sav=lambda i:K_(.35,[(ruz(.8,i),1,0)],k=1),
 kes=lambda i:K_(.45,[(son(hiz(et(i),v(i)),.13,.05),1,0),(son(tok(i),.1),.75,1),(son(B(bic(i),1500,13000),.04),.3,0),(B(isl(i),300,9000),.38,18)],s=i),
 agir=lambda i:K_(.8,[(son(hiz(et(i+1),.9),.2,.08),1,0),(son(h(EZ,i),.18,.06),.9,2),(son(dal(i),.1,.03),.5,16),(B(sic(i),500,9000),.3,55)],s=i),
 zirh=lambda i:K_(.5,[(son(kal(i),.12,.03),.9,0),(son(tok(i),.1),.8,1),(son(et(i),.08,.02),.5,8)],s=i),
 kemik=lambda i:K_(.6,[(dal(i),.8,0),(son(bal(i),.12),.9,1),(son(tok(i),.12),1,1),(cat(i+1),.4,40)],s=i),
 oldur=lambda i:K_(1.1,[(hiz(et(i),.85),1,0),(son(h(EZ,i+1),.3,.12),1,2),(son(dal(i),.12,.04),.7,20),(cat(i),.5,48),(B(sic(i+1),400,9000),.4,90)],s=i))
# 2 Soğuk çelik
S['2']=dict(sav=lambda i:K_(.35,[(ruz(1.05,i),1,0)],k=1),
 kes=lambda i:K_(.45,[(son(B(dem(i),1200,14000),.05,.01),.6,0),(son(B(bic(i),900,14000),.09,.03),.6,2),(son(et(i),.1,.04),.9,3),(son(tok(i),.08),.6,1)],oda=.02,s=i),
 agir=lambda i:K_(.8,[(son(h(ZIR,i),.16,.05),.8,0),(son(hiz(et(i),.92),.16,.06),1,3),(son(B(cek(i),1200,13000),.14,.03),.4,12),(son(tok(i),.12),.8,1)],oda=.03,s=i),
 zirh=lambda i:K_(.7,[(h(ZIR,i+1),1,0),(son(kal(i),.14,.03),.8,1),(son(B(dem(i),700,14000),.08),.6,0),(B(zin(i),1500,12000)[:int(.25*SR)],.14,55)],oda=.03,s=i),
 kemik=lambda i:K_(.55,[(dal(i),.8,3),(son(B(dem(i+1),1500,14000),.04),.35,0),(son(bal(i),.1),.8,2),(son(tok(i),.1),.9,1)],oda=.02,s=i),
 oldur=lambda i:K_(1.3,[(son(h(YAR,i),.4,.15),.9,0),(son(hiz(et(i),.88),.2,.1),1,3),(son(tok(i),.14),.8,1),(B(isl(i),300,9000),.4,40),(B(zin(i),1200,11000)[:int(.35*SR)],.16,190)],oda=.03,s=i))
# 3 Ağır darbe
S['3']=dict(sav=lambda i:K_(.4,[(ruz(.55,i),1,0)],k=1),
 kes=lambda i:K_(.6,[(son(h(EZ,i),.2,.06),1,0),(son(hiz(tok(i),.85),.14),1,1),(son(hiz(et(i),.88),.12,.05),.8,3)],k=1.6,alt=36,s=i),
 agir=lambda i:K_(1.1,[(son(h(YIK,i),.32,.1),1,0),(son(hiz(tok(i),.75),.2),1,1),(son(h(EZ,i+1),.25,.1),.8,3),(son(dal(i),.1),.35,20)],oda=.03,k=1.8,alt=34,s=i),
 zirh=lambda i:K_(.9,[(son(hiz(h(ZIR,i),.85),.25,.08),1,0),(son(hiz(tok(i),.8),.18),1,1),(son(h(EZ,i),.14),.5,2)],k=1.6,alt=36,s=i),
 kemik=lambda i:K_(.8,[(son(h(KEM,i),.25,.08),1,0),(son(hiz(tok(i),.85),.14),.9,1),(dal(i),.7,10)],k=1.5,alt=38,s=i),
 oldur=lambda i:K_(1.6,[(son(h('e06_boss_yersarsintisi',i),.5,.15),1,0),(son(h('e03_kemik_ezilmesi',i),.45,.2),1,3),(son(hiz(tok(i),.65),.25),1,1)],oda=.03,k=2,alt=32,s=i))
# 4 Kuru ve yakın
S['4']=dict(sav=lambda i:K_(.25,[(son(ruz(1.3,i),.08,.08),1,0)],k=1),
 kes=lambda i:K_(.28,[(son(hiz(et(i),1.03*v(i)),.07,.04),1,0),(son(tok(i),.05),.7,0)],k=1,alt=70,s=i),
 agir=lambda i:K_(.36,[(son(et(i+1),.1,.06),1,0),(son(tok(i),.09),1,1),(son(tap(i),.05),.4,2)],k=1,alt=55,s=i),
 zirh=lambda i:K_(.3,[(son(kal(i),.07,.02),1,0),(son(dem(i),.05),.5,1),(son(tok(i),.05),.5,1)],k=1,alt=70,s=i),
 kemik=lambda i:K_(.35,[(son(dal(i),.08,.04),.8,0),(son(bal(i),.07),.8,1),(son(tok(i),.07),.8,1)],k=1,alt=60,s=i),
 oldur=lambda i:K_(.6,[(son(hiz(et(i),.92),.14,.08),1,0),(son(tok(i),.12),1,1),(son(dal(i),.09),.55,14),(cat(i),.4,44)],k=1,alt=55,s=i))
# 5 Mahzen yankısı
S['5']=dict(sav=lambda i:K_(.6,[(ruz(.75,i),1,0)],oda=.06,kuy=.18,k=1),
 kes=lambda i:K_(1.0,[(son(hiz(et(i),.95*v(i)),.14,.06),1,0),(son(tok(i),.12),.9,1),(son(B(bic(i),1000,13000),.06),.35,0)],oda=.18,kuy=.2,k=1.3,s=i),
 agir=lambda i:K_(1.6,[(son(h(YIK,i),.26,.08),.9,0),(son(hiz(et(i+1),.86),.18,.08),1,1),(son(hiz(tok(i),.85),.16),1,1),(son(dal(i),.1),.45,20)],oda=.22,kuy=.32,k=1.5,alt=36,s=i),
 zirh=lambda i:K_(1.4,[(h(ZIR,i),1,0),(son(kal(i),.12,.03),.8,1),(son(hiz(tok(i),.9),.12),.8,1)],oda=.2,kuy=.3,k=1.3,s=i),
 kemik=lambda i:K_(1.2,[(son(h(KEM,i),.2,.06),.9,0),(dal(i),1,3),(cat(i),.35,60)],oda=.18,kuy=.24,s=i),
 oldur=lambda i:K_(2.0,[(son(h('e03_kemik_ezilmesi',i),.4,.15),1,0),(son(hiz(et(i),.8),.25,.1),1,2),(son(h('e06_boss_yersarsintisi',i),.35,.1),.7,2)],oda=.26,kuy=.45,k=1.6,alt=34,s=i))
def dus(i):return K_(.9,[(son(h(EZ,i+2),.2,.08),1,90),(son(hiz(tok(i),.8),.12),.8,92),(toz(i)[:int(.35*SR)],.3,120),(kum(i),.4,40),(B(zin(i),1300,11000)[:int(.25*SR)],.12,120)],s=i)
def sahne(d):
    o=Y(8.4);G=dict(sav=.13,kes=.62,agir=.85,zirh=.75,kemik=.7,oldur=.95)
    P=[('kes',.45,0),('kes',1.05,1),('agir',1.85,0),('zirh',2.9,0),('zirh',3.45,1),('kemik',4.3,0),('kemik',4.85,1),('kes',5.6,2),('oldur',6.45,0)]
    for t,s,i in P:
        for n,g,q in((d['sav'](i),G['sav']*(1.5 if t in('agir','oldur') else 1),s-.17),(d[t](i),G[t],s)):
            a=int(q*SR);n=n[:len(o)-a];o[a:a+len(n)]+=n*g
    a=int(6.75*SR);n=dus(0);o[a:a+len(n)]+=n*.35;return o
def yaz(a,y):
    if len(a)>SR*4:
        a=np.asarray(a,float);P=a**2;w=SR//10;e=np.sort([P[i:i+w].mean() for i in range(0,len(P)-w,w)])[-18:].mean();a=np.tanh(a*.17/np.sqrt(e))*.93
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','160k',y],input=np.asarray(a,np.float32).tobytes(),check=True)
def ton(a):
    """her 23 ms karede en güçlü dar tepenin payı; kayma: tepenin yarım ton cinsinden yolu (yalnız tonal karelerde)"""
    n=2048;h=512;T=[];F=[];E=[];f=np.fft.rfftfreq(n*2,1/SR)
    for i in range(0,min(len(a),int(.6*SR))-n,h):
        P=np.abs(np.fft.rfft(a[i:i+n]*np.hanning(n),n*2))**2;P[f<55]=0;k=int(P.argmax());t=P[max(0,k-4):k+5].sum()/(P.sum()+1e-12);T.append(t);F.append(f[k]);E.append(P.sum())
    if not E:return 9,0,0
    E=np.array(E);T=np.array(T);F=np.array(F);w=E/E.sum();ok=(T>.45)&(E>E.max()*.01);c=0
    for i in range(1,len(F)):
        if ok[i]and ok[i-1]:
            d=abs(12*np.log2(F[i]/F[i-1]));c+=d if d<4 else 0
    return round(float((w*T).sum()),2),round(c,1),int((w*F).sum())
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    for k,d in S.items():
        yaz(sahne(d),f'{CIK}/s{k}.mp3');r=[]
        for t in('kes','agir','zirh','kemik','oldur'):a=d[t](0);yaz(a*.9,f'{CIK}/s{k}_{t}.mp3');r.append((t,)+ton(a))
        print(k,r)
