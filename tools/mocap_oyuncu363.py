#!/usr/bin/env python3
"""100STYLE (Mason, Starke, Komura; CC BY 4.0) → town player arm curves.
Run from checkout, with --archive 100STYLE.zip to verify raw frames.
No raw capture, editor dependency or runtime download in the game."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import zipfile
import zlib

import numpy as np
from mocap_kasaba348 import decode

ROOT = Path(__file__).resolve().parents[1]
STYLE = ROOT / 'editor/mocap-style'
MODULE = ROOT / 'src/js/x/363_oyuncu_ritmi.js'
EXCERPTS = {
    'ID': (975, '332d47db5fb720871321fc6bc4351f02819e1ba160ef885ab5b41e8e1319de2b'),
    'FR': (2072, '91a716c9cd8ba74b88db0725f5741f90bae535ca92fa94018468e6b745ea8e09'),
}


def points(code, archive):
    start, digest = EXCERPTS[code]
    motions = json.loads((STYLE / 'index.json').read_text())['motions']
    m = next(m for m in motions if m['id'] == 'style_Neutral_' + code)
    assert m['original'] == f'Neutral_{code}.bvh' and m['n'] == 67
    part = zlib.decompress((STYLE / f"part-{m['part']:02}.bin").read_bytes())
    buf = part[m['a']:m['a'] + m['l']]
    assert hashlib.sha256(buf).hexdigest() == digest, 'Workshop excerpt changed; review manually'
    if archive:
        from editor_mocap_style351 import readposes, STYLE as JOINTS
        with zipfile.ZipFile(archive) as z:
            raw = z.read('100STYLE/Neutral/' + m['original'])
        assert readposes(raw, JOINTS, start, start+219)[0] == buf
    return decode(buf, m['n'])


def angles(p):
    # Shoulder-local horizontal frame: the performer changes heading in the capture.
    across = p[:, 7] - p[:, 11]
    across[:, 1] = 0
    across /= np.linalg.norm(across, axis=1)[:, None]
    forward = np.cross(across, [0., 1., 0.])
    toes = p[:, 17] - p[:, 16] + p[:, 21] - p[:, 20]
    dot = lambda x, y: (x * y).sum(axis=1)
    forward *= np.sign(dot(toes, forward).mean())
    channels, twist = [], []
    def local(v):
        return np.column_stack((-dot(v, across), v[:, 1], dot(v, forward))) / np.linalg.norm(v, axis=1)[:, None]
    for shoulder, sign in [(7, 1), (11, -1)]:
        up = p[:, shoulder+1] - p[:, shoulder]
        fore = p[:, shoulder+2] - p[:, shoulder+1]
        length = np.linalg.norm(up, axis=1) * np.linalg.norm(fore, axis=1)
        # Pitch (+towards the back), outward angle, flexion.
        channels += [np.arctan2(-dot(up, forward), -up[:, 1]),
                     np.arctan2(sign * dot(up, across), -up[:, 1]),
                     np.arccos(np.clip(dot(up, fore) / length, -1, 1))]
        # Remove the shortest arc from down to the upper arm; the remaining
        # forearm azimuth specifies the plane of elbow flexion.
        u, f = local(up), local(fore)
        v = np.cross([0., -1., 0.], u)
        neutral = f - np.cross(v, f) + np.cross(v, np.cross(v, f))/(1 - u[:, 1, None])
        twist.append(np.arctan2(neutral[:, 0], neutral[:, 2]))
    return np.column_stack(channels + twist), dot(p[:, 15] - p[:, 19], forward)


def loop(values, start, end):
    # Match endpoint values, keeping the mean. Three taps suppress quantization steps.
    grid = np.linspace(start, end, 33)
    data = np.column_stack([np.interp(grid, np.arange(len(v)), v) for v in values.T])
    data -= np.outer(np.linspace(-.5, .5, 33), data[-1] - data[0])
    data = data[:-1]
    return (.25 * np.roll(data, -1, 0) + .5 * data + .25 * np.roll(data, 1, 0))


def capture(archive=None):
    idle, _ = angles(points('ID', archive))
    run, knee = angles(points('FR', archive))
    peaks = [i for i in range(1, len(knee)-1)
             if knee[i] > knee[i-1] and knee[i] >= knee[i+1] and knee[i] > .50 * knee.max()]
    assert peaks == [12, 26, 41, 56]
    stride = np.mean([loop(run, a, b) for a, b in zip(peaks, peaks[1:])], axis=0)
    curves = {'idle': loop(idle, 0, len(idle)-1), 'run': stride}
    return {key: np.rint(data * 1000).astype(int).flatten().tolist() for key, data in curves.items()}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive', type=Path)
    parser.add_argument('--write', action='store_true')
    options = parser.parse_args()
    content = json.dumps(capture(options.archive), separators=(',', ':'))
    before = MODULE.read_text()
    after, matches = re.subn(r'/\*CAPTURE_START\*/.*?/\*CAPTURE_END\*/',
                             '/*CAPTURE_START*/'+content+'/*CAPTURE_END*/', before, flags=re.S)
    assert matches == 1
    if options.write:
        MODULE.write_text(after)
    else:
        assert before == after, 'Run tools/mocap_oyuncu363.py --write and review'
    print('Neutral_ID + Neutral_FR / 32 x 8 x 2:', hashlib.sha256(content.encode()).hexdigest())
