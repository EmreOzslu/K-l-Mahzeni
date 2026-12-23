"""Presentation-only transform of the two-dungeon demo, not the beta build."""
from pathlib import Path

OLD = "  el('small','KÜL MAHZENİ     ·     DEMO     /     02');"
END = "  d.addEventListener('cancel',"
RENDER = r"""
  d.classList.add('kmPoster');
  const hero=el('section','',d);hero.className='kmPosterHero';
  const sigil=el('p','',hero);sigil.className='kmPosterSigil';
  const diamond=el('span','◆',sigil);diamond.setAttribute('aria-hidden','true');
  el('span',lang('ASHBELOW  /  SEZON I','ASHBELOW  /  SEASON I'),sigil);
  const art=el('div','',hero);art.className='kmPosterArt';art.setAttribute('aria-hidden','true');
  for(const [slot,asset] of [['knight','sovalye'],['witch','cadi']]){
   const img=el('img','',art);img.className='kmPosterFig kmPosterFig--'+slot;
   img.src='assets/intro/class-'+asset+'.webp';img.alt='';img.decoding='async';img.draggable=false;
  }
  const story=el('div','',hero);story.className='kmPosterStory';
  const rule=el('span','',story);rule.className='kmPosterRule';rule.setAttribute('aria-hidden','true');
  const title=el('p',lang('İki mahzen yalnızca eşikti.','Two dungeons were only the threshold.'),story);title.className='kmPosterHeadline';
  const classes=el('p',lang('Kül Şövalyesi  ·  Fırtına Cadısı','Ash Knight  ·  Storm Witch'),story);classes.className='kmPosterClasses';
  const features=el('ul','',story);features.className='kmPosterFeatures';
  for(const label of [lang('Derin mahzenler','Deeper dungeons'),lang('Bölge patronları','Realm bosses'),lang('Nadir ganimet','Rare loot')])el('li',label,features);

  const right=el('section','',d);right.className='kmPosterAccess';
  const ribbon=el('p',lang('BROREST  /  MAHZEN 03+','BROREST  /  DUNGEON 03+'),right);ribbon.className='kmPosterRibbon';
  const heading=el('h2',endpoint?lang('Devamı için erişim iste','Request access to continue'):lang('İkinci mahzenin sonu','The end of the second dungeon'),right);
  heading.id='kmDemoTitle';heading.tabIndex=-1;
  el('p',endpoint?lang('E-posta adresini bırak. Onaydan sonra üçüncü mahzene inebilirsin.','Leave your email. Once approved, you can descend to the third dungeon.'):
    lang('Demo ilk iki mahzeni kapsıyor. Erişim talepleri henüz açılmadı.','The demo includes the first two dungeons. Access requests are not open yet.'),right).id='kmDemoNote';
  if(endpoint)mountRequest(d,(tag,label,parent=right)=>el(tag,label,parent));
  if(beta&&endpoint){
   const google=el('a',lang('Google ile erişim iste','Request access with Google'),right);
   google.className='kmPosterGoogle';google.id='kmDemoGoogle';
   const destination=new URL(beta,document.baseURI);destination.searchParams.set('apply','google');
   google.href=destination.href;google.target='_blank';google.rel='noopener noreferrer';google.referrerPolicy='no-referrer';
  }
  const row=el('div','',right);row.className='kmPosterActions';
  if(beta){
   const a=el('a',lang('Özel betaya giriş','Sign in to the private beta'),row);
   a.href=beta;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';
  }
  const town=el('button',lang('Kaleye dön','Return to town'),row);
  if(Z===TOWN)town.hidden=true;
  town.onclick=()=>{close();goTown();};
  const stay=el('button',lang('Oyuna dön','Keep playing'),row);stay.id='kmDemoPlay';stay.onclick=close;
""".lstrip("\n")

ART = ("assets/artbook/g-05.webp","assets/intro/class-sovalye.webp","assets/intro/class-cadi.webp")

def apply_demo_poster(page, output):
    assert all((output / p).is_file() for p in ART), "Demo poster artwork missing from reviewed manifest"
    assert page.count(OLD)==1 and page.count(END)==1 and page.count("</head>")==1
    start=page.index(OLD)
    end=page.index(END,start)
    page=page[:start]+RENDER+page[end:]
    old_focus="  stay.focus({preventScroll:true});"
    assert page.count(old_focus)==1
    page=page.replace(old_focus,"  heading.focus({preventScroll:true});",1)
    css=Path(__file__).with_name("demo-poster.css").read_text()
    # Shared presentation controls run in the game's closure, before CSP hashes are generated.
    src=Path(__file__).resolve().parents[2]/"src"
    css+="\n"+(src/"css/932_konfor.css").read_text(encoding="utf-8")
    controls=(src/"js/x/932_konfor.js").read_text(encoding="utf-8")
    css+="\n"+(src/"css/994_ipek.css").read_text(encoding="utf-8")
    controls+="\n"+(src/"js/x/994_ipek.js").read_text(encoding="utf-8")
    # Share only the trail renderer. Never replace demo combat or contact sampling.
    blade=(src/"js/x/258_silah_izi.js").read_text(encoding="utf-8")
    a,b=" function rail(i){"," function reset(a){a.head=0;"
    assert page.count(a)==page.count(b)==blade.count(a)==blade.count(b)==1
    page=page[:page.index(a)]+blade[blade.index(a):blade.index(b)]+page[page.index(b):]
    boundary="\n})();\n</script>\n</body>"
    assert page.count(boundary)==1 and "</script" not in controls.lower() and "</style" not in css.lower()
    page=page.replace(boundary,"\n"+controls+boundary,1)
    return page.replace("</head>",f"<style>{css}</style></head>",1)
