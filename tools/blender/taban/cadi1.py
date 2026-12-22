import sys,os
exec(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'lib2.py')).read())
def sym(p,w):return [(p%s,w) for s in 'lr']
T='.target.gz'
EX=[('head/head-oval'+T,.55),('head/head-fat-decr'+T,.15),('chin/chin-triangle'+T,.35),('chin/chin-width-decr'+T,.3),('chin/chin-prominent-incr'+T,.2),('nose/nose-scale-horiz-decr'+T,.4),('nose/nose-point-up'+T,.25),('nose/nose-hump-decr'+T,.4),('nose/nose-nostrils-width-decr'+T,.3),('nose/nose-scale-vert-decr'+T,.12),
 ('mouth/mouth-lowerlip-volume-incr'+T,.5),('mouth/mouth-upperlip-volume-incr'+T,.4),('mouth/mouth-scale-horiz-decr'+T,.1),('mouth/mouth-cupidsbow-incr'+T,.3),('mouth/mouth-angles-up'+T,.15),('neck/neck-scale-horiz-decr'+T,.35),('eyebrows/eyebrows-angle-up'+T,.35)]
for a,w in(('cheek/%s-cheek-bones-incr',.55),('cheek/%s-cheek-inner-decr',.25),('eyes/%s-eye-scale-incr',.35),('eyes/%s-eye-corner2-up',.45),('eyes/%s-eye-bag-decr',.7),('eyes/%s-eye-height2-incr',.12)):EX+=sym(a+T,w)
MHP=dict(muscle=.42,weight=.38,height=.8,g='female',boy=1.74,extra=EX)
