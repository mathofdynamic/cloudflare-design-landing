#!/usr/bin/env python3
"""Inline the skill's CSS/JS into a page.

usage:  python3 scripts/build.py <your-page.html> [out.html]

Your page keeps the template's two placeholder comments:
  /* >>> PASTE assets/cf.css HERE (whole file, unchanged) <<< */   (or dash.css)
  /* >>> PASTE assets/cf.js HERE <<< */                             (or dash.js)
This script replaces them with the real files. It also replaces <!-- CF:GLOBE --> (Europe/Africa),
<!-- CF:GLOBE-AMERICAS --> and <!-- CF:GLOBE-ASIA --> with the dotted-globe SVGs. With no out path it rewrites the page in place.
"""
import pathlib, sys

ASSETS = pathlib.Path(__file__).resolve().parent.parent / "assets"
PAIRS = {
    "/* >>> PASTE assets/cf.css HERE (whole file, unchanged) <<< */": "cf.css",
    "/* >>> PASTE assets/cf.js HERE <<< */": "cf.js",
    "/* >>> PASTE assets/dash.css HERE (whole file, unchanged) <<< */": "dash.css",
    "/* >>> PASTE assets/dash.js HERE <<< */": "dash.js",
}

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else src
    html = src.read_text(encoding="utf-8"); n = 0
    for marker, name in PAIRS.items():
        if marker in html:
            html = html.replace(marker, (ASSETS / name).read_text(encoding="utf-8")); n += 1
    # dotted globe placeholders: <!-- CF:GLOBE -->, <!-- CF:GLOBE-AMERICAS -->, <!-- CF:GLOBE-ASIA -->
    for marker, name in {"<!-- CF:GLOBE -->": "globe.svg", "<!-- CF:GLOBE-AMERICAS -->": "globe-americas.svg", "<!-- CF:GLOBE-ASIA -->": "globe-asia.svg"}.items():
        if marker in html:
            html = html.replace(marker, (ASSETS / name).read_text(encoding="utf-8")); n += 1
    if n == 0:
        sys.exit("No placeholders found. Start from assets/template-home.html or assets/template-dashboard.html.")
    out.write_text(html, encoding="utf-8")
    print(f"inlined {n} file(s) -> {out}")

if __name__ == "__main__":
    main()
