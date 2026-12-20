"""Local tests for public demo-only atlas packaging."""
from pathlib import Path
from argparse import ArgumentParser
from demo_atlas import OLD_STATE, OLD_FETCH, NEW_STATE, NEW_FETCH, apply_demo_atlas


def verify(root: Path) -> None:
    raw = (root / 'demo/index.html').read_text(encoding='utf-8')
    candidate = apply_demo_atlas(raw, root)
    assert candidate != raw
    assert candidate.replace(NEW_STATE, OLD_STATE, 1).replace(NEW_FETCH, OLD_FETCH, 1) == raw
    assert apply_demo_atlas(candidate, root) == candidate
    for broken in (
        raw.replace(OLD_FETCH, OLD_FETCH.replace('img.src=p.src', 'img.src=p.alt'), 1),
        raw.replace('const KMART556=(()=>{', 'const KMART557=(()=>{', 1),
        raw + "\nconst KMART556=(()=>{",
        raw.replace(OLD_FETCH, NEW_FETCH, 1),
        raw.replace(OLD_STATE, NEW_STATE, 1),
        raw.replace(OLD_FETCH, OLD_FETCH + NEW_FETCH, 1),
        candidate.replace(NEW_FETCH, NEW_FETCH + OLD_FETCH, 1),
        candidate.replace(NEW_STATE, NEW_STATE + OLD_STATE, 1),
    ):
        try:
            apply_demo_atlas(broken, root)
        except ValueError:
            continue
        raise AssertionError('Unexpected template must fail closed')
    print('10 demo packaging checks passed: exact scope, idempotence and 8 drift cases.')


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('root', type=Path, nargs='?', default=Path.cwd())
    verify(parser.parse_args().root)
