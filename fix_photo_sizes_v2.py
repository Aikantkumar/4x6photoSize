#!/usr/bin/env python3
"""
fix_photo_sizes_v2.py -- run from the project root (folder containing /src)

    python3 fix_photo_sizes_v2.py --dry-run   # preview
    python3 fix_photo_sizes_v2.py             # apply

Makes every print-size / pixel / aspect-ratio value follow the PixelMeasures
convention (https://www.pixelmeasures.com/photo-sizes/): WIDTH x HEIGHT, so
    4x6  = 1200 x 1800 px @ 300 PPI  (2:3)     5x7  = 1500 x 2100 (5:7)
    8x10 = 2400 x 3000 px @ 300 PPI  (4:5)     2x3  =  600 x  900 (2:3)
Studios now open in portrait (true 4x6 / 5x7 / 8x10); landscape stays available.
Idempotent: safe to run more than once.
"""
import re
import sys
from pathlib import Path

DRY = "--dry-run" in sys.argv
SRC = Path("src")
if not SRC.is_dir():
    sys.exit("Run this from the project root (the folder that contains ./src).")

changed, problems = set(), []


def edit(rel, pairs, regex=False):
    path = SRC / rel
    if not path.exists():
        problems.append(f"{rel}: file not found")
        return
    text = orig = path.read_text(encoding="utf-8")
    for item in pairs:
        old, new = item[0], item[1]
        done = item[2] if len(item) > 2 else new
        if regex:
            text, n = re.subn(old, new, text, flags=re.S)
            found = n > 0
            already = re.search(done, text, flags=re.S) is not None
        else:
            found = old in text
            text = text.replace(old, new)
            already = done in text
        if not found and not already:
            problems.append(f"{rel}: not found -> {old[:80]!r}")
    if text != orig:
        changed.add(rel)
        if not DRY:
            path.write_text(text, encoding="utf-8")


def portrait_default(rel, suffix=""):
    """Highlight the VERTICAL button instead of HORIZONTAL (matches orientation='portrait')."""
    s = re.escape(suffix)
    base = r"flex-1 py-2 px-3 text-xs font-bold uppercase bg-\[#202020\] "
    edit(rel, [
        (r'(id="orient-landscape' + s + r'"\s+class=")' + base + r"border-2 border-\[#FFC000\] text-white flex",
         r"\1flex-1 py-2 px-3 text-xs font-bold uppercase bg-[#202020] border-2 border-transparent text-[#969696] hover:text-white flex",
         r'id="orient-landscape' + s + r'"\s+class="flex-1[^"]*border-transparent'),
        (r'(id="orient-portrait' + s + r'"\s+class=")' + base + r"border-2 border-transparent text-\[#969696\] hover:text-white flex",
         r"\1flex-1 py-2 px-3 text-xs font-bold uppercase bg-[#202020] border-2 border-[#FFC000] text-white flex",
         r'id="orient-portrait' + s + r'"\s+class="flex-1[^"]*border-\[#FFC000\]'),
    ], regex=True)


# ============================================================ HUB / GLOBAL
edit("pages/index.astro", [
    ("px300: '1800 x 1200 px', ratio: '3:2 (1.5:1)'", "px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)'"),
    ("px300: '2100 x 1500 px', ratio: '7:5 (1.4:1)'", "px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)'"),
    ("px300: '3000 x 2400 px', ratio: '5:4 (1.25:1)'", "px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)'"),
    ("px300: '900 x 600 px', ratio: '3:2 (1.5:1)'", "px300: '600 x 900 px', ratio: '2:3 (1:1.5)'"),
    ("(1800x1200 px @ 300 DPI)", "(1200x1800 px @ 300 DPI)"),
    ("(1800x1200 pixels at 300 DPI)", "(1200x1800 pixels at 300 DPI)"),
    ("1800 &times; 1200 PX", "1200 &times; 1800 PX"),
    ("1875 &times; 1275 PX", "1275 &times; 1875 PX"),
    ("3600 &times; 2400 PX", "2400 &times; 3600 PX"),
    ("3:2 (1.50 : 1)", "2:3 (1 : 1.50)"),
    ("standard photo paper is <strong>3:2 (4x6)</strong>", "standard photo paper is <strong>2:3 (4x6)</strong>"),
])

edit("layouts/Layout.astro", [
    ("(1800x1200 px @ 300 DPI)", "(1200x1800 px @ 300 DPI)"),
])

edit("components/Footer.astro", [
    ("4x6 Photo Size Studio (1800×1200)", "4x6 Photo Size Studio (1200×1800)"),
    ("5x7 Photo Size Studio (2100×1500)", "5x7 Photo Size Studio (1500×2100)"),
    ("8x10 Photo Size Studio (3000×2400)", "8x10 Photo Size Studio (2400×3000)"),
    ("4x6 Print: 1800 × 1200 px @ 300 DPI (3:2 Ratio)", "4x6 Print: 1200 × 1800 px @ 300 DPI (2:3 Ratio)"),
    ("5x7 Print: 2100 × 1500 px @ 300 DPI (7:5 Ratio)", "5x7 Print: 1500 × 2100 px @ 300 DPI (5:7 Ratio)"),
    ("8x10 Print: 3000 × 2400 px @ 300 DPI (5:4 Ratio)", "8x10 Print: 2400 × 3000 px @ 300 DPI (4:5 Ratio)"),
])

edit("components/Header.astro", [
    ("1800 × 1200 px • 3:2 Ratio", "1200 × 1800 px • 2:3 Ratio"),
    ("2100 × 1500 px • 7:5 Ratio", "1500 × 2100 px • 5:7 Ratio"),
    ("3000 × 2400 px • 5:4 Ratio", "2400 × 3000 px • 4:5 Ratio"),
])

edit("pages/photo-sizes/index.astro", [
    ("ratio: '3:2 (1.50 : 1)',\n    pixels: '1800 × 1200 px @ 300 DPI'", "ratio: '2:3 (1 : 1.50)',\n    pixels: '1200 × 1800 px @ 300 DPI'"),
    ("ratio: '7:5 (1.40 : 1)',\n    pixels: '2100 × 1500 px @ 300 DPI'", "ratio: '5:7 (1 : 1.40)',\n    pixels: '1500 × 2100 px @ 300 DPI'"),
    ("ratio: '5:4 (1.25 : 1)',\n    pixels: '3000 × 2400 px @ 300 DPI'", "ratio: '4:5 (1 : 1.25)',\n    pixels: '2400 × 3000 px @ 300 DPI'"),
])

# ============================================================ 4x6 STUDIO
edit("components/PhotoStudio4x6.astro", [
    ("(1800 &times; 1200 px at 300 DPI)", "(1200 &times; 1800 px at 300 DPI)"),
    ("1800 &times; 1200 px &bull; Kiosks", "1200 &times; 1800 px &bull; Kiosks"),
    ("1875 &times; 1275 px &bull; Full-bleed", "1275 &times; 1875 px &bull; Full-bleed"),
    ("3600 &times; 2400 px &bull; Fine-art", "2400 &times; 3600 px &bull; Fine-art"),
    ("Guaranteed 1800x1200 resolution", "Guaranteed 1200x1800 resolution"),
    ("1800 &times; 1200 PX", "1200 &times; 1800 PX"),
    ("3:2 (1.5:1)", "2:3 (1:1.5)"),
    ('<span class="text-white">3:2</span>', '<span class="text-white">2:3</span>'),
    ("<strong>No Head Truncation:</strong> 3:2 frame", "<strong>No Head Truncation:</strong> 2:3 frame"),
    ('id="meta-print-size" class="text-white">6 &times; 4 IN', 'id="meta-print-size" class="text-white">4 &times; 6 IN'),
    ("let orientation = 'landscape'; // 'landscape' (6x4) or 'portrait' (4x6)",
     "let orientation = 'portrait'; // 'portrait' (4x6, default) or 'landscape' (6x4)"),
])
portrait_default("components/PhotoStudio4x6.astro")

# ============================================================ 5x7 STUDIO + PAGE
edit("components/PhotoStudio5x7.astro", [
    ("(2100 &times; 1500 px at 300 DPI)", "(1500 &times; 2100 px at 300 DPI)"),
    ("2100 &times; 1500 PX", "1500 &times; 2100 PX"),
    ("2100 &times; 1500 px &bull;", "1500 &times; 2100 px &bull;"),
    ("2175 &times; 1575 px", "1575 &times; 2175 px"),
    ("4200 &times; 3000 px", "3000 &times; 4200 px"),
    ("7:5 (1.4:1)", "5:7 (1:1.4)"),
    ('id="meta-print-size-5x7" class="text-white">7 &times; 5 IN', 'id="meta-print-size-5x7" class="text-white">5 &times; 7 IN'),
    ("let orientation = 'landscape'; // 'landscape' (7x5) or 'portrait' (5x7)",
     "let orientation = 'portrait'; // 'portrait' (5x7, default) or 'landscape' (7x5)"),
])
portrait_default("components/PhotoStudio5x7.astro", "-5x7")

edit("pages/photo-sizes/5x7/index.astro", [
    ("px: '2100 × 1500 px', quality: 'Standard high quality", "px: '1500 × 2100 px', quality: 'Standard high quality"),
    ("px: '2175 × 1575 px'", "px: '1575 × 2175 px'"),
    ("px: '4200 × 3000 px'", "px: '3000 × 4200 px'"),
    ("px: '1400 × 1000 px'", "px: '1000 × 1400 px'"),
    ("px: '1050 × 750 px'", "px: '750 × 1050 px'"),
    ("px: '1800 × 1200 px', ratio: '3:2 (1.50)'", "px: '1200 × 1800 px', ratio: '2:3 (0.67)'"),
    ("px: '2100 × 1500 px', ratio: '7:5 (1.40)'", "px: '1500 × 2100 px', ratio: '5:7 (0.71)'"),
    ("px: '3000 × 2400 px', ratio: '5:4 (1.25)'", "px: '2400 × 3000 px', ratio: '4:5 (0.80)'"),
    (">7:5 (1.40 : 1)</span>", ">5:7 (1 : 1.40)</span>"),
    ("(2100x1500 px @ 300 DPI)", "(1500x2100 px @ 300 DPI)"),
    ("(2100x1500 px at 300 DPI)", "(1500x2100 px at 300 DPI)"),
    ("match the <strong>7:5 (1.40:1)</strong> aspect ratio of 5x7 prints",
     "match the <strong>5:7 (1:1.40)</strong> aspect ratio of 5x7 prints (7:5 when rotated to landscape)"),
])

# ============================================================ 8x10 STUDIO + PAGE
edit("components/PhotoStudio8x10.astro", [
    ("(3000 &times; 2400 px at 300 DPI)", "(2400 &times; 3000 px at 300 DPI)"),
    ("3000 &times; 2400 PX", "2400 &times; 3000 PX"),
    ("3000 &times; 2400 px &bull;", "2400 &times; 3000 px &bull;"),
    ("3075 &times; 2475 px", "2475 &times; 3075 px"),
    ("6000 &times; 4800 px", "4800 &times; 6000 px"),
    ("5:4 (1.25:1)", "4:5 (1:1.25)"),
    ('id="meta-print-size-8x10" class="text-white">10 &times; 8 IN', 'id="meta-print-size-8x10" class="text-white">8 &times; 10 IN'),
    ("let orientation = 'landscape'; // 'landscape' (10x8) or 'portrait' (8x10)",
     "let orientation = 'portrait'; // 'portrait' (8x10, default) or 'landscape' (10x8)"),
])
portrait_default("components/PhotoStudio8x10.astro", "-8x10")

edit("pages/photo-sizes/8x10/index.astro", [
    ("px: '3000 × 2400 px', quality: 'Standard high-res", "px: '2400 × 3000 px', quality: 'Standard high-res"),
    ("px: '3075 × 2475 px'", "px: '2475 × 3075 px'"),
    ("px: '6000 × 4800 px'", "px: '4800 × 6000 px'"),
    ("px: '2000 × 1600 px'", "px: '1600 × 2000 px'"),
    ("px: '1500 × 1200 px'", "px: '1200 × 1500 px'"),
    ("px: '1800 × 1200 px', ratio: '3:2 (1.50)'", "px: '1200 × 1800 px', ratio: '2:3 (0.67)'"),
    ("px: '2100 × 1500 px', ratio: '7:5 (1.40)'", "px: '1500 × 2100 px', ratio: '5:7 (0.71)'"),
    ("px: '3000 × 2400 px', ratio: '5:4 (1.25)'", "px: '2400 × 3000 px', ratio: '4:5 (0.80)'"),
    (">5:4 (1.25 : 1)</span>", ">4:5 (1 : 1.25)</span>"),
    ("(3000x2400 px @ 300 DPI)", "(2400x3000 px @ 300 DPI)"),
    ("(3000x2400 px at 300 DPI)", "(2400x3000 px at 300 DPI)"),
    ("<strong>5:4 aspect ratio</strong> (1.25:1)", "<strong>4:5 aspect ratio</strong> (1:1.25; 5:4 when landscape)"),
])

# ============================================================ PASSPORT (sheet is a landscape 4x6 print)
edit("components/PhotoStudioPassport.astro", [
    ("1800 &times; 1200 PX (6 PHOTOS)", "1800 &times; 1200 PX (6 PHOTOS, LANDSCAPE 4x6 SHEET)"),
])
edit("pages/photo-sizes/2x2-passport/index.astro", [
    ("an exact 1800 &times; 1200 px image", "an exact 1800 &times; 1200 px (landscape 4x6) image"),
])

# ============================================================ TOOLS
edit("pages/tools/aspect-ratio-calculator/index.astro", [
    ("  { ratio: '3:2', decimal: '1.50', name: 'Standard 4x6 Photo Print, 35mm Film, DSLR Sensors' },",
     "  { ratio: '2:3', decimal: '0.67', name: 'Portrait 4x6 in Photo Print (1200 x 1800 px @ 300 DPI)' },\n"
     "  { ratio: '3:2', decimal: '1.50', name: 'Landscape 6x4 in Print, 35mm Film, DSLR Sensors' },"),
    ("  { ratio: '5:4', decimal: '1.25', name: '8x10 in Photo Prints, Large Format Photography' },",
     "  { ratio: '4:5', decimal: '0.80', name: '8x10 in Photo Prints (2400 x 3000 px @ 300 DPI)' },\n"
     "  { ratio: '5:4', decimal: '1.25', name: 'Landscape 10x8 in Prints, Large Format Photography' },"),
    ("  { ratio: '7:5', decimal: '1.40', name: '5x7 in Photo Prints, Greeting Cards' },",
     "  { ratio: '5:7', decimal: '0.71', name: '5x7 in Photo Prints (1500 x 2100 px @ 300 DPI)' },\n"
     "  { ratio: '7:5', decimal: '1.40', name: 'Landscape 7x5 in Prints, Greeting Cards' },"),
    ('data-w="1800" data-h="1200"', 'data-w="1200" data-h="1800"'),
    ("4x6 (1800x1200)", "4x6 (1200x1800)"),
    ('font-black">3:2</span>', 'font-black">2:3</span>'),
    ('font-black">1.50</span>', 'font-black">0.67</span>'),
    ("width: 240px; height: 160px;", "width: 160px; height: 240px;"),
    ("3:2 (4x6)", "2:3 (4x6)"),
])
edit("pages/tools/aspect-ratio-calculator/index.astro", [
    (r'(id="calc-w"\s+value=")1800(")', r'\g<1>1200\2', r'id="calc-w"\s+value="1200"'),
    (r'(id="calc-h"\s+value=")1200(")', r'\g<1>1800\2', r'id="calc-h"\s+value="1800"'),
], regex=True)

edit("pages/tools/print-bleed-calculator/index.astro", [
    ('id="trim-w" value="6.0"', 'id="trim-w" value="4.0"'),
    ('id="trim-h" value="4.0"', 'id="trim-h" value="6.0"'),
    ('data-w="6.0" data-h="4.0"', 'data-w="4.0" data-h="6.0"'),
    ('data-w="7.0" data-h="5.0"', 'data-w="5.0" data-h="7.0"'),
    ('data-w="10.0" data-h="8.0"', 'data-w="8.0" data-h="10.0"'),
    ("6.25 &times; 4.25 in", "4.25 &times; 6.25 in"),
    ('6.25" &times; 4.25"', '4.25" &times; 6.25"'),
    ('6.00" &times; 4.00"', '4.00" &times; 6.00"'),
    ("1875 &times; 1275 px", "1275 &times; 1875 px"),
])

edit("pages/tools/compare-sizes/index.astro", [
    ("1800 &times; 1200 px @ 300 DPI", "1200 &times; 1800 px @ 300 DPI"),
    ("2100 &times; 1500 px @ 300 DPI", "1500 &times; 2100 px @ 300 DPI"),
    ("width: 8.27, height: 11.69", "width: 8.2677, height: 11.6929"),   # A4 = 2480 x 3508 px
])

# ============================================================ REPORT
print(("DRY RUN - " if DRY else "") + f"{len(changed)} file(s) changed:")
for f in sorted(changed):
    print("  *", f)
if problems:
    print("\nWARNINGS (check manually):")
    for p in problems:
        print("  !", p)
else:
    print("\nAll patterns matched.")
