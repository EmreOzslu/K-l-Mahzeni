"""Share only the reviewed WebAudio recovery code with the public demo."""

LEGACY_WAKE = "const wake10={page:false,native:false,job:null,retry:0,attempts:0};"
BOOT = "/* ---------- boot ---------- */"


def apply_demo_audio(page: str, lifecycle: str) -> str:
    lifecycle = lifecycle.rstrip() + "\n"
    if not lifecycle.startswith("/* One WebAudio context and mixer;") or \
            lifecycle.count("function auWake(gesture)") != 1 or BOOT in lifecycle:
        raise ValueError("Unexpected reviewed WebAudio lifecycle")
    if page.count(BOOT) != 1 or page.count("function auWake(gesture)") != 1:
        raise ValueError("Unexpected demo WebAudio lifecycle markers")
    if page.count(lifecycle + BOOT) == 1:
        return page  # Already packed; keep exactly the same bytes.
    if page.count(LEGACY_WAKE) != 1:
        raise ValueError("Expected one legacy demo WebAudio lifecycle")
    start = page.index(LEGACY_WAKE)
    end = page.index(BOOT)
    if end <= start or end - start > 8192 or "function auWake(gesture)" not in page[start:end]:
        raise ValueError("Demo WebAudio lifecycle boundary moved")
    return page[:start] + lifecycle + page[end:]
