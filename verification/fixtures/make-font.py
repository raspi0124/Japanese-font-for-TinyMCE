#!/usr/bin/env python3
"""Write the small test font that replaces fonts.raspi0124.dev in CI (needs fonttools and brotli).

Every glyph is the same box. It covers ASCII and the Japanese characters used by the test pages. ASCII is needed:
for a missing character the browser also loads the other @font-face rules of the same family.
"""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
here=Path(__file__).resolve().parent
sources=[p for p in here.parent.iterdir() if p.suffix in ('.mjs','.php','.html')]
chars=sorted({c for p in sources for c in p.read_text(encoding='utf-8') if 0x3000<=ord(c)<=0x9fff}|{chr(c) for c in range(0x20,0x7f)})
pen=TTGlyphPen(None)
for points in [((100,-50),(100,850),(900,850),(900,-50)),((200,50),(800,50),(800,750),(200,750))]:
 pen.moveTo(points[0]);[pen.lineTo(p) for p in points[1:]];pen.closePath()
box=pen.glyph();order=['.notdef','box']
font=FontBuilder(1000,isTTF=True)
font.setupGlyphOrder(order)
font.setupCharacterMap({ord(c):'box' for c in chars})
font.setupGlyf({name:box for name in order})
font.setupHorizontalMetrics({name:(1000,100) for name in order})
font.setupHorizontalHeader(ascent=880,descent=-120)
font.setupNameTable({'familyName':'JPFont CI Box','styleName':'Regular'},mac=False)
font.setupOS2(sTypoAscender=880,sTypoDescender=-120,usWinAscent=880,usWinDescent=120)
font.setupPost()
font.font.recalcTimestamp=False;font.font['head'].created=font.font['head'].modified=0
font.save(here/'box.ttf')
font.font.flavor='woff2';font.save(here/'box.woff2')
