#!/usr/bin/env python3
"""Compare reversible full-file codecs on two checked-in GLBs, without changing assets."""
import gzip
import json
import shutil
import statistics
import subprocess
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FILES = ('assets/hero/sovalye.glb', 'assets/hero/cadi.glb')
RIG = ROOT / 'tools/perf101/mocap_skin455.cjs'


def zstd(raw, *options):
    return subprocess.run(('zstd', '-qc', *options), input=raw,
                          capture_output=True, check=True).stdout


def rig(root):
    run = subprocess.run(('node', str(RIG), str(root)),
                         capture_output=True, text=True, check=True)
    return [json.loads(line) for line in run.stdout.splitlines() if line.startswith('{')]


def main():
    with tempfile.TemporaryDirectory(prefix='km-hero-codecs-') as dest:
        target = Path(dest)
        for folder in ('vendor', 'src'):
            (target / folder).symlink_to(ROOT / folder, target_is_directory=True)
        for name in FILES:
            raw = (ROOT / name).read_bytes()
            out = target / name
            out.parent.mkdir(parents=True, exist_ok=True)
            candidates = (
                ('gzip-6', gzip.compress(raw, compresslevel=6, mtime=0), gzip.decompress),
                ('zstd-8', zstd(raw, '-8'), lambda b: zstd(b, '-d')),
            )
            for label, packed, decode in candidates:
                timings = []
                for _ in range(7):
                    start = time.perf_counter()
                    decoded = decode(packed)
                    timings.append((time.perf_counter() - start) * 1000)
                    assert raw == decoded, (name, label)
                out.write_bytes(decoded)
                print(json.dumps(dict(file=name, codec=label, original=len(raw),
                                      packed=len(packed), decode_p50_ms=round(statistics.median(timings), 2))))
        baseline, rebuilt = rig(ROOT), rig(target)
        assert baseline == rebuilt and len(baseline) == 2
        print(json.dumps(dict(rig_match=True, classes=[x['cls'] for x in baseline])))


if __name__ == '__main__':
    if not shutil.which('zstd') or not shutil.which('node'):
        raise SystemExit('Requires zstd and node.')
    main()
