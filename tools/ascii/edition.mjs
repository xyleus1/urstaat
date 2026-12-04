import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

// Keep nearby changes in the same string. Repeated characters compress better
// than thousands of short [offset, text] arrays, especially on rotating teeth.
export function diffRows(before, after) {
  const changes = [];
  const columns = after[0].length;
  for (let y = 0; y < after.length; y++) {
    if (before[y] === after[y]) continue;
    let start = -1, end = -1;
    for (let x = 0; x < columns; x++) {
      if (after[y][x] === before[y][x]) continue;
      if (start >= 0 && x - end > 24) {
        changes.push([y * columns + start, after[y].slice(start, end + 1)]);
        start = -1;
      }
      if (start < 0) start = x;
      end = x;
    }
    changes.push([y * columns + start, after[y].slice(start, end + 1)]);
  }
  return changes;
}

let plex;
export function posterSvg({ width, height, lines, strokeEm = 0 }, ink) {
  if (!plex) {
    const script = fileURLToPath(new URL('./plex-outlines.py', import.meta.url));
    plex = JSON.parse(execFileSync(process.env.PYTHON || 'python', [script], { encoding: 'utf8' }));
  }
  const columns = lines[0].length, rows = lines.length;
  const cw = width / columns, ch = height / rows;
  const fontSize = cw / 0.6;
  const baseline = (1 + (plex.ascent - plex.descent) * fontSize / (ch * plex.units)) / 2;
  const occupied = new Map();
  for (const [y, line] of lines.entries()) {
    if (line.length !== columns) throw new Error('ASCII poster rows must have equal width');
    for (let x = 0; x < columns;) {
      const mark = line[x], start = x++;
      while (x < columns && line[x] === mark) x++;
      if (mark === ' ') continue;
      if (!plex.paths[mark]) throw new Error('Unsupported poster glyph ' + mark);
      if (!occupied.has(mark)) occupied.set(mark, []);
      const run = x - start;
      occupied.get(mark).push(`M${start} ${y}h${run}v1h-${run}z`);
    }
  }
  // Tile a single true outline for each character, only in its occupied cells.
  // The image can render inside a no-script <picture> without a font request.
  const defs = [], marks = [];
  for (const [mark, cells] of occupied) {
    const id = 'g' + mark.charCodeAt(0);
    const sx = fontSize / (cw * plex.units), sy = -fontSize / (ch * plex.units);
    const stroke = strokeEm ? ` stroke="${ink}" stroke-width="${strokeEm * plex.units}" stroke-linejoin="round"` : '';
    defs.push(`<pattern id="${id}" width="1" height="1" patternUnits="userSpaceOnUse"><path fill="${ink}"${stroke} transform="translate(0 ${baseline}) scale(${sx} ${sy})" d="${plex.paths[mark]}"/></pattern>`);
    marks.push(`<path fill="url(#${id})" d="${cells.join('')}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><defs>${defs.join('')}</defs><g transform="scale(${cw} ${ch})">${marks.join('')}</g></svg>\n`;
}

export async function writeEdition(stem, edition, ink) {
  const path = stem instanceof URL ? fileURLToPath(stem) : stem;
  // Reuse the same Plex outlines and optical weight for live replacement cells.
  // Keeping the strip with the grid also makes the first frame independent of
  // browser font hinting, font loading and the availability of external fonts.
  const alphabet = ' _.,:;*!/<[j7Jy23A#0DRNB';
  const cw = edition.width / edition.lines[0].length, ch = edition.height / edition.lines.length;
  const atlas = posterSvg({ width: 24 * alphabet.length, height: 24 * ch / cw,
    lines: [alphabet], strokeEm: edition.strokeEm }, ink);
  await mkdir(dirname(path), { recursive: true });
  await Promise.all([
    writeFile(path + '.svg', posterSvg(edition, ink)),
    writeFile(path + '.json.gz', gzipSync(JSON.stringify({ ...edition, alphabet, atlas }), { level: 9 })),
  ]);
}
