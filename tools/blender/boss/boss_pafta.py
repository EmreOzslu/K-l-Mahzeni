"""python boss_pafta.py NO… | levha → docs/tasarim/boss9: tam boy tablo, pafta, saydam görünüşler, ragdoll verisi. Ölçüler 3200×2000 biriminde; U ile büyür."""
import sys,json,pathlib,numpy as np
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent.parent/'canavar'))
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
from pafta import yazi as _y,_F,cinzel as _c,sovalye,palet,ascii_,izd,b2,PRC,ACK,ORT,SON,KOK
from boyama import rgb,fbm
from resim import SIS
import cekim_ad as AD
CAN=pathlib.Path('/tmp/bl/boss');CIK=KOK/'docs/tasarim/boss9'
DY={1:'Kül Mahzeni',2:'Boğuk Katakomplar',3:'Solgun Orman',4:'Kızıl Dökümhane',5:'Kemik Katedral',6:'Derin katlar'}
# tanım · üç evre · kopunca
M={1:('Mahzenin ilk zindancısı. Kilitlediği her kapının anahtarını sırtında taşır, kendi başını da kafese kapatmıştır.','Anahtar topuzuyla ağır ağır döver, zincirini savurup çeker.','Halesindeki anahtarları yere saplar; her biri arenada bir geçidi kilitler.','Göğsündeki kapı açılır, içinden kor taşar. Kilitler tek tek patlar.','Topuz kolu kopunca feneriyle dövüşür. Anahtar halesi kırılınca kapılar açılır.'),
2:('Düğün gecesi gömülen gelin. Yedi yasın her birini bir mumla sayar, mumlar bitince baştan başlar.','Çanını çalar, sesi yavaşlatır; iğnesini uzaktan saplar.','Urnasından kor kül döker, eteğindeki çiçekler açıp kurukafaları kaldırır.','Bütün mumları söner. Karanlıkta yalnız ağladığı yer görünür.','Altı kolu ayrı ayrı kopar. Urnayı tutan kollar gidince külü yere saçılır.'),
3:('Batık geminin kaptanıydı. Derinlik ona geleceği gösterdi, karşılığında yüzünü aldı.','Çapasıyla ezer, dokunaçlarıyla ayaktan yakalar.','Küresini söndürür, arenayı su basar; dokunaçlar suyun altından çıkar.','Karnındaki kese ışıldar, vuracağın yeri önceden görür.','Dokunaçları iki yerinden kopar. Üçü gidince yürüyemez, asasına tutunur.'),
4:('Ormanı gülle fetheden kraliçe. Her diken bir şövalye, her gül bir yemin.','Uzun bacaklarıyla saplar, tırpanıyla geniş yay çizer.','Diken duvarları büyütür, kozasındaki şövalyeleri üstüne salar.','Sırtındaki kara gül açılır; ışıklı özü yaprak yaprak ortaya çıkar.','Bacakları dal gibi kırılır. Dördü gidince gövdesi yere iner.'),
5:('Dökümhanenin ocağını yutmuş ejder. Zincirleri onu tutmak için değil, ateşi içeride tutmak için.','Pençe ve kuyrukla vurur, zincirlerini yerde sürükler.','Kaburga ocağını körükler, uzun alev üfler; zemin eriyikle dolar.','Zincirlerini koparıp havalanır, kopan halkalar üstüne yağar.','Kanadı kopunca uçamaz. Kuyruğu üç yerinden ayrılır, kopan parça çırpınır.'),
6:('Görmemesi için gözü bağlanan melek. Kırıldığı yerden ışık sızıyor.','Süzülür, büyük kılıcıyla üç vuruşluk dizi yapar.','Altı kanadını açar, tüylerini kılıç gibi yağdırır.','Bandı düşer. Baktığı her yer yanar, kendi kanatları da.','Her kanat çifti ayrı kopar; uçuşu, hızı ve tüy yağmuru sırayla biter.'),
7:('Gökleri tutan son bilgin. Kendi başını çıkarıp yerine gökküreyi koydu.','Asasıyla yıldız düşürür, dört eliyle dört ayrı büyü okur.','Usturlabını çevirir; zaman yavaşlar, izlerin sana geri döner.','Gezegenleri çarpıştırır. Düzenek durursa o da durur.','Kopan her kol bir büyüyü susturur. Usturlap düşünce zaman düzelir.'),
8:('Yüz düelloyu kaybetmedi, hiçbirinin kılıcını da geri vermedi. Hepsini sırtında taşır.','Büyük kılıcını sürüyerek gelir, gürzünü savurur.','Sırtından kılıç çekip fırlatır; yere saplananlar birer engel olur.','Göğüs yarığından kor fışkırır, bütün kılıçlar birden kalkar.','Kılıç kolu kopunca sırtındakilerden birini diğer eliyle çeker.'),
9:('Külün ilk efendisi. Boynuzlarının arasında sönmeyen bir tutulma taşır.','Mızrağıyla deler, elindeki kor küreyi yuvarlar.','Kanatlarını kapatır; karanlıkta yalnız tutulmanın halkası görünür.','Tutulmayı arenaya indirir. Işık alan yer yakar, gölge korur.','Boynuzu kırılınca tutulma dağılır, kanadı kopunca yere iner.')}
YAN={4,5}
def pafta(n):
    hero=Image.open(CAN/f'{n:02d}_tam.png').convert('RGB');U=hero.height/2000;S=lambda v:int(round(v*U));W,H=S(3200),hero.height;yazi=lambda a,b,k=600:_y(a,max(6,S(b)),k);d=AD.DIYAR[n];J=json.load(open(CAN/f'{n:02d}.json'));F=json.load(open(CAN/f'{n:02d}_fizik.json'));KJ=J['ol'];sis,ac=[rgb(q) for q in SIS[d]]
    q=np.asarray(Image.fromarray((np.clip(((lambda w,h:(rgb(0x14100F)[None,None]*(.72+.75*fbm(w,h,5,n,6)[...,None])+(sis*.30)[None,None]*np.exp(-(((np.mgrid[0:h,0:w][1]/w-.70)/.36)**2+((np.mgrid[0:h,0:w][0]/h-.28)/.42)**2))[...,None]))(1600,1000)),0,1)*255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32);r=np.random.default_rng(2)
    im=Image.fromarray(np.clip(q+r.normal(size=(H,W,1)).astype(np.float32)*1.3,0,255).astype(np.uint8));del q;D=ImageDraw.Draw(im,'RGBA')
    mk=np.full((H,hero.width),255,np.float32);g=S(130);mk[:,-g:]*=np.linspace(1,0,g)**1.3;im.paste(hero,(0,0),Image.fromarray(mk.astype(np.uint8)));x0=1492;X1=3130;tr,en=AD.ADLAR[n];vu=tuple(int(v*255) for v in ac)
    T=lambda x,y,s,f,b,c,**k:D.text((S(x),S(y)),s,font=yazi(f,b),fill=c,**k)
    def sar(x,y,s,f,b,c,e,sat):
        k='';ft=yazi(f,b)
        for w in s.split():
            if ft.getlength((k+' '+w).strip())>S(e):T(x,y,k,f,b,c);y+=sat;k=w
            else:k=(k+' '+w).strip()
        T(x,y,k,f,b,c);return y+sat
    cz=lambda x,y,s,b,c,k=600:_c(D,S(x),S(y),s,S(b),c,k)
    ad,un=tr.split(', ');bi=cz(x0,164,ad,116,ACK,700);cz(bi/U+26,164,un,54,PRC,600);T(x0+4,190,en,'Italic',32,ORT);T(X1,164,str(n),'Light',88,PRC,anchor='rs');T(X1,190,DY[d],'Medium',26,ORT,anchor='rt');sar(x0,250,M[n][0],'Regular',31,ACK,1560,44)
    # dönüş
    gen=580;zt=346;mn,mx=np.array(J['mn']),np.array(J['mx']);ol=J['ol'];yer=lambda z:zt+gen/2-(z-J['hd'][2])/ol*gen
    for z in np.arange(0,mx[2]+.3,1.):D.line([(S(x0+46),S(yer(z))),(S(X1),S(yer(z)))],fill=(184,155,106,60 if z else 130),width=max(1,S(1.4)));T(x0,yer(z),f'{z:.0f} m','Regular',19,SON,anchor='lm')
    sv=sovalye(S(1.8/ol*gen));im.paste(Image.new('RGB',sv.size,'#5b5349'),(S(x0+46),S(yer(0))-sv.size[1]),sv)
    for i,(a,yz) in enumerate((('on','Ön'),('yan','Yan'),('arka','Arka'))):
        x=x0+128+i*504;p=Image.open(CAN/f'{n:02d}_{a}.png').convert('RGBA').resize((S(gen),S(gen)),Image.LANCZOS);im.paste(p,(S(x),S(zt)),p);T(x+gen/2,yer(0)+20,yz,'Medium',23,ORT,anchor='mt')
    # kopma · iskelet · yakın planlar
    y1=1000;kut=470;p=Image.open(CAN/f'{n:02d}_kopma.png').convert('RGBA');p=p.crop(p.getbbox());k=min(S(kut)/p.width,S(540)/p.height);p=p.resize((int(p.width*k),int(p.height*k)),Image.LANCZOS);im.paste(p,(int(S(x0+kut/2)-p.width/2),int(S(y1+48+270)-p.height/2)),p);cz(x0,y1+26,'Koparılabilir parçalar',32,PRC)
    x2=x0+kut+30;ia=90 if n in YAN else 0;N=1500;p=Image.open(CAN/f"{n:02d}_{'yan' if ia else 'on'}.png").convert('RGBA').resize((N,N),Image.LANCZOS);al=p.split()[3].point(lambda v:int(v*.55));p=p.convert('L').convert('RGB').point(lambda v:int(v*.5+8)).convert('RGBA');p.putalpha(al);O=ImageDraw.Draw(p,'RGBA');ov=Image.new('RGBA',(N,N));O=ImageDraw.Draw(ov);sc=N/ol;pj=lambda q:np.array(tuple(izd(b2(q),J,ia,0,ol,N)))
    for b in F['kemik']:
        a,c=pj(b['bas']),pj(b['son']);r=max(b['kapsul']['r']*sc*.9,5);l=np.linalg.norm(c-a);u=(c-a)/max(l,1e-6);nn=np.array([-u[1],u[0]])*r;an=np.degrees(np.arctan2(nn[1],nn[0]));R=vu+(125,)
        for s in(1,-1):O.line([tuple(a+nn*s),tuple(c+nn*s)],fill=R,width=3)
        O.arc([*(a-r),*(a+r)],an,an+180,fill=R,width=3);O.arc([*(c-r),*(c+r)],an+180,an+360,fill=R,width=3)
    for b in F['kemik']:a,c=pj(b['bas']),pj(b['son']);v=c-a;nn=np.array([-v[1],v[0]]);nn=nn/max(np.linalg.norm(nn),1e-6)*9;m=a+v*.18;O.polygon([tuple(a),tuple(m+nn),tuple(c),tuple(m-nn)],fill=(228,216,194,235));O.ellipse([*(a-7),*(a+7)],fill=(184,155,106,255))
    for c in F['kesik']:
        a=pj(c['yer']);v=pj(np.array(c['yer'])+np.array(c['yon'])*.1)-a;L=np.linalg.norm(v);r=max(c['r']*sc*1.3,20)
        if L<5:O.ellipse([*(a-r),*(a+r)],outline=(226,72,48,255),width=7)
        else:nn=np.array([-v[1],v[0]])/L*r;O.line([tuple(a-nn),tuple(a+nn)],fill=(226,72,48,255),width=9)
    p.alpha_composite(ov);p=p.crop(p.getbbox());k=min(S(kut)/p.width,S(540)/p.height);p=p.resize((int(p.width*k),int(p.height*k)),Image.LANCZOS);im.paste(p,(int(S(x2+kut/2)-p.width/2),int(S(y1+48+270)-p.height/2)),p);cz(x2,y1+26,'İskelet ve çarpışma',32,PRC)
    x3=x2+kut+34;ka=(X1-x3-14)/2;k_=S(ka);yy,xx=np.mgrid[0:k_,0:k_]/k_;z=(rgb(0x100C0B)[None,None]+sis*.75*np.exp(-((xx-.5)**2+(yy-.42)**2)*6)[...,None]);z=Image.fromarray((np.clip(z,0,1)*255).astype(np.uint8)).convert('RGBA')
    for i in range(4):
        a=z.copy();p=Image.open(CAN/f'{n:02d}_ayr{i}.png').convert('RGBA').resize((k_,k_),Image.LANCZOS);a.alpha_composite(p);im.paste(a.convert('RGB'),(S(x3+(i%2)*(ka+14)),S(y1+(i//2)*(ka+14))))
    # alt bilgi
    y2=1650;D.line([(S(x0),S(y2-20)),(S(X1),S(y2-20))],fill=(184,155,106,90),width=max(1,S(1.6)))
    for i,(b,s) in enumerate(zip(('Birinci evre','İkinci evre','Son evre'),M[n][1:4])):x=x0+i*366;T(x,y2,b,'SemiBold',24,PRC);sar(x,y2+36,s,'Regular',23,ACK,336,33)
    for i,(b,s) in enumerate((('Kopunca',M[n][4]),('Zayıf nokta',F['zayif'][0]))):x=x0+i*550;T(x,y2+186,b,'SemiBold',24,PRC);sar(x,y2+222,s,'Regular',23,ACK,510,33)
    x=x0+1130;T(x,y2,'Üretim','SemiBold',24,PRC);boy=f'{mx[2]:.1f}'.replace('.',',')
    for i,(a,b) in enumerate((('Boy',boy+' m'),('Taslak ağ',f"{J['uc']/1e6:.1f}".replace('.',',')+' milyon üçgen'),('Oyun hedefi','12.000 üçgen, en çok 2 malzeme'),('Kemik',f"{len(F['kemik'])}, her birinde bir kapsül"),('Kesik yeri',f"{len(F['kesik'])} (kırmızı çizgi)"),('Kütle',f"{sum(b['kutle'] for b in F['kemik'])/1000:.1f}".replace('.',',')+' ton'))):T(x,y2+36+i*34,a,'Regular',23,ORT);T(x+150,y2+36+i*34,b,'Regular',23,ACK)
    for i,c in enumerate(palet(CAN/f'{n:02d}_on.png')):D.rectangle([S(x+i*84),S(y2+254),S(x+i*84+76),S(y2+292)],fill=tuple(c));T(x+i*84,y2+296,'%02X%02X%02X'%tuple(c),'Regular',15,SON)
    im.save(CAN/f'{n:02d}_pafta.png');im.resize((1920,1200),Image.LANCZOS).save(CAN/f'{n:02d}_pafta_k.png');print(n,'pafta',im.size)
    if U<2:return
    CIK.mkdir(parents=True,exist_ok=True);G=CIK/'blender';G.mkdir(exist_ok=True);k=ascii_(ad);hero.save(CIK/f'{n:02d}_{k}.webp',quality=86,method=4);im.save(CIK/f'{n:02d}_{k}_pafta.webp',quality=80,method=4)
    for a in('on','yan','arka'):Image.open(CAN/f'{n:02d}_{a}.png').save(G/f'{n:02d}_{a}.webp',quality=78,method=4)
    F['olcek']=dict(kare_m=round(ol,4),merkez_blender=[round(v,4) for v in J['hd']]);json.dump(F,open(G/f'{n:02d}_ragdoll.json','w'),ensure_ascii=False,separators=(',',':'))
    for q in sorted(CIK.glob(f'{n:02d}_*'))+sorted(G.glob(f'{n:02d}_*')):print('  ',q.name,q.stat().st_size//1024,'KB')
def levha(U=1.6):
    S=lambda v:int(v*U);w,h,b,al=900,1260,36,92;im=Image.new('RGB',(S(3*w+4*b),S(3*(h+al)+b+250)),(17,13,12));D=ImageDraw.Draw(im,'RGBA');_c(D,S(b),S(140),'Kül Mahzeni: dokuz yeni boss',S(104),ACK,700);D.text((S(b+3),S(172)),'Blender taslak modellerinden boyanmış tablolar',font=_y('Regular',S(34)),fill=ORT)
    for i in range(9):r,c=divmod(i,3);x,y=b+c*(w+b),236+r*(h+al);im.paste(Image.open(CAN/f'{i+1:02d}_tam.png').convert('RGB').resize((S(w),S(h)),Image.LANCZOS),(S(x),S(y)));a,u=AD.ADLAR[i+1][0].split(', ');e=_c(D,S(x),S(y+h+54),a,S(50),ACK,700);_c(D,e+S(14),S(y+h+54),u,S(28),PRC,600)
    CIK.mkdir(parents=True,exist_ok=True);im.save(CIK/'00_levha.webp',quality=86,method=5);im.resize((im.width//3,im.height//3),Image.LANCZOS).save(CAN/'levha_k.png');print('levha',im.size)
if __name__=='__main__':
    for a in sys.argv[1:]:levha() if a=='levha' else pafta(int(a))
