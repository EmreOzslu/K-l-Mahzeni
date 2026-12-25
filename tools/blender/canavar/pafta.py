"""python pafta.py NO… | levha → docs/tasarim/canavar18: konsept paftası, saydam ön/yan/arka, fizik verisi; hepsinin tek levhası."""
import sys,json,io,pathlib,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
from boyama import kahraman,rgb,RENK,fbm
KOK=pathlib.Path(__file__).resolve().parents[3];CAN=pathlib.Path('/tmp/bl/can');CIK=KOK/'docs/tasarim/canavar18'
_F={}
def yazi(ad,b,k=600):
    a=(ad,b,k)
    if a in _F:return _F[a]
    if ad=='C':
        p=pathlib.Path('/tmp/bl/cinzel.ttf')
        if not p.exists():
            from fontTools.merge import Merger
            T=[]
            for i,n in enumerate(('cinzel-latin','cinzel-latinext')):t=TTFont(KOK/f'assets/fonts/{n}.woff2');t.flavor=None;q=f'/tmp/bl/{n}.ttf';t.save(q);T.append(q)
        f=[ImageFont.truetype(f'/tmp/bl/{n}.ttf',b) for n in('cinzel-latin','cinzel-latinext')]
        for q in f:
            try:q.set_variation_by_axes([k])
            except Exception:pass
        cm=[set(TTFont(f'/tmp/bl/{n}.ttf').getBestCmap()) for n in('cinzel-latin','cinzel-latinext')];_F[a]=(f,cm)
    else:_F[a]=ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{ad}.otf',b)
    return _F[a]
def cinzel(D,x,y,s,b,renk,k=600,ara=0):
    f,cm=yazi('C',b,k)
    kf=yazi('C',int(b*(f[0].getbbox('x',anchor='ls')[1]/f[0].getbbox('X',anchor='ls')[1])+.5),k)[0]   # Cinzel küçük harfi küçük başlıktır: i, noktalı İ olarak dizilir
    for h in s:
        if h=='i':q=kf[0 if ord('İ') in cm[0] else 1];D.text((x,y),'İ',font=q,fill=renk,anchor='ls');x+=q.getlength('İ')+ara;continue
        i=0 if ord(h) in cm[0] else 1;D.text((x,y),h,font=f[i],fill=renk,anchor='ls');x+=f[i].getlength(h)+ara
    return x
def sar(D,x,y,s,f,renk,en,sat):
    k='';
    for w in s.split():
        if f.getlength(k+' '+w if k else w)>en:D.text((x,y),k,font=f,fill=renk);y+=sat;k=w
        else:k=(k+' '+w).strip()
    if k:D.text((x,y),k,font=f,fill=renk);y+=sat
    return y
DIYAR={1:'Kül Mahzeni',2:'Boğuk Katakomplar',3:'Solgun Orman',4:'Kızıl Dökümhane',5:'Kemik Katedral',6:'Her diyar, nadir karşılaşma'}
# tanım · dövüş · kopunca
M={1:('Mezarlardaki sönmüş mumları sırtında yaşatan ihtiyar. Mumlar eridikçe kendisi de eriyor.','Kızgın balmumu serper; yerde yavaşlatan göl bırakır.','Kopan kolu mum olup katılaşır, yanık fitili birkaç saniye alev saçar.'),
2:('Mezar küpünü kabuk edinmiş, bacakları insan uyluğundan bir kazıcı.','Büyük kıskacıyla kıstırır, küpüne çekilip vuruşları sektirir.','Kıskacı kopunca kıstıramaz. Bacak eksildikçe o yana yatar.'),
3:('Dört kolundan ikisiyle tabutunu taşıyan gömücü. Tabuttakiler henüz ölmemiş.','Çivi fırlatır, tabutu yere vurup içindekileri salar.','Üst kolu kopunca tabut sırtından düşer, kapağı açılır.'),
4:('Dipteki kuyuda feneriyle av bekleyen, bacaklanmış bir derin su balığı.','Feneriyle kendine çeker, menzile gireni bütün yutar.','Fener sapı kopunca çekim biter, fener yerde yanmaya devam eder.'),
5:('Zırhı üstünde büyüyen kabuklar olan ağır nöbetçi. Kalkanı da kolunun parçası.','İki kabuğu önünde kapatır, sonra açıp su basıncıyla iter.','Kalkan kolu kopunca o yandan gelen vuruşu karşılayamaz.'),
6:('Boğulan bir rahibenin son duası. Çan başlığı hâlâ nefes alıyor.','Süzülür, dokunaçlarıyla zehir bırakır, tespihiyle susturur.','Dokunaçları ayrı ayrı kopar ve yerde kısa süre çırpınır.'),
7:('Ormanın gece bekçisi. Yüzü hiç kımıldamaz, başı tam tur döner.','Tüylerini yağdırır, arkaya sessizce atlayıp pençeler.','Boynuzları dal gibi kırılır; bacağı kopunca atlayamaz.'),
8:('Önlüğünde yavru mantar büyüten orman ebesi. Kızınca spor bulutu bırakır.','Yavrularını salar, asasındaki beşikten uyku tozu serper.','Şapkası kopunca spor bulutu patlar, yavruları dağılıp kaçar.'),
9:('Baltayı yarasında tutmuş, kökleri üstünde sürünen aç bir kütük.','Köklerini yerden sürer, yaklaşanı diliyle ağzına çeker.','Kökleri teker teker kopar. Dördü gidince olduğu yere çöker.'),
10:('Karnı körük, kolu üfleç olmuş ocakçı. Her nefesi alev.','Karnını şişirip uzun alev üfler, ocak demiriyle dürter.','Üfleç kolu kopunca hortumundan kor saçar, alev saldırısı biter.'),
11:('Baş yerine eriyik dolu pota taşıyan dökümcü. Taşan metal kendi göğsünü de dağlıyor.','Maşasıyla kor külçe savurur, eğilip önüne eriyik döker.','Potası devrilince gövdesi birkaç adım daha körlemesine yürür.'),
12:('Örslerden ve zincirden dövülmüş kırkayak. Sırtı demir, karnı kor.','Doğrulup mengene çenesiyle kapar, kuyruk kancasını savurur.','Her boğum ayrı kopar. Kopan kuyruk kısa süre kendi başına sürünür.'),
13:('Göğsü açılıp org olmuş ilahici dev. Kaburgaları körük, sırtı boru.','Dişten klavyesinde çaldığı ezgi yere ses dalgaları yollar.','Kolu kopunca ezginin yarısı susar, dalgaların arası açılır.'),
14:('Kırık katedral camlarından kanat edinmiş gece güvesi.','Kanadından renkli ışın süzer, cam kırığı yağdırır.','Kanatları kurşun damarından kopar. Biri gidince yere iner.'),
15:('Ölülerin yüzlerini toplar. Kendi yüzü yok.','Altı kolunda altı maske. Taktığı maskeye göre saldırısı değişir.','Kopan kol elindeki maskeyi bırakır, o maskenin saldırısı da biter.'),
16:('Günahı kalple, affı alevle tartan gözü bağlı yargıç.','İğnesini saplar, ağır basan kefeye göre hüküm verir.','Kefesi kopunca dengesi bozulur, ağır vuruş alır.'),
17:('Kuyunun dibinden geri bakan göz. Bileziğini de yanında getirmiş.','Bakışıyla dondurur, zincirli kovasını savurur.','Bilezik taşları tek tek dökülür. Zinciri kopan kol yere düşer.'),
18:('Atıyla tek ete dönüşmüş, derisiz bir kıyı süvarisi.','Kollarını yerde sürüyerek koşar, geçtiği hattı biçer.','Belinden kopunca at tek başına kaçar, binici sürünerek gelir.')}
BUT={13:12000,18:12000}
def zemin(w,h,no,d):
    ac=rgb(RENK[d][2]);F=fbm(w,h,5,no,6);y,x=np.mgrid[0:h,0:w].astype(float);x/=w;y/=h;B=rgb(0x15110F)[None,None]*(.72+.75*F[...,None]);B=B+(rgb(RENK[d][1])*.10)[None,None]*np.exp(-(((x-.62)/.4)**2+((y-.25)/.4)**2))[...,None]
    t=np.random.default_rng(2).normal(size=(h,w,1))*.006;return Image.fromarray((np.clip(B+t,0,1)*255).astype(np.uint8))
def izd(P,J,a,yk,orto,W,H=None):
    a,yk=np.radians(a),np.radians(yk);r=np.array([np.cos(a),np.sin(a),0]);u=np.array([-np.sin(a)*np.sin(yk),np.cos(a)*np.sin(yk),np.cos(yk)]);p=np.asarray(P,float)-np.array(J['hd']);return np.stack([W/2+(p@r)/orto*W,W/2-(p@u)/orto*W],-1)
b2=lambda q:np.array([q[0],-q[2],q[1]])
PRC='#B89B6A';ACK='#E4D8C2';ORT='#A99C88';SON='#7E7365'
def sovalye(H):
    """1,8 m şövalye ölçü gölgesi."""
    w=int(H*.5);im=Image.new('L',(w*4,H*4));D=ImageDraw.Draw(im);X=lambda x,y:((w/2+x*H)*4,(1-y)*H*4)
    E=lambda x,y,a,b:D.ellipse([*X(x-a,y+b),*X(x+a,y-b)],fill=255);E(0,.935,.040,.062);D.polygon([X(-.04,.93),X(.04,.93),X(.05,.86),X(-.05,.86)],fill=255);D.polygon([X(-.13,.83),X(-.05,.87),X(.05,.87),X(.13,.83),X(.10,.62),X(.085,.52),X(.12,.42),X(-.12,.42),X(-.085,.52),X(-.10,.62)],fill=255)
    for s in(-1,1):E(.13*s,.81,.045,.040);D.line([X(.14*s,.80),X(.165*s,.64),X(.15*s,.49)],fill=255,width=int(.055*H*4),joint='curve');D.polygon([X(.005*s,.45),X(.115*s,.45),X(.10*s,.25),X(.085*s,.04),X(.12*s,.0),X(.025*s,.0),X(.03*s,.25)],fill=255)
    D.line([X(.15,.50),X(.19,.02)],fill=255,width=int(.018*H*4));D.line([X(.12,.455),X(.19,.475)],fill=255,width=int(.014*H*4));return im.resize((w,H),Image.LANCZOS)
def pafta(n):
    W,H=3200,2000;d=(n-1)//3+1;J=json.load(open(CAN/f'{n:02d}.json'));F=json.load(open(CAN/f'{n:02d}_fizik.json'));KJ=json.load(open(CAN/f'{n:02d}_kopma.json'));im=zemin(W,H,n,d);D=ImageDraw.Draw(im,'RGBA');vurgu='#%06x'%RENK[d][2]
    kh=kahraman(CAN/f'{n:02d}_hero.png',d,1480,1992,n).crop((0,14,1480,1992)).resize((1486,2000));gec=Image.linear_gradient('L').rotate(90).resize((150,2000));mk=Image.new('L',(1486,2000),255);mk.paste(Image.eval(gec,lambda v:v),(1336,0));q=np.asarray(gec);mk.paste(gec if q[0,0]>q[0,-1] else gec.transpose(Image.FLIP_LEFT_RIGHT),(1336,0));im.paste(kh,(0,0),mk);kh.save(CAN/f'{n:02d}_tam.png')
    x0=1540;from cekim import ADLAR
    tr,en=ADLAR[n];ex=cinzel(D,x0,170,tr,104,ACK,700);D.text((x0+4,196),en,font=yazi('Italic',34),fill=PRC);D.text((3130,168),str(n),font=yazi('Light',84),fill=PRC,anchor='rs')
    D.text((3130,196),DIYAR[d],font=yazi('Medium',26),fill=ORT,anchor='rt');t=M[n];y=sar(D,x0,258,t[0],yazi('Regular',33),ACK,1560,46)
    # ön · yan · arka
    oy,ob=352,560;k=ob*1.0/1.0;ol=J['ol'];mn,mx=np.array(J['mn']),np.array(J['mx']);gen=520;zt=oy+36;yer=lambda z:zt+gen/2-(z-J['hd'][2])/ol*gen
    for z in np.arange(0,mx[2]+.26,.5):yy=yer(z);D.line([(x0+52,yy),(3130,yy)],fill=(184,155,106,70 if z else 130),width=2);D.text((x0,yy),('%.1f m'%z).replace('.',','),font=yazi('Regular',20),fill=SON,anchor='lm')
    s=sovalye(int(1.8/ol*gen));sv=Image.new('RGB',s.size,'#5b5349');im.paste(sv,(x0+42,int(yer(0)-s.size[1])),s)
    xs=[x0+190+i*452 for i in range(3)]
    for (ad,yz),x in zip((('on','Ön'),('yan','Yan'),('arka','Arka')),xs):
        a=Image.open(CAN/f'{n:02d}_{ad}.png').resize((gen,gen),Image.LANCZOS);im.paste(a,(x,zt),a);D.text((x+gen/2,yer(0)+18),yz,font=yazi('Medium',24),fill=ORT,anchor='mt')
    # kopma · iskelet · ayrıntı
    y1=1010;B1=560;a=Image.open(CAN/f'{n:02d}_kopma.png');a=a.crop(a.getbbox());k=min(530/a.width,570/a.height);a=a.resize((int(a.width*k),int(a.height*k)),Image.LANCZOS);im.paste(a,(int(x0+265-a.width/2),int(y1+50+(570-a.height)/2)),a);cinzel(D,x0,y1+28,'Koparılabilir parçalar',34,PRC,600)
    x2=x0+560;ia=90 if n in(4,12,18) else 0;pr=Image.open(CAN/f"{n:02d}_{'yan' if ia else 'on'}.png").resize((B1,B1),Image.LANCZOS);al=pr.split()[3].point(lambda v:int(v*.55));g=pr.convert('L').convert('RGB').point(lambda v:int(v*.55+8));pr=g.convert('RGBA');pr.putalpha(al);cinzel(D,x2,y1+28,'İskelet ve çarpışma',34,PRC,600)
    ov=Image.new('RGBA',(B1*3,B1*3));O=ImageDraw.Draw(ov);sc=B1*3/ol;pj=lambda q:tuple(izd(b2(q),J,ia,0,ol,B1*3))
    rk=tuple(int(vurgu[i:i+2],16) for i in(1,3,5))
    for b in F['kemik']:
        p,q=np.array(pj(b['bas'])),np.array(pj(b['son']));r=max(b['kapsul']['r']*sc*.9,6);l=np.linalg.norm(q-p);u=(q-p)/max(l,1e-6);nn=np.array([-u[1],u[0]])*r;ang=np.degrees(np.arctan2(nn[1],nn[0]));w=4
        O.line([tuple(p+nn),tuple(q+nn)],fill=rk+(150,),width=w);O.line([tuple(p-nn),tuple(q-nn)],fill=rk+(150,),width=w);O.arc([*(p-r),*(p+r)],ang,ang+180,fill=rk+(150,),width=w);O.arc([*(q-r),*(q+r)],ang+180,ang+360,fill=rk+(150,),width=w)
    for b in F['kemik']:
        p,q=np.array(pj(b['bas'])),np.array(pj(b['son']));v=q-p;nn=np.array([-v[1],v[0]]);nn=nn/max(np.linalg.norm(nn),1e-6)*11;m=p+v*.18;O.polygon([tuple(p),tuple(m+nn),tuple(q),tuple(m-nn)],fill=(228,216,194,235));O.ellipse([*(p-9),*(p+9)],fill=(184,155,106,255))
    for c in F['kesik']:
        p=np.array(pj(c['yer']));v=np.array(pj(np.array(c['yer'])+np.array(c['yon'])*.1))-p;L=np.linalg.norm(v);r=max(c['r']*sc*1.35,26)
        if L<6:O.ellipse([*(p-r),*(p+r)],outline=(226,72,48,255),width=9)
        else:nn=np.array([-v[1],v[0]])/L*r;O.line([tuple(p-nn),tuple(p+nn)],fill=(226,72,48,255),width=11)
    pr=pr.resize(ov.size,Image.LANCZOS);pr.alpha_composite(ov);pr=pr.crop(pr.getbbox());k=min(530/pr.width,570/pr.height);pr=pr.resize((int(pr.width*k),int(pr.height*k)),Image.LANCZOS);im.paste(pr,(int(x2+275-pr.width/2),int(y1+50+(570-pr.height)/2)),pr)
    x3=x0+1150
    for i in range(3):
        a=Image.open(CAN/f'{n:02d}_ayr{i}.png').convert('RGBA').resize((440,440),Image.LANCZOS).crop((0,86,440,276+86-0)) if 0 else Image.open(CAN/f'{n:02d}_ayr{i}.png').convert('RGBA').resize((440,440),Image.LANCZOS).crop((0,118,440,322))
        z=Image.new('RGBA',a.size,'#%06x'%RENK[d][0]);h_=np.asarray(z.convert('RGB'),float)*1.;g=np.exp(-(np.mgrid[0:204,0:440][1]/440-.5)**2*7)[...,None]*rgb(RENK[d][1])*95+h_;z=Image.fromarray(np.clip(g,0,255).astype(np.uint8)).convert('RGBA');z.alpha_composite(a);im.paste(z.convert('RGB'),(x3,y1+0+i*214))
    # alt bilgi
    y2=1678;D.line([(x0,y2-22),(3130,y2-22)],fill=(184,155,106,90),width=2);f=yazi('Regular',25);fb=yazi('SemiBold',25);kn=len(F['kemik']);bt=BUT.get(n,3000);sut=[(x0,480),(x0+530,490),(x0+1080,510)]
    for (x,e),(b,s) in zip(sut,((None,None),)*0 or zip(('Dövüş','Kopunca','Üretim'),(t[1],t[2],None))):
        D.text((x,y2),b,font=fb,fill=PRC)
        if s:sar(D,x,y2+40,s,f,ACK,e,36)
    zy=(F.get('zayif') or [''])[0];boy=('%.1f'%(mx[2]-max(mn[2],0))).replace('.',',')
    if zy:D.text((x0,y2+176),'Zayıf nokta',font=fb,fill=PRC);sar(D,x0,y2+212,zy,f,ACK,1010,34)
    x=x0+1080;bilgi=[('Boy',boy+' m'),('Üçgen hedefi',f'{bt:,}'.replace(',','.')+', '+('en çok 2 malzeme' if bt>9000 else 'tek malzeme')),('Kemik',f'{kn}, her birinde bir kapsül'),('Kesik yeri',f"{len(F['kesik'])} (kırmızı çizgi)"),('Kütle',f"{sum(b['kutle'] for b in F['kemik']):.0f} kg")]
    for i,(a_,b_) in enumerate(bilgi):D.text((x,y2+40+i*36),a_,font=f,fill=ORT);D.text((x+180,y2+40+i*36),b_,font=f,fill=ACK)
    # palet
    pal=palet(CAN/f'{n:02d}_on.png',CAN/f'{n:02d}_hero.png')
    for i,c in enumerate(pal):D.rectangle([x+i*84,y2+232,x+i*84+76,y2+274],fill=tuple(c));D.text((x+i*84,y2+278),'%02X%02X%02X'%tuple(c),font=yazi('Regular',16),fill=SON)
    CIK.mkdir(parents=True,exist_ok=True);im.save(CIK/f'{n:02d}_{ascii_(tr)}.webp',quality=90,method=6);G=CIK/'blender';G.mkdir(exist_ok=True)
    for ad in('on','yan','arka'):Image.open(CAN/f'{n:02d}_{ad}.png').save(G/f'{n:02d}_{ad}.webp',quality=88,method=6)
    F['olcek']=dict(kare_m=round(ol,4),merkez_blender=[round(v,4) for v in J['hd']]);json.dump(F,open(G/f'{n:02d}_ragdoll.json','w'),ensure_ascii=False,separators=(',',':'));im.resize((1600,1000),Image.LANCZOS).save(CAN/f'{n:02d}_pafta_k.png');print(n,'pafta',(CIK/f'{n:02d}_{ascii_(tr)}.webp').stat().st_size//1024,'KB')
def ascii_(s):return s.lower().translate(str.maketrans('çğıöşü','cgiosu')).replace('i̇','i').replace(' ','_')
def palet(*Y):
    from scipy.cluster.vq import kmeans2
    P=[]
    for y in Y[:1]:a=np.asarray(Image.open(y).convert('RGBA').resize((160,160)),float);P.append(a[a[...,3]>250][:,:3])
    P=np.vstack(P);np.random.seed(3);c,l=kmeans2(P,9,minit='++',seed=3);s=[(np.bincount(l,minlength=9)[i],c[i]) for i in range(9)];r=[q for _,q in sorted(s,key=lambda z:-(z[1].max()-z[1].min())*1.6-z[0]/len(P)*160)][:6];return [q.astype(int).clip(0,255) for q in sorted(r,key=lambda q:q.sum())]
def levha():
    w,h=640,862;K=np.zeros;im=zemin(6*w+7*24,3*(h+96)+24*2+230,3,5);D=ImageDraw.Draw(im,'RGBA');from cekim import ADLAR
    cinzel(D,28,128,'Kül Mahzeni: on sekiz yeni canavar',88,ACK,700);D.text((30,152),'Blender taslak modellerinden boyanmış konsept levhası',font=yazi('Regular',32),fill=ORT)
    for i in range(18):
        r,c=divmod(i,6);x,y=24+c*(w+24),230+r*(h+108);im.paste(Image.open(CAN/f'{i+1:02d}_tam.png').resize((w,h),Image.LANCZOS),(x,y));cinzel(D,x+2,y+h+52,ADLAR[i+1][0],42,ACK,600);D.text((x+w-2,y+h+50),str(i+1),font=yazi('Light',34),fill=PRC,anchor='rs')
    im.save(CIK/'00_levha.webp',quality=90,method=6);im.resize((im.width//2,im.height//2),Image.LANCZOS).save(CAN/'levha_k.png');print('levha',im.size)
if __name__=='__main__':
    for a in sys.argv[1:]:levha() if a=='levha' else pafta(int(a))
