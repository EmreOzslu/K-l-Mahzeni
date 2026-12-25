import importlib
ADLAR={1:('Hadran, Bin Kilit','Hadran of the Thousand Locks'),2:('Selmeth, Yas Gelini','Selmeth, Bride of Mourning'),3:('Nauthar, Derin Kâhin','Nauthar, Oracle of the Deep'),4:('Ismere, Diken Kraliçe','Ismere, the Briar Queen'),5:('Vargrim, Zincirli Ejder','Vargrim, the Chained Wyrm'),6:('Serafel, Kör Melek','Serafel, the Blind Angel'),7:('Ovidar, Gökküre Bekçisi','Ovidar, Keeper of the Spheres'),8:('Rothgar, Kılıç Mezarı','Rothgar, Grave of Swords'),9:('Azmerith, Kül Tutulması','Azmerith, the Ashen Eclipse')}
DIYAR={1:1,2:1,3:2,4:3,5:4,6:5,7:5,8:6,9:6}
def bul(n):return getattr(importlib.import_module(f'b{n}'),'kur')
