#!/usr/bin/env python3
"""Build the offline edition: one HTML file with the styles, script, pictures, fonts and voices embedded.

Usage:  python tools/build.py
Output: dist/Two Lungs.html
"""
import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TYPES = {".ico": "image/x-icon", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2"}


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def encode(name):
    return base64.b64encode((ROOT / name).read_bytes()).decode()


def embed_assets(text):
    """Replace every quoted picture or font path with a data URL."""

    def data_url(match):
        path = match.group(1)
        return f'"data:{TYPES[Path(path).suffix]};base64,{encode(path)}"'

    return re.sub(r'"(?:\.\./)?(assets/[\w/-]+\.(?:ico|jpg|png|webp|woff2))"', data_url, text)


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise SystemExit(f"Expected exactly one {old!r} in index.html")
    return text.replace(old, new)


def main():
    html = read("index.html")
    html = replace_once(html, '<link rel="stylesheet" href="css/style.css" />', f"<style>\n{read('css/style.css')}</style>")
    html = replace_once(html, '<script src="js/app.js"></script>', f"<script>\n{read('js/app.js')}</script>")
    html = embed_assets(html)

    # The clips go after the app's script, so the page opens before they are read (see src() in js/app.js).
    clips = []
    for voice in ("woman", "man"):
        name = f"assets/audio/{voice}/voice.js"
        timing = read(name)
        clips += re.findall(r'"(assets/audio/[\w/-]+\.mp3)"', timing)
        html = replace_once(html, f'<script src="{name}"></script>', f"<script>\nwindow.ROSARY_EMBEDDED=true;\n{timing}</script>")
    data = "".join(f'<script type="text/plain" data-f="{clip}">{encode(clip)}</script>\n' for clip in clips)
    html = replace_once(html, "</body>", data + "</body>")

    out = ROOT / "dist" / "Two Lungs.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8", newline="\n")
    print(f"Wrote {out.relative_to(ROOT)} ({out.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
