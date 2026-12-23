#!/usr/bin/env python3
"""875 · Kıvılcım Oku'nun yeni sesi: çatırtılı boşalma, element uğultusu, taş mahzende yankı (Emre, 23 Ara 2026).
Kaynaklar yalnız CC0: assets/combat-audio frost1, ice, flame1, spark (docs/combat-audio-sources.md), assets/ash580 e08, w07, e05 (CREDITS.md), assets/snd Kenney boom2, exC, lfEx, glassH, field, ffield.
ElevenLabs kaydı kullanılmaz. Çatırtı taneleri gerçek buz/cam/alev kırıklarından kesilir, ark ve yankı burada hesaplanır.
Katmanlar ayrı dosyadır; 875_kivilcim.js çalarken karıştırır: a atış · i isabet · g üçüncü/kritik vuruş (kendi yankısıyla) · y yankı kuyruğu.
Kullanım: python3 tools/ses875.py [--deneme klasör]   (numpy ve ffmpeg gerekir)"""
import json,os,re,subprocess,sys
import numpy as np
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100
SMP=json.loads(re.search(r'SMPB64=(\{.*?\});',open(KOK+'/src/js/veri/01b_samples.js',encoding='utf8').read(),re.S)[1])
def oku(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def kay(k,i=0): return bas(oku(KOK+'/'+SMP[k][i%len(SMP[k])][1:]))
def dos(y): return bas(oku(KOK+'/assets/'+y))
def bas(a): j=np.argmax(np.abs(a)>np.abs(a).max()*.1);return a[max(0,j-20):]
def hiz(a,r): return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
def bant(a,l,h,d=4):
    S=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/SR);return np.fft.irfft(S/(1+(l/np.maximum(f,1))**d)/(1+(f/h)**d),len(a))
def birim(a): return a/(np.abs(a).max()+1e-9)
def zarf(n,sure,atak=.0006): t=np.arange(n)/SR;return np.minimum(1,t/atak)*np.exp(-t/sure)
def kat(o,a,g,ms=0,yer=0.):
    """o: (n,2); yer -1 sol, 1 sağ (eşit güç)"""
    i=int(ms*SR/1000);n=min(len(a),len(o)-i)
    if n<=0:return
    k=(yer+1)*np.pi/4;o[i:i+n]+=g*a[:n,None]*np.array([np.cos(k),np.sin(k)])*1.414
def taneler():
    """gerçek kırılmalardan kısa, sert başlangıçlı taneler"""
    T=[]
    for a in[dos('combat-audio/frost1.mp3'),dos('combat-audio/ice.mp3'),dos('combat-audio/spark.mp3'),dos('combat-audio/flame1.mp3'),kay('glassH',0),kay('glassH',2),kay('exC')]:
        a=bant(a,1400,16000);e=np.abs(a);w=int(.0015*SR);z=np.convolve(e,np.ones(w)/w,'same');d=np.diff(z,prepend=0);son=-9999
        for j in np.argsort(-d)[:4000:1]:
            if len(T)>160:break
            if any(abs(j-q)<int(.006*SR) for q,_ in T[-14:]):continue
            p=a[max(0,j-30):j+int(.018*SR)]
            if len(p)>300:T.append((j,birim(p)*np.exp(-np.arange(len(p))/SR/.0045)))
            if sum(1 for _ in T)%23==0:break
    return[p for _,p in T]
TANE=taneler()
def catirti(rs,sure,yog0,yog1,ton=1.,genis=.8):
    """ark çatırtısı: seyrekleşen, kümelenen boşalmalar; ağır kuyruklu şiddet, her tane ayrı yer ve perdede. Dönen: (n,2)"""
    n=int(sure*SR);o=np.zeros((n,2));t=0.
    while t<sure:
        k=t/sure;y=yog0*(yog1/yog0)**k;t+=rs.exponential(1/y)
        for _ in range(1+(rs.random()<.42)*rs.integers(1,5)):
            g=min(1. if t<.03 else .55,.14*(rs.pareto(1.6)+1))*(1-k)**1.25;f=ton*rs.uniform(.55,1.7);p=hiz(TANE[rs.integers(len(TANE))],f)
            if rs.random()<.5:  # sentetik iğne: 0,3 ms'lik darbe, tek rezonans
                m=int(.007*SR);q=np.arange(m)/SR;p=np.sin(2*np.pi*rs.uniform(1900,7800)*ton*q)*np.exp(-q/rs.uniform(.0004,.0016));p[:12]+=rs.uniform(-1,1,12)
            kat(o,p,g,t*1000,rs.uniform(-genis,genis));t+=rs.uniform(.0012,.007)
    return o
def ark(rs,n,f0,f1,sure,kap=105.):
    """elektrik arkı: düşen, titreyen iki testere, şebeke uğultusuyla kapılanır ve rastgele kopar"""
    t=np.arange(n)/SR;f=f1+(f0-f1)*np.exp(-t/.05);jit=np.interp(t,np.arange(0,n/SR+.02,.004),rs.normal(0,.05,len(np.arange(0,n/SR+.02,.004))));ph=np.cumsum(f*(1+jit))/SR
    a=np.tanh(2.6*(2*(ph%1)-1))+.6*np.tanh(2.6*(2*((ph*1.497)%1)-1));kp=np.clip(3*np.sin(2*np.pi*kap*t+2*np.sin(2*np.pi*7*t)),-.15,1)
    kop=np.interp(t,np.arange(0,n/SR+.02,.011),rs.uniform(.15,1,len(np.arange(0,n/SR+.02,.011))));return a*kp*kop*np.exp(-t/sure)*np.minimum(1,t/.0015)
def saplama(rs,n,ust=15000):
    """boşalma başlangıcı: tek örnekte açılan N dalgası + parlak yırtılma"""
    a=np.zeros(n);m=int(.0011*SR);a[:m]=np.linspace(1,-1,m);y=bant(rs.standard_normal(n),700,ust,2)*(np.exp(-np.arange(n)/SR/.0045)+.34*np.exp(-np.arange(n)/SR/.026));return birim(a*.8+birim(y))
def alt(n,f0,f1,sure,ink=.035): t=np.arange(n)/SR;return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t/ink))/SR)*np.minimum(1,t/.002)*np.exp(-t/sure)
def cinlama(rs,n,kok,sure):
    """elementin kendi sesi: uyumsuz cam kısmileri, ark kapısıyla titrer; silah sesi gibi kalmasın"""
    t=np.arange(n)/SR;o=np.zeros(n)
    for r,g in((1,1.),(1.592,.7),(2.306,.55),(3.41,.4),(4.87,.25)): o+=g*np.sin(2*np.pi*kok*r*(t+.012*np.exp(-t/.04))+rs.uniform(0,6))*np.exp(-t/(sure/r**.6))
    return o*(.62+.38*np.sin(2*np.pi*47*t+rs.uniform(0,6)))*np.minimum(1,t/.004)
def ruzgar(rs,n,f0,f1,sure):
    """okun yırttığı hava: süpürülen dar bant"""
    o=np.zeros(n);w=rs.standard_normal(n);t=np.arange(n)/SR;c=f1+(f0-f1)*np.exp(-t/.09);x=y=0.;g=np.minimum(1,2*np.sin(np.pi*c/SR))
    for i in range(n): x+=g[i]*y;y+=g[i]*(w[i]-x-.55*y);o[i]=y
    return birim(o)*np.minimum(1,t/.006)*np.exp(-t/sure)
def tas_ir(tohum,kuyruk,ilk=.018):
    """taş mahzen: seyrek ilk yansımalar + tizi önce sönen dağınık kuyruk, iki kulak ayrı"""
    rs=np.random.default_rng(tohum);n=int(SR*kuyruk*1.5);t=np.arange(n)/SR;ir=np.zeros((n,2))
    for c in(0,1):
        for l,h,r in((110,420,1.),(420,1700,.74),(1700,6500,.40)): ir[:,c]+=bant(rs.standard_normal(n),l,h)*np.exp(-6.9*t/(kuyruk*r))*(1 if l<400 else .92)
        ir[:,c]*=np.clip((t-ilk)/.05,0,1)
        for _ in range(9): j=int(rs.uniform(ilk*.6,.085)*SR);ir[j,c]+=rs.choice([-1,1])*rs.uniform(1.5,4.5)*np.exp(-j/SR/.05)
    return ir/np.sqrt((ir**2).sum(0)).max()
def evr(a,ir):
    n=len(a)+len(ir);return np.stack([np.fft.irfft(np.fft.rfft(a[:,c],n)*np.fft.rfft(ir[:,c],n),n)for c in(0,1)],1)
def yanki(a,ms,adet,g,l=260,h=3000):
    """ayırt edilen yankı: her dönüş daha boğuk, kulak değiştirir"""
    n=len(a)+int(adet*ms*1.25*SR/1000);o=np.zeros((n,2));t=0
    for k in range(adet):
        t+=ms*(1+.17*k);q=bant(a.mean(1),l,h*.72**k);kat(o,q,g*.6**k,t,.62*(-1)**k)
    return o
def topla(*A):
    n=max(len(a)for a in A);o=np.zeros((n,2))
    for a in A:o[:len(a)]+=a
    return o
def don(o,g): return np.tanh(g*o/np.abs(o).max())/np.tanh(g)
def guc(o): return np.sqrt((o[:int(.18*SR)]**2).mean())+1e-9
def esitle(o,tepe,hedef=.30):
    """değişik kayıtlar aynı yükseklikte duyulsun: ilk 180 ms, 200 Hz üstü ortalama güç hedefe gelene dek yumuşak sınırla"""
    for d in np.arange(1.,7,.2):
        q=np.tanh(d*o);q/=np.abs(q).max()
        if np.sqrt((bant(q.mean(1),200,16000)[:int(.18*SR)]**2).mean())*tepe/.84>=hedef*.62:break
    return q
def karis(C,G,sure,ir,db_g,db_w,doy=1.9,tepe=.84,son=.08,Y=None,db_y=0.):
    """C çatırtı yolu, G gövde yolu: ayrı doyurulur (bas çatırtıyı ezmesin), sonra C'ye göre dB ile eşlenir; W oda, Y sayılan yankı"""
    n=int(sure*SR);z=lambda a:a[:n] if len(a)>=n else np.pad(a,((0,n-len(a)),(0,0)))
    C=don(C,doy);G=don(G,doy);G*=guc(C)/guc(G)*10**(db_g/20);K=topla(C,G);w=evr(K,ir);w*=guc(K)/(np.sqrt((w[:int(.3*SR)]**2).mean())+1e-9)*10**(db_w/20);o=topla(z(K),z(w))
    if Y is not None:Y=Y(K);o=topla(o,z(Y*guc(K)/(np.sqrt((Y**2).max())/4+1e-9)*10**(db_y/20)))
    o=np.stack([bant(o[:,c],48,17000)for c in(0,1)],1);o=esitle(o/np.abs(o).max(),tepe);m=int(son*SR);o[-m:]*=(np.linspace(1,0,m)**2)[:,None];return o*tepe/np.abs(o).max()
P4=[1,.93,1.07,.97]
def ses(tur,i):
    rs=np.random.default_rng(87500+i+{'a':0,'i':20,'g':40,'y':60}[tur]);p=P4[i%4];yol=lambda s:np.zeros((int(s*SR),2))
    if tur=='a':# atış: yırtılma, ark, giden hava, kısa taş yansıması
        C=yol(.5);G=yol(.5);n=len(C);kat(C,saplama(rs,n),.8);kat(C,saplama(rs,n,11000),.4,rs.uniform(9,14),.5);C=topla(C,catirti(rs,.42,210,30,1.05)*1.05)
        kat(C,birim(bant(ark(rs,n,2600*p,420*p,.10),900,9000)),.42,1,-.3);kat(C,ruzgar(rs,n,6200*p,900,.12),.26,2);kat(C,birim(cinlama(rs,n,655*p,.055)),.16,3,.25)
        kat(G,birim(bant(ark(rs,n,900*p,150*p,.13,92),170,1900)),.62,3,.35);kat(G,alt(n,210*p,74*p,.07),.7,1);b=hiz(kay('boom2',i),1.35*p);kat(G,birim(bant(b,110,1000))*zarf(len(b),.09),.7,2)
        return karis(C,G,.62,tas_ir(11+i,.5),-3.5,-9.)
    if tur=='i':# isabet: çatlama, hedefte gezinen çatırtı, gövde
        C=yol(.75);G=yol(.75);n=len(C);kat(C,saplama(rs,n,13500),.8);kat(C,saplama(rs,n,9000),.6,rs.uniform(17,26),rs.choice([-.6,.6]));C=topla(C,catirti(rs,.66,250,20,.94,1.)*1.15)
        kat(C,birim(bant(ark(rs,n,2100*p,300*p,.12,120),700,8000)),.36,20,-.4);kat(C,birim(cinlama(rs,n,520*p,.075)),.16,4,-.25);f=hiz(dos('combat-audio/frost1.mp3'),1.2*p);kat(C,birim(bant(f,1300,13000))*zarf(len(f),.09),.55,1)
        kat(G,birim(bant(ark(rs,n,760*p,118*p,.16,100),150,1700)),.6,3,.3);kat(G,alt(n,170*p,60*p,.11),.85,1);b=hiz(kay('boom2',i+1),1.08*p);kat(G,birim(bant(b,85,800))*zarf(len(b),.17),.8,3)
        return karis(C,G,.82,tas_ir(31+i,.6),-2.5,-8.)
    if tur=='g':# üçüncü vuruş: üst üste çatlayan gök, yuvarlanan gümbürtü, taş duvarlardan dönen yankı
        C=yol(1.5);G=yol(1.7);n=len(C);m=len(G);t=0
        for k in range(6): kat(C,saplama(rs,int(.2*SR),15500-1300*k),(1.,.78,.86,.6,.45,.32)[k],t,(0,-.7,.6,-.35,.8,-.8)[k]);t+=rs.uniform(15,46)
        C=topla(C,catirti(rs,1.35,330,18,.9,1.)*1.35);kat(C,birim(bant(ark(rs,n,2700*p,260*p,.26,100),800,8500)),.40,2,-.3);kat(C,birim(cinlama(rs,n,392*p,.17)),.18,6,.3)
        kat(G,birim(bant(ark(rs,m,900*p,82*p,.32,88),110,1600)),.6,8,.4);kat(G,alt(m,150*p,42*p,.26,.07),.95,3);b=hiz(kay('boom2',i),.82*p);kat(G,birim(bant(b,60,800)),.9,5);b=hiz(kay('lfEx',i),.92);kat(G,birim(bant(b,50,520)),.55,40)
        q=np.arange(m)/SR;g=bant(rs.standard_normal(m),60,380)*np.interp(q,np.arange(0,1.9,.085),rs.uniform(.2,1,23))*np.minimum(1,q/.06)*np.exp(-q/.45);kat(G,birim(g),.66,30)
        return karis(C,G,2.3,tas_ir(51+i,1.6),-1.8,-7.5,2.2,.88,.5,lambda K:yanki(K[:int(.13*SR)],172,5,1.,260,5000),.5)
    # y: yalnız yankı; kuru vuruş yok, atış/isabet üstüne ayrı kazançla biner
    C=yol(.2);n=len(C);kat(C,saplama(rs,n,11000),1.);C=topla(C,catirti(rs,.17,230,60,.92)*.9);kat(C,birim(bant(ark(rs,n,900*p,160*p,.08),200,5200)),.5);kat(C,alt(n,190,80,.05),.4);kat(C,birim(cinlama(rs,n,588*p,.05)),.2)
    e=yanki(C[:int(.12*SR)],138*p,5,1.,280,5200);w=evr(topla(C*.5,e*.6),tas_ir(71+i,1.3,.03));o=topla(e,w*.5*np.abs(e).max()/np.abs(w).max())[:int(1.55*SR)]
    o=np.stack([bant(o[:,c],150,12000)for c in(0,1)],1);m=int(.45*SR);o[-m:]*=(np.linspace(1,0,m)**2)[:,None];return o*.8/np.abs(o).max()
PLAN=(('a',4),('i',4),('g',3),('y',3))
if __name__=='__main__':
    den=sys.argv[sys.argv.index('--deneme')+1] if '--deneme' in sys.argv else None;top=0
    for tur,adet in PLAN:
        for i in range(adet):
            a=ses(tur,i).astype(np.float32);y=(den or KOK+'/assets/kivilcim875')+f'/{tur}{i+1}.mp3'
            subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a','112k','-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact',y],input=a.tobytes(),check=True);top+=os.path.getsize(y)
            if den:subprocess.run(['ffmpeg','-v','error','-y','-i',y,y[:-4]+'.wav'],check=True)
    print('toplam KB',top//1024)
