"""Read the hero's OFL-licensed Plex outlines for standalone SVG posters."""
import json
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[2]
with TTFont(root / "hero/assets/IBMPlexMono-Regular.ttf") as font:
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    paths = {}
    for code in range(33, 127):
        glyph = glyphs[cmap[code]]
        pen = SVGPathPen(glyphs)
        glyph.draw(pen)
        paths[chr(code)] = pen.getCommands()
    print(json.dumps({
        "units": font["head"].unitsPerEm,
        "ascent": font["hhea"].ascent,
        "descent": abs(font["hhea"].descent),
        "paths": paths,
    }))
