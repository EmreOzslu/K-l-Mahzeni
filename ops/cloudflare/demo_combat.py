"""Include reviewed gameplay layers in the restricted two-floor build only."""
import hashlib
import re

LAYERS = (
    '579_kor_ofkesi.js', '585_ashengine.js', '586_duello.js',
    '587_momentum.js', '588_mocap_yuz.js', '589_storm.js', '594_ashfive.js', '670_kor_baskisi.js',
    '675_motionstudy.js', '740_combat.js', '782_kasif.js', '875_kivilcim.js',
)


def apply_demo_combat(page, root, out):
    # Keep the separate save namespace, access checks and public asset manifest.
    end = '\n})();\n</script>\n</body>'
    hook = 'if(stamp===frame)return;frame=stamp;'
    assert page.count(end) == page.count(hook) == 1, 'Review demo script boundaries'
    chunks = []
    for name in LAYERS:
        code = (root / 'src/js/x' / name).read_text(encoding='utf-8')
        code = re.sub(r'\A/\*.*?\*/', '', code, count=1, flags=re.S)
        code = re.sub(r'(?m)^[ \t]*//.*$', '', code).strip()
        assert '</script' not in code.lower() and code not in page
        chunks.append(code)
    # Atlas uses only the two demo floors already loaded. It has no save keys or network access.
    atlas = (root / 'src/css/782_kasif.css').read_text(encoding='utf-8')
    assert page.count('</head>') == 1 and '</style' not in atlas.lower()
    page = page.replace('</head>', '<style>' + atlas + '</style></head>')
    data = (out / 'assets/hareket/mocap588.bin').read_bytes()
    version = hashlib.sha256(data).hexdigest()[:10]
    assert f'v:"{version}",bytes:{len(data)}' in chunks[4], 'Stale clip data'
    page = page.replace(hook, hook + '\n   KOR579.blade(r,samplingBox);')
    return page.replace(end, '\n' + '\n'.join(chunks) + end)
