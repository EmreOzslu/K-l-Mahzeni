"""Kül Tacı · Fırtına Cadısı, a single rigid skinned diadem on the shipped CC0 rig.
blender -b -t 2 --python-exit-code 1 -P tools/blender/kultaci.py [-- /tmp/kultaci.glb]
"""
from math import cos, hypot, sin
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ocak import SOURCE, faces, finish, head, join_rows, pack, vert

source = SOURCE.with_name('cadi.glb')
dest = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else source.with_name('kultaci.glb')
slate, iron, pewter, silver = 0x222337, 0x40495b, 0x8395ab, 0xcfdae0
brass, edge, ink, blue, ice = 0x97764b, 0xd4ba8a, 0x1c3042, 0x5385a1, 0xa3cde1


def sealed(rows):
    join_rows(rows)
    faces.append(tuple(reversed(rows[0])))
    faces.append(tuple(rows[-1]))


def vane(side, path, palette):
    """Sweep a creased, bevel-edged plate. The final knots are blunt at game scale."""
    rows = []
    for i, (x, y, z, width, depth) in enumerate(path):
        a, b = path[max(i-1, 0)], path[min(i+1, len(path)-1)]
        dx, dy = side*(b[0]-a[0]), b[1]-a[1]
        length = hypot(dx, dy)
        def point(u, v, c):
            d = u*width*side / length
            return vert((side*x-dy*d, y+dx*d, z+v*depth), c, head)
        rim, enamel, crest = palette
        row = [point(u, v, c) for u, v, c in
               ((1, 0, rim), (.77, .57, enamel), (0, 1, crest), (-.77, .57, enamel),
                (-1, 0, rim), (-.63, -.62, iron), (0, -.86, crest), (.63, -.62, iron))]
        rows.append(row if side == 1 else row[::-1])
    sealed(rows)


def seal(x, y, z, w, h, d):
    """Faceted stone held between two chased bezels, visible above and behind."""
    rows = []
    for radius, t, colour in ((.15, -1, ice), (.68, -.59, blue), (.80, -.56, edge),
                              (1, 0, brass), (.83, .54, edge), (.68, .55, ink),
                              (.54, .78, blue), (.13, 1, ice)):
        rows.append([vert((x+u*w*radius, y+v*h*radius, z+t*d), colour, head, .90+.18*v-.12*u)
                     for u, v in ((0, -1), (1, 0), (0, 1), (-1, 0))])
    sealed(rows)


# A split torc, not a second hair cap. Leave the low centre back open for the braid.
band = []
for i in range(-16, 17):
    a = 2.55*i/16
    height = 1.659+.013*cos(a)+.004*cos(4*a)
    band.append([vert(((.084+r)*sin(a), height+h, .033+(.111+r)*cos(a)), c, head)
                 for r, h, c in ((.004, -.012, brass), (-.004, -.010, iron),
                                 (-.004, .009, slate), (.003, .016, silver),
                                 (.009, .011, pewter), (.011, .006, slate),
                                 (.011, -.005, ink), (.009, -.011, edge))])
sealed(band)

for s in (-1, 1):
    # Split ring of ash behind the hair. The high centre stays hollow under the setting.
    vane(s, [(.087, 1.653, .025, .011, .010), (.122, 1.680, -.009, .018, .013),
             (.143, 1.721, -.029, .017, .012), (.143, 1.762, -.038, .012, .010),
             (.118, 1.803, -.041, .011, .009), (.076, 1.831, -.040, .009, .008),
             (.033, 1.836, -.034, .006, .006), (.014, 1.822, -.029, .004, .004)],
         (edge, slate, pewter))
    # Three staggered quills with negative space between their tips.
    vane(s, [(.097, 1.661, .017, .009, .007), (.134, 1.700, -.012, .020, .014),
             (.173, 1.732, -.034, .016, .011), (.196, 1.772, -.058, .009, .007),
             (.205, 1.806, -.071, .0017, .002)], (silver, iron, pewter))
    vane(s, [(.089, 1.657, .033, .014, .007), (.132, 1.681, .017, .016, .012),
             (.171, 1.696, -.009, .011, .009), (.203, 1.721, -.028, .002, .002)],
         (edge, slate, brass))
    vane(s, [(.137, 1.768, -.038, .008, .007), (.129, 1.801, -.053, .013, .009),
             (.119, 1.830, -.064, .009, .006), (.123, 1.860, -.079, .002, .002)],
         (silver, ink, blue))
    # Brow scroll and temple joints: keep the eyes and central parting unobstructed.
    vane(s, [(.008, 1.676, .151, .011, .007), (.036, 1.697, .139, .012, .009),
             (.062, 1.698, .118, .008, .007), (.075, 1.717, .093, .002, .002)],
         (silver, iron, edge))
    seal(s*.101, 1.665, .045, .017, .034, .012)
seal(0, 1.681, .156, .022, .039, .016)
seal(0, 1.823, -.030, .032, .053, .018)
finish('KulTaci_helm')
pack(dest, source, 'Kül Tacı')
