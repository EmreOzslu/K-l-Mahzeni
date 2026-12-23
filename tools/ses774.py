#!/usr/bin/env python3
"""774 · Fırtına Cadısı temel saldırısı: depodaki CC0 kayıtlardan katmanlı şimşek (atış, isabet, üçüncü vuruş).
Kaynaklar: assets/snd boom2, exC, lfEx, glassH (Kenney CC0), assets/ash580 d10, e08 (CC0, CREDITS.md). Çıktı assets/snd/<sha16>.mp3 ve 774'e yazılacak liste.
Kullanım: python3 tools/ses774.py [--deneme klasör]   (numpy ve ffmpeg gerekir)"""
import hashlib,json,os,re,subprocess,sys
import numpy as np
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100
SMP=json.loads(re.search(r'SMPB64=(\{.*?\});',open(KOK+'/src/js/veri/01b_samples.js',encoding='utf8').read(),re.S)[1])
def oku(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def kay(k,i=0): return oku(KOK+'/'+SMP[k][i%len(SMP[k])][1:])
def bas(a): j=np.argmax(np.abs(a)>np.abs(a).max()*.12);return a[max(0,j-20):]
def hiz(a,r): return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
def bant(a,l,h):
    S=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/SR);g=1/(1+(l/np.maximum(f,1))**4)/(1+(f/h)**4);return np.fft.irfft(S*g,len(a))
def zarf(n,sure,atak=.001): t=np.arange(n)/SR;return np.minimum(1,t/atak)*np.exp(-t/sure)
def kat(o,a,g,ms=0):
    i=int(ms*SR/1000);n=min(len(a),len(o)-i);o[i:i+n]+=g*a[:n]/(np.abs(a[:n]).max()+1e-9)
def catlak(rs,n,vur,sure=.035):
    """dallanan boşalma: düzensiz aralıklı keskin vuruşlar, her biri ayrı bantta"""
    o=np.zeros(n);t=0
    for k in range(vur):
        b=bant(rs.standard_normal(4410),rs.uniform(900,1900),rs.uniform(4200,8200))*zarf(4410,sure*rs.uniform(.5,1.1),.0004)
        kat(o,b,(1-.62*k/vur)*rs.uniform(.75,1),t);t+=rs.uniform(9,34)
    return o
def vizilti(rs,n,f0,f1,sure):
    """elektrik uğultusu: düşen testere + 100 Hz genlik titremesi"""
    t=np.arange(n)/SR;f=f1+(f0-f1)*np.exp(-t/.06);ph=np.cumsum(f)/SR+.02*np.cumsum(rs.standard_normal(n))/np.sqrt(SR)
    return np.tanh(2.2*(2*(ph%1)-1))*(.55+.45*np.sign(np.sin(2*np.pi*rs.uniform(88,126)*t)))*np.exp(-t/sure)*np.minimum(1,t/.002)
def oda(a,rs,g=.16,sure=.16):
    n=int(SR*sure*3);ir=bant(rs.standard_normal(n),180,3800)*np.exp(-np.arange(n)/SR/sure);ir[:int(.011*SR)]=0
    N=len(a)+n;w=np.fft.irfft(np.fft.rfft(a,N)*np.fft.rfft(ir,N),N)[:len(a)];return a+g*w/(np.abs(w).max()+1e-9)
def bitir(o,doy,tepe=.89):
    o=np.tanh(doy*o/np.abs(o).max())/np.tanh(doy);o=bant(o,55,15000);n=int(.06*SR);o[-n:]*=np.linspace(1,0,n)**2;return o*tepe/np.abs(o).max()
def ses(tur,i):
    rs=np.random.default_rng(7740+i+{'atis':0,'isabet':20,'agir':40}[tur]);L={'atis':.62,'isabet':.72,'agir':1.35}[tur];n=int(L*SR);o=np.zeros(n);p=[1,.93,1.06,.98][i%4]
    if tur=='atis':
        kat(o,catlak(rs,n,6,.045),1.9);kat(o,bant(hiz(bas(kay('boom2',i)),1.25*p),90,900)*zarf(int(len(hiz(bas(kay('boom2',i)),1.25*p))),.13),.92,2)
        kat(o,bant(vizilti(rs,n,1250*p,150*p,.12),130,5200),.42,1);kat(o,bant(hiz(bas(kay('exC',i)),1.1*p),70,520)*1.,.34,26)
        return bitir(oda(o,rs,.17,.13),2.3)
    if tur=='isabet':
        kat(o,bas(hiz(oku(KOK+'/assets/ash580/d10_simsek_temasi.mp3')[int((i%3)*.63*SR):int((i%3+1)*.60*SR)],p)),.8)
        kat(o,catlak(rs,n,7,.05),1.2,3);kat(o,bant(hiz(bas(kay('boom2',i+1)),1.05*p),75,700)*zarf(len(hiz(bas(kay('boom2',i+1)),1.05*p)),.2),1.0,4)
        kat(o,bant(vizilti(rs,n,520*p,95*p,.17),110,3600),.36,12);kat(o,bas(kay('glassH',i)),.22,18)
        return bitir(oda(o,rs,.2,.18),2.5)
    kat(o,catlak(rs,n,12,.075),2.0);e=oku(KOK+'/assets/ash580/e08_yildirim_yargisi.mp3');kat(o,bas(e[int(i*1.08*SR):int((i*1.08+.95)*SR)]),.8,2)
    kat(o,bant(hiz(bas(kay('boom2',1+i)),.82*p),60,620),1.0,6);kat(o,bant(vizilti(rs,n,900*p,62*p,.3),90,4200),.4,8);kat(o,bant(hiz(bas(kay('impC',2*i)),.95),60,420),.5,90)
    return bitir(oda(o,rs,.26,.3),2.6)
if __name__=='__main__':
    den=sys.argv[sys.argv.index('--deneme')+1] if '--deneme' in sys.argv else None;F={}
    for tur,ad,adet in(('atis','c774a',4),('isabet','c774i',4),('agir','c774g',2)):
        for i in range(adet):
            a=ses(tur,i).astype(np.float32).tobytes();m=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','96k','-map_metadata','-1','-fflags','+bitexact','-f','mp3','-'],input=a,capture_output=True,check=True).stdout
            h=hashlib.sha256(m).hexdigest()[:16];y=(den or KOK+'/assets/snd')+(f'/{ad}{i}.mp3' if den else f'/{h}.mp3');open(y,'wb').write(m);F.setdefault(ad,[]).append(f'@assets/snd/{h}.mp3')
    print(json.dumps(F))
