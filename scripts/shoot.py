"""Screenshots every design (cover, opened hero, full page) and reports console errors.
Usage: python3 scripts/shoot.py BASE_URL OUT_DIR"""
import json, re, sys, pathlib
from playwright.sync_api import sync_playwright

base, out = sys.argv[1], pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
ids = re.findall(r"\{ id: '([a-z-]+)'", pathlib.Path('src/designs/registry.ts').read_text())
report = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for i in ids:
        errors = []
        page = b.new_page(viewport={'width': 390, 'height': 760}, device_scale_factor=2, is_mobile=True, has_touch=True)
        page.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(f'{base}/#/preview/{i}'); page.wait_for_timeout(900)
        page.add_style_tag(content='.back-chip,.gate-skip{display:none}')
        page.wait_for_timeout(2200)
        page.screenshot(path=out / f'{i}-cover.png')
        page.goto('about:blank'); page.goto(f'{base}/#/preview/{i}?open=1'); page.wait_for_timeout(2600)
        page.screenshot(path=out / f'{i}-open.png')
        wide = page.evaluate('document.documentElement.scrollWidth')
        height = page.evaluate('document.documentElement.scrollHeight')
        page.screenshot(path=out / f'{i}-full.png', full_page=True)
        report[i] = {'width': wide, 'height': height, 'errors': errors[:5]}
        page.close()
    b.close()
print(json.dumps(report, indent=1))
