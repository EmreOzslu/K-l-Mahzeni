"""Same-frame skeleton diagrams. Usage: python compare.py /tmp/motion675.json out.png"""
import sys,json,math
from PIL import Image,ImageDraw,ImageFont
rows=json.load(open(sys.argv[1]))
names=['Yarma','Ezici Darbe','Deprem','Kıvılcım','Ateş Topu']
im=Image.new('RGB',(1200,1500),'#0e151d')
d=ImageDraw.Draw(im)
def label(x,y,text,size=18,color='#dfe7ee'):
 d.text((x,y),text,font=ImageFont.truetype('DejaVuSans.ttf',size),fill=color)
def pair(v,x,y,angle):
 def draw(points,c):
  def project(p):
   a=angle
   return (x+88*(math.cos(a)*p['x']-math.sin(a)*p['z']),y-88*(p['y']-.2*(math.sin(a)*p['x']+math.cos(a)*p['z'])))
  pts=list(map(project,points))
  for path in [[0,1,2],[1,3,4,5],[1,6,7,8],[0,9,10,11],[0,12,13,14]]:
   d.line([pts[i] for i in path],fill=c,width=4)
  for j,(u,w) in enumerate(pts):
   r=8 if j==2 else 3
   d.ellipse((u-r,w-r,u+r,w+r),outline=c,width=2)
 draw(v['before'],'#f09363')
 draw(v['after'],'#42dec5')
label(27,19,'KÜL MAHZENİ    /    675     •     Aynı karede dünya koordinatları',25)
label(870,24,'ÖNCE',18,'#f09363');label(970,24,'SONRA',18,'#42dec5')
for i,title in enumerate(['Hazırlık  /  yan','Hazırlık  /  ön','Salım  /  yan','Salım  /  ön']):
 label(208+250*i,76,title)
for j,(k,row) in enumerate(rows.items()):
 y=117+210*j
 d.line((25,y,1175,y),'#344353')
 label(26,y+65,names[j],20)
 label(26,y+101,'Δ ayak ≤ %.4f'%row['ankle'],14)
 for i,stage in enumerate(['load','release']):
  if stage in row['poses']:
   for a in [0,1]:pair(row['poses'][stage],285+500*i+250*a,y+185,.85-1.57*a)
d.line((25,1167,1175,1167),'#344353')
label(26,1183,'Hafif hasar  /  iki aday girişi  •  torba sırası ve seçilen poz, harmanlama öncesi',17)
for i,k in enumerate(['s_yarma','c_kivilcim']):
 if 'match' not in rows[k]:continue
 label(20+600*i,1350,['Şövalye','Cadı'][i])
 for a in [0,1]:pair(rows[k]['match'],245+560*i+250*a,1460,.85-1.57*a)
im.save(sys.argv[2])
