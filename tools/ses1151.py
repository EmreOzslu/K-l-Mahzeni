#!/usr/bin/env python3
"""1151 · Ağır vuruş katmanları: var olan dövüş seslerinin ÜSTÜNE binen gövde, bas ve kuyruk (Emre, 26 Ara: "ekleme yap, çok güçlü, oyuncak değil").
Yalnız gerçek kayıtlar: assets/combat-audio (Freesound CC0) ve assets/ash580 (OpenGameArt CC0). Osilatör yok; bas, gerçek darbenin yavaşlatılmış halidir.
Kullanım: python3 tools/ses1151.py --deneme KLASÖR (wav+mp3) | python3 tools/ses1151.py --yaz   (assets/vurus1151). numpy ve ffmpeg gerekir."""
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
def bitir(o,k,tepe=.93):
    b=bant(o,20,95,3);u=o-b;o=u/(np.abs(u).max()+1e-9)+.42*b/(np.abs(b).max()+1e-9)# bas destek, vuruş önde
    c=bant(o,1200,5200,2);n=len(o);t=np.arange(n)/SR;o=o+1.3*c*np.exp(-t/.05)# ilk 50 ms diş
    o=bant(o,38,14500,2);o=doy(o,k);m=int(.12*SR);o[-m:]*=np.linspace(1,0,m)**2;return o*tepe/np.abs(o).max()
def ses(tur,i):
    rs=np.random.default_rng(1151+i*7+sum(map(ord,tur)));p=[1,.93,1.07][i%3];Y=lambda s:np.zeros(int(s*SR))
    if tur=='kesik':# sıradan kılıç/balta isabeti: kısa, tok, ıslak
        o=Y(.55);kat(o,gum(i,.80*p,.11),1.0,3);kat(o,bant(al('d02_kesik_sert',i),180,9000),.75);kat(o,yirt(i,.9*p),.55,6);kat(o,bant(hiz(al('d01_temas_tok',i),.72*p),90,700),.6,2);return bitir(salon(o,rs,.10,.10),2.4)
    if tur=='kesikagir':# zincir bitirişi, kritik: daha derin yarma
        o=Y(1.05);kat(o,gum(i,.58*p,.20),1.25,4);kat(o,bant(al('e04_kuzgun_kesigi',i),150,9000),.8);kat(o,yirt(i+3,.66*p),.7,10);kat(o,yirt(i+5,.5*p),.4,70);kat(o,bant(hiz(al('d02_kesik_sert',i+1),.7*p),110,5200),.65,2);kat(o,bant(hiz(al('d03_kemik_catlama',i),.8*p),300,6000),.4,24);return bitir(salon(o,rs,.17,.20),2.9)
    if tur=='ezme':# gürz, çekiç
        o=Y(1.15);kat(o,gum(i,.52*p,.24),1.4,2);kat(o,bant(hiz(al('d04_ezme',i),.78*p),70,3800),.9);kat(o,bant(hiz(al('e03_kemik_ezilmesi',i),.85*p),200,6500),.55,9);kat(o,son(bant(ca('hard'),400,6000),.03),.5);return bitir(salon(o,rs,.18,.22),3.0)
    if tur=='zirh':# çelik üstüne çelik
        o=Y(1.0);kat(o,gum(i,.70*p,.15),1.05,3);kat(o,bant(hiz(al('d06_zirh_darbe',i),.80*p),110,9500),.9);kat(o,son(bant(hiz(ca('steel%d'%(i%3+1)),.62*p),350,8000),.16),.55,1);kat(o,bant(hiz(al('e02_zirh_yarilmasi',i),.9*p),160,5200),.4,14);return bitir(salon(o,rs,.18,.21),2.5)
    if tur=='kemik':
        o=Y(.8);kat(o,gum(i,.74*p,.12),1.0,3);kat(o,bant(al('d03_kemik_catlama',i),160,9500),.95);kat(o,bant(hiz(al('e03_kemik_ezilmesi',i+1),.95*p),220,7500),.6,18);kat(o,son(hiz(ca('hard'),.7*p),.04),.5);return bitir(salon(o,rs,.14,.15),2.6)
    if tur=='tas':
        o=Y(1.2);kat(o,gum(i,.55*p,.22),1.3,2);kat(o,bant(hiz(al('d05_tas_parcalanma',i),.80*p),80,8500),1.0);kat(o,bant(hiz(al('e05_duvar_cokusu',i),1.0*p),120,3600),.4,40);return bitir(salon(o,rs,.18,.22),2.7)
    if tur=='oldur':# son darbe
        o=Y(1.6);kat(o,gum(i,.44*p,.34),1.45,2);kat(o,bant(al('d08_yikim',i),45,5200),.9);kat(o,yirt(i+8,.55*p),.65,8);kat(o,bant(hiz(al('d04_ezme',i+1),.62*p),60,2600),.8,3);kat(o,bant(hiz(al('e06_boss_yersarsintisi',i),.95),40,900),.5,45);return bitir(salon(o,rs,.24,.34),3.1)
    if tur=='yedin':# düşmanın ağır vuruşu oyuncuya: boğuk, içten
        o=Y(.75);kat(o,gum(i,.60*p,.17),1.4,1);kat(o,bant(hiz(al('d07_kalkan_blok',i),.70*p),70,2400),.7);kat(o,bant(hiz(al('d01_temas_tok',i),.6*p),70,1500),.7,3);return bitir(salon(o,rs,.11,.13),2.8)
    if tur=='ates':
        o=Y(1.2);kat(o,gum(i,.54*p,.24),1.3,2);kat(o,bant(hiz(al('d09_patlama',i),.86*p),45,9000),1.0);kat(o,bant(al('w02_alev_isabeti',i),200,9000),.5,6);kat(o,bant(hiz(al('e09_kor_patlamasi',i),.95*p),60,3000),.5,20);return bitir(salon(o,rs,.19,.25),2.7)
    if tur=='buz':
        o=Y(1.1);kat(o,gum(i,.62*p,.18),1.15,2);kat(o,son(bant(hiz(ca('frost1'),.66*p),240,9500),.10,.04),.95);kat(o,bant(hiz(al('d05_tas_parcalanma',i),1.15*p),300,8000),.6,9);kat(o,bant(hiz(al('d03_kemik_catlama',i),1.1*p),500,9500),.45,3);return bitir(salon(o,rs,.17,.20),2.5)
    if tur=='simsek':
        o=Y(1.3);kat(o,gum(i,.56*p,.22),1.2,5);kat(o,bant(al('d10_simsek_temasi',i),120,11000),1.0);kat(o,bant(hiz(al('e08_yildirim_yargisi',i),.9*p),60,7000),.8,8);return bitir(salon(o,rs,.22,.27),2.8)
TUR=['kesik','kesikagir','ezme','zirh','kemik','tas','oldur','yedin','ates','buz','simsek']
def mp3(a,y):subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','112k','-map_metadata','-1','-fflags','+bitexact',y],input=a.astype(np.float32).tobytes(),check=True)
if __name__=='__main__':
    h=KOK+'/assets/vurus1151' if '--yaz' in sys.argv else sys.argv[sys.argv.index('--deneme')+1];os.makedirs(h,exist_ok=True);T=0
    for t in TUR:
        for i in range(3):y=f'{h}/{t}{i+1}.mp3';mp3(ses(t,i),y);T+=os.path.getsize(y)
    print(len(TUR)*3,'ses',T//1024,'KB')
