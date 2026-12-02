// Small first impressions travel with the HTML, including when scripts are off.
// Re-run after changing the home pose or the default engraving.
import { readFile, writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer';

const homepage = new URL('../../index.html', import.meta.url);
let html = await readFile(homepage, 'utf8');
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  for (const [study, file, width] of [
    ['transmission', 'transmission/study-small.webp', 208],
    ['lineage', 'lineage/study.svg', 184],
  ]) {
    const data = await readFile(new URL('../media/' + file, import.meta.url));
    const isVector = file.endsWith('.svg');
    const preview = await page.evaluate(async ({ source, isVector, width }) => {
      const image = new Image();
      if (isVector) {
        const drawing = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
        drawing.setAttribute('width', '280');
        drawing.setAttribute('height', '140');
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(drawing));
      } else {
        image.src = 'data:image/webp;base64,' + source;
      }
      await image.decode();
      const surface = document.createElement('canvas');
      surface.width = width;
      surface.height = width / 2;
      const pen = surface.getContext('2d');
      pen.imageSmoothingQuality = 'high';
      pen.drawImage(image, 0, 0, surface.width, surface.height);
      return surface.toDataURL('image/webp', 0.43);
    }, { source: isVector ? data.toString('utf8') : data.toString('base64'), isVector, width });
    const plate = new RegExp('(<figure class="chapter-figure" data-study="' + study + '">\\s*<div class="chapter-plate" aria-hidden="true")(?: style="[^"]*")?>');
    if (!plate.test(html)) throw new Error('Missing landing figure for ' + study);
    html = html.replace(plate, `$1 style="background-image:url('${preview}')">`);
  }
  await writeFile(homepage, html);
} finally {
  await browser.close();
}
