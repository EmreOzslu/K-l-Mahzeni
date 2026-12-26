#!/usr/bin/env python3
"""1151 · Ağır vuruş katmanları: var olan dövüş seslerinin ÜSTÜNE binen gövde, bas ve kuyruk (Emre, 26 Ara: "ekleme yap, çok güçlü, oyuncak değil").
Yalnız gerçek kayıtlar: assets/combat-audio (Freesound CC0) assets/ash580 (OpenGameArt CC0) ve npm game-sound-effects 0.2.6 seçmesi (Kenney, OpenGameArt, FSD50K CC0). Osilatör yok; bas, gerçek darbenin yavaşlatılmış halidir.
Kullanım: python3 tools/ses1151.py --deneme KLASÖR (wav+mp3) | python3 tools/ses1151.py --yaz   (assets/vurus1151); ikisinde de --kaynak <npm game-sound-effects@0.2.6 public/sounds>. numpy ve ffmpeg gerekir."""
import os,subprocess,sys
import numpy as np
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100;HAZ={}
def oku(f):
    if f not in HAZ:HAZ[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',KOK+'/assets/'+f+'.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
    return HAZ[f]
def bas(a):
    j=int(np.argmax(np.abs(a)>np.abs(a).max()*.1));return a[max(0,j-30):]
def ca(k):return bas(oku('combat-audio/'+k))
BOY={}
def al(k,i,_=0):
    """ash580 dizisinin i. kaydı; boylar oyunun 580 tablosundan (48 kHz, arada 4800 örnek sessizlik)"""
    if not BOY:
        import re
        for m in re.finditer(r'^\s+([dew]\d\d):\["(\w+)","\w+",\[([\d,]+)\]',open(KOK+'/src/js/x/580_ashbelow_ses.js',encoding='utf8').read(),re.M):BOY[m[1]+'_'+m[2]]=[int(x) for x in m[3].split(',')]
    L=BOY[k];i%=len(L);b=sum(L[:i])+4800*i;a=oku('ash580/'+k);b=a[int((b/48000)*SR):int((b+L[i]+1200)/48000*SR)].copy();m=int(.01*SR);b[-m:]*=np.linspace(1,0,m);return bas(b)
def hiz(a,r):return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
def bant(a,l,h,d=4):
    n=len(a)+2048;S=np.fft.rfft(a,n);f=np.fft.rfftfreq(n,1/SR);g=1/np.sqrt((1+(l/np.maximum(f,1))**(2*d))*(1+(f/h)**(2*d)));return np.fft.irfft(S*g,n)[:len(a)]
def son(a,s,a0=.0):
    t=np.arange(len(a))/SR;return a*np.exp(-np.maximum(0,t-a0)/s)
def kat(o,a,g,ms=0):
    i=int(ms*SR/1000);n=min(len(a),len(o)-i)
    if n>0:o[i:i+n]+=g*a[:n]/(np.abs(a[:n]).max()+1e-9)
def doy(a,k):a=a/(np.abs(a).max()+1e-9);return np.tanh(k*a)/np.tanh(k)
def salon(a,rs,g,sure):
    """taş salon: ilk yansımalar + koyulaşan kuyruk"""
    n=int(SR*sure*3.2);t=np.arange(n)/SR;ir=bant(rs.standard_normal(n),140,2600,2)*np.exp(-t/sure);ir[:int(.018*SR)]=0
    for ms,q in((13,.9),(21,-.7),(34,.6),(47,-.45),(68,.35)):ir[int(ms*rs.uniform(.92,1.08)*SR/1000)]+=q*np.abs(ir).max()*7
    N=len(a)+n;w=np.fft.irfft(np.fft.rfft(a,N)*np.fft.rfft(ir,N),N)[:len(a)];return a+g*w/(np.abs(w).max()+1e-9)*np.abs(a).max()
def gum(i,r,s):
    """ağırlık: gerçek yumruk torbası ve ezme kaydı, yavaşlatılmış ve doyurulmuş"""
    n=int(.9*SR);o=np.zeros(n);kat(o,hiz(ca('mass%d'%(i%3+1)),r),1);kat(o,hiz(al('d04_ezme',i),r*1.25),.8,4);o=son(bant(o,42,210,2),s,.03);d=doy(o,5)
    return .55*o/(np.abs(o).max()+1e-9)+.8*bant(d,105,420,3)# telefonda da duyulsun: basın üst doğuşkanları
def yirt(i,p):
    """et: saplama kaydının üst üste, düzensiz aralıklı kesitleri"""
    rs=np.random.default_rng(90+i);o=np.zeros(int(.4*SR));a=bant(ca('pierce1'),260,3600);t=0
    for k in range(7):kat(o,son(hiz(a,p*rs.uniform(.62,1.15)),.035),(1-.1*k)*rs.uniform(.6,1),t);t+=rs.uniform(9,30)
    return o
def yk(ad,a0=0,a1=None):
    """dış CC0 kayıt (Kenney / OpenGameArt / Freesound-FSD50K; npm game-sound-effects 0.2.6). Ham dosyalar depoda yok, --kaynak ile verilir."""
    f=KAY+'/'+ad+'.mp3'
    if f not in HAZ:HAZ[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
    a=HAZ[f];b=a[int(a0*SR):None if a1 is None else int(a1*SR)].copy();m=min(int(.012*SR),len(b)//4);b[-m:]*=np.linspace(1,0,m);return bas(b)
O,FS,KI,KR='opengameart/','freesound/','impact-sounds/','rpg-audio/'
def sec(L,i):return L[i%len(L)]
def et(i):return yk(FS+'chop_food-%d'%sec((4,5,6),i))# gerçek et doğrama
def islak(i):return yk(O+'squish-%d'%sec((2,1,3,5,4),i))
def yumruk(i):return yk(KI+'impactPunch_heavy_00%d'%(i%5))
def dal(i):return son(yk(O+'twig_snap-%d'%(i%2+1)),.13,.06)# kemik: kırılan dal
def balta(i):return yk(O+'wood_chop-%d'%sec((3,2,4,5),i))
def biley(i):return yk(KR+sec(('knifeSlice','knifeSlice2','drawKnife1','drawKnife2'),i))
def kan(i):return yk(O+'splash-%d'%sec((5,1,2),i))
def levha(i):return yk(KI+'impactPlate_heavy_00%d'%(i%5))
def yer(i):return yk(O+'ground_slam-%d'%(i%5+1))
def bitir(o,k,tepe=.93):
    """vuruş önde, bas destekte; hafif doyum: kaydın kendi dokusu ezilmesin"""
    b=bant(o,20,95,3);u=o-b;o=u/(np.abs(u).max()+1e-9)+.45*b/(np.abs(b).max()+1e-9)
    o=bant(o,38,15500,2);o=doy(o,k);m=int(.14*SR);o[-m:]*=np.linspace(1,0,m)**2;return o*tepe/np.abs(o).max()
SAY=dict(kes=4,bic=3,sapla=3,carp=3,ez=3,celik=4,kemik=3,tas=3,kop=3,oldur=3,dus=3,savur=3,yedin=3,ates=3,buz=3,simsek=3)
def ses(t,i):
    rs=np.random.default_rng(1151+i*7+sum(map(ord,t)));p=[1,.93,1.07,.97][i%4];Y=lambda s:np.zeros(int(s*SR));B=lambda a,l,h:bant(a,l,h,2)
    if t=='kes':# kılıç ete girer: keskin ağız, doğrama, ıslak ayrılma
        o=Y(.62);kat(o,son(B(biley(i),900,13000),.05),.42);kat(o,B(hiz(et(i),.92*p),110,12000),1.0,4);kat(o,B(hiz(islak(i),.86*p),180,9000),.62,22);kat(o,son(hiz(yumruk(i),.95*p),.12),.62,5);kat(o,gum(i,.82*p,.09),.30,5);return bitir(salon(o,rs,.05,.09),1.5)
    if t=='bic':# geniş biçme: uzun yarık, ardışık kesikler, saçılan kan
        o=Y(1.0);kat(o,son(B(hiz(biley(i+1),.8*p),700,12000),.10),.45);kat(o,B(hiz(et(i+1),.78*p),90,11000),1.0,3)
        for k,(ms,g) in enumerate(((38,.62),(84,.45),(131,.28))):kat(o,B(hiz(et(i+k),(.95-.07*k)*p),200,10000)[:int(.16*SR)]*np.linspace(1,0,int(.16*SR))[:len(B(hiz(et(i+k),(.95-.07*k)*p),200,10000)[:int(.16*SR)])],g,ms*rs.uniform(.9,1.1))
        kat(o,B(hiz(islak(0),.7*p),130,8500),.75,46);kat(o,B(kan(i),500,9000),.26,170);kat(o,hiz(yumruk(i+1),.78*p),.75,4);kat(o,gum(i,.62*p,.15),.42,4);return bitir(salon(o,rs,.08,.14),1.8)
    if t=='sapla':# saplama: sürtünen çelik, tok giriş, ıslak kapanış
        o=Y(.6);kat(o,son(B(hiz(biley(i+2),1.1*p),1100,12000),.06),.42);kat(o,hiz(ca('pierce1'),.8*p),.8,6);kat(o,B(hiz(islak(i+1),.95*p),220,9500),.72,30);kat(o,son(hiz(yumruk(i+2),1.0*p),.08),.7,6);kat(o,gum(i,.85*p,.07),.25,6);return bitir(salon(o,rs,.05,.09),1.5)
    if t=='carp':# künt çarpma: gövdeye inen ağırlık, deri ve ezilme
        o=Y(.75);kat(o,hiz(yumruk(i),.80*p),1.0);kat(o,B(hiz(balta(i),.62*p),120,5200),.55,1);kat(o,B(hiz(yk(KR+'dropLeather'),.8*p),200,8000),.45,8);kat(o,B(hiz(islak(i+2),.72*p),150,5200),.38,20);kat(o,gum(i,.66*p,.15),.5,2);return bitir(salon(o,rs,.08,.12),1.8)
    if t=='ez':# gürz bitirişi: yer sarsılır, kemik altında kırılır
        o=Y(1.15);kat(o,hiz(yer(i),.68*p),1.0);kat(o,hiz(yumruk(i+3),.62*p),.9);kat(o,B(hiz(dal(i),.75*p),350,10000),.55,16);kat(o,B(hiz(islak(0),.6*p),120,6000),.6,30);kat(o,B(hiz(et(i+2),.66*p),100,7000),.55,5);kat(o,gum(i,.54*p,.22),.6,2);return bitir(salon(o,rs,.12,.20),2.0)
    if t=='celik':# zırha iniş: levha çöker, ağız kayar, halka zırh şıkırdar
        o=Y(.95);kat(o,hiz(levha(i),.84*p),1.0);kat(o,B(hiz(al('d06_zirh_darbe',i),.9*p),200,9500),.5,2);kat(o,son(B(hiz(biley(i+2),1.2),1800,13000),.09),.34,5);kat(o,son(B(hiz(yk(O+'clang-%d'%(i%3+1)),.55*p),300,3500),.09),.20,1);kat(o,B(yk(O+'chain-%d'%(2 if i%2 else 4)),1500,12000),.20,46);kat(o,hiz(yumruk(i),.85*p),.65,3);kat(o,gum(i,.74*p,.10),.34,3);return bitir(salon(o,rs,.10,.16),1.7)
    if t=='kemik':# iskelet: kuru çatırtı, dağılan parçalar
        o=Y(.85);kat(o,B(hiz(balta(i),.9*p),200,11000),.85);kat(o,B(hiz(dal(i),.92*p),400,12000),.95,5);kat(o,B(hiz(dal(i+1),1.15*p),700,12000),.42,78);kat(o,B(al('d03_kemik_catlama',i),180,9000),.55,3);kat(o,son(hiz(yumruk(i+1),.95*p),.09),.6,2);kat(o,gum(i,.82*p,.08),.26,3);return bitir(salon(o,rs,.10,.13),1.6)
    if t=='tas':# taş düşman: kütle çatlar, moloz dökülür
        o=Y(1.15);kat(o,hiz(yer(i+1),.78*p),1.0);kat(o,B(hiz(al('d05_tas_parcalanma',i),.88*p),90,9500),.8);kat(o,B(hiz(balta(i),.55*p),150,6000),.45);kat(o,B(hiz(al('e05_duvar_cokusu',i),1.1*p),150,6500),.30,70);kat(o,gum(i,.56*p,.18),.5,2);return bitir(salon(o,rs,.11,.19),1.9)
    if t=='kop':# uzuv kopar: yarma → kemik → yırtılma → kan
        o=Y(1.35);kat(o,B(hiz(et(i),.72*p),80,12000),1.0);kat(o,hiz(yumruk(i+4),.66*p),.85,2);kat(o,B(hiz(dal(i),.7*p),300,11000),.75,34);kat(o,B(hiz(balta(i+1),.7*p),150,7000),.5,36);kat(o,B(hiz(islak(0),.55*p),110,8500),.95,72);kat(o,B(hiz(islak(i+1),.7*p),200,8000),.5,150);kat(o,B(hiz(kan(i),.85),350,9000),.42,235);kat(o,B(yk(FS+'drip-%d'%(i%4+1)),500,8000),.12,560);kat(o,gum(i,.5*p,.24),.6,3);return bitir(salon(o,rs,.11,.21),2.0)
    if t=='oldur':# son darbe: tek, kapkara bir iniş
        o=Y(1.4);kat(o,hiz(yer(i+2),.58*p),1.0);kat(o,hiz(yumruk(i+2),.55*p),1.0);kat(o,B(hiz(et(i+1),.68*p),90,9000),.8,3);kat(o,B(hiz(islak(0),.58*p),110,6500),.6,40);kat(o,B(al('d08_yikim',i),45,4200),.55);kat(o,gum(i,.44*p,.30),.7,2);return bitir(salon(o,rs,.17,.30),2.2)
    if t=='dus':# gövde yere yığılır: diz, gövde, teçhizat
        o=Y(1.0);kat(o,B(hiz(yumruk(i),.9),70,3000),.45);kat(o,hiz(yumruk(i+1),.62*p),1.0,115);kat(o,B(hiz(yk(KR+'cloth%d'%(i%3+1)),.8*p),150,7000),.55,60);kat(o,B(hiz(yk(KR+'dropLeather'),.7*p),120,6000),.6,122);kat(o,B(yk(O+'chain-%d'%(4 if i%2 else 2)),1300,9000),.15,150);kat(o,gum(i,.7,.12),.3,118);return bitir(salon(o,rs,.10,.15),1.5)
    if t=='savur':# ağır ağız havayı yarar
        o=Y(.5);a=hiz(oku('combat-audio/sliceair'),.62*p);kat(o,a,1.0);kat(o,B(hiz(oku('combat-audio/sliceair'),.36*p),60,900),.8);w=yk(O+'whoosh-4');n=int(.32*SR);kat(o,B(w[:n],500,9000)*np.sin(np.pi*np.linspace(0,1,n))**2,.5,10);return bitir(o,1.3)
    if t=='yedin':# darbeyi sen yedin: kulağın içinde, boğuk
        o=Y(.75);kat(o,hiz(yumruk(i),.62*p),1.0);kat(o,B(hiz(yer(i),.6*p),60,1900),.7);kat(o,B(hiz(yk(KR+'dropLeather'),.62*p),90,2600),.55,4);kat(o,B(hiz(levha(i+1),.6*p),120,1700),.35,2);kat(o,gum(i,.6*p,.15),.6,1);return bitir(salon(o,rs,.05,.10),2.0)
    if t=='ates':
        o=Y(1.2);kat(o,son(B(hiz(al('d09_patlama',i),.86*p),45,11000),.17,.10),1.0);kat(o,B(al('w02_alev_isabeti',i),200,11000),.6,4);c=yk(O+'campfire-%d'%(i%2+2),.3*i,.3*i+.95);kat(o,B(c,900,12000)*np.linspace(1,0,len(c)),.24,90);kat(o,hiz(yer(i),.66*p),.7);kat(o,gum(i,.56*p,.20),.5,2);return bitir(salon(o,rs,.13,.23),1.9)
    if t=='buz':# buz kütlesi kırılır, kıymık döker
        o=Y(1.0);c=yk(O+'ice-%d'%(i%3+1),(.44,.40,.40)[i%3],(.98,.95,.95)[i%3]);kat(o,son(B(hiz(c,.86*p),120,13000),.14,.03),1.0);kat(o,son(B(hiz(ca('frost1'),.8*p),600,12000),.08,.03),.5,2);kat(o,B(hiz(yk(FS+'porcelain-%d'%(i%2+4),.28 if i%2==0 else .16),.8*p),900,12000),.22,60);kat(o,hiz(yumruk(i),.8*p),.7,1);kat(o,gum(i,.64*p,.14),.4,2);return bitir(salon(o,rs,.11,.18),1.7)
    if t=='simsek':
        o=Y(1.3);kat(o,B(al('d10_simsek_temasi',i),120,13000),1.0);kat(o,B(hiz(al('e08_yildirim_yargisi',i),.9*p),60,8000),.75,8);kat(o,B(hiz(dal(i),1.2),1500,14000),.4);c=yk(O+'thunder-1',.45+.35*i,1.6+.35*i);kat(o,c*np.linspace(1,0,len(c))**1.5,.45,50);kat(o,gum(i,.58*p,.18),.45,4);return bitir(salon(o,rs,.14,.24),1.9)
TUR=list(SAY)
KAY=sys.argv[sys.argv.index('--kaynak')+1] if '--kaynak' in sys.argv else os.environ.get('SES1151_KAYNAK','')
def mp3(a,y):subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','112k','-map_metadata','-1','-fflags','+bitexact',y],input=a.astype(np.float32).tobytes(),check=True)
if __name__=='__main__':
    h=KOK+'/assets/vurus1151' if '--yaz' in sys.argv else sys.argv[sys.argv.index('--deneme')+1];os.makedirs(h,exist_ok=True);T=0
    for t in TUR:
        for i in range(SAY[t]):y=f'{h}/{t}{i+1}.mp3';mp3(ses(t,i),y);T+=os.path.getsize(y)
    print(sum(SAY.values()),'ses',T//1024,'KB')
