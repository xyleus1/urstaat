import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';

const { build } = createRequire(new URL('../../hero/package.json', import.meta.url))('esbuild');
const root = fileURLToPath(new URL('../../', import.meta.url));
const require = createRequire(new URL('../../site/package.json', import.meta.url));
const staging = path.join(root, '.qa/transmission');
await mkdir(staging, { recursive: true });
await build({
  absWorkingDir: root,
  entryPoints: ['tools/transmission/plate.js'],
  outfile: '.qa/transmission/plate-export.js',
  bundle: true,
  format: 'esm',
});
const stage = `<!doctype html><meta charset="utf-8"><title>Transmission print master</title>
<style>*{box-sizing:border-box}html,body{margin:0;background:#202321}
#plate{position:relative;width:100vw;aspect-ratio:2;overflow:hidden}
#sections{position:absolute;inset:0;width:100%;height:100%}</style>
<div id="plate"><canvas id="sections"></canvas></div>
<script type="module">
import { drawPlate, COMPACT_WIDTH } from './plate-export.js';
import { createStudio } from '../../hero/transmission-studio.js';
const stage=document.querySelector('#plate'),ctx=document.querySelector('#sections').getContext('2d');
const width=innerWidth,height=width/2,pixelRatio=devicePixelRatio;
ctx.canvas.width=width*pixelRatio;ctx.canvas.height=height*pixelRatio;
ctx.setTransform(ctx.canvas.width/1000,0,0,ctx.canvas.height/500,0,0);
drawPlate(ctx,0,width<COMPACT_WIDTH);
const canvas=document.createElement('canvas');
canvas.style.cssText='position:absolute;inset:0 auto 0 0;width:64%;height:100%';
const options={alpha:true,antialias:true,depth:true,stencil:false,preserveDrawingBuffer:false};
const gl=canvas.getContext('webgl2',options);
if(!gl)throw Error('A WebGL 2 implementation is required to bake the poster.');
const controller=new AbortController();
window.renderComplete=createStudio(stage,()=>{},controller.signal,{canvas,gl,options})
  .then(scene=>{scene.draw(0);gl.finish();});
</script>`;
await writeFile(path.join(staging, 'poster-proof.html'), stage);
const { server, origin } = await startPreviewServer();
let browser;
try {
  const args = process.argv.includes('--software')
    ? ['--enable-webgl', '--enable-unsafe-swiftshader', '--use-angle=swiftshader']
    : [];
  browser = await require('puppeteer').launch({ headless: true, args });
  const page = await browser.newPage();
  for (const [width, file] of [
    [600, 'study.webp'],
    [350, 'study-small.webp'],
  ]) {
    await page.setViewport({ width, height: width / 2, deviceScaleFactor: 2 });
    await page.goto(origin + '/.qa/transmission/poster-proof.html', { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => !!window.renderComplete);
    await page.evaluate(() => window.renderComplete);
    await page.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    );
    const target = path.join(root, 'site/media/transmission', file);
    await page.screenshot({ path: target, type: 'webp', quality: 93 });
    console.log(file, width * 2, '×', width);
  }
} finally {
  await browser?.close();
  server.close();
}
