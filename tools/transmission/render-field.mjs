// Run from the checkout with FFmpeg on PATH (or specify FFMPEG_PATH).
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { join } from 'node:path';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';

const requireHero = createRequire(new URL('../../hero/package.json', import.meta.url));
const requireSite = createRequire(new URL('../../site/package.json', import.meta.url));
const root = fileURLToPath(new URL('../../', import.meta.url));
const work = join(root, '.qa', 'transmission-field');
const target = join(root, 'site', 'media', 'transmission');
await mkdir(work, {recursive:true});
await requireHero('esbuild').build({
  absWorkingDir:root, nodePaths:[join(root,'hero/node_modules')],
  entryPoints:['tools/transmission/field-studio.js'], outfile:join(work,'studio.js'), bundle:true,format:'esm',
});
await writeFile(join(work,'studio.html'),`<!doctype html><html><body style="margin:0;background:#15181a"><canvas></canvas>
<script type="module">
import {createFieldStudio} from './studio.js';
const canvas = document.querySelector('canvas');
window.ready = createFieldStudio(canvas).then(draw => {
  draw(0);
  const film = document.createElement('canvas');
  // Store the soft silhouette in luma below the four camera views. This gives
  // browsers that cannot decode a native alpha-video track the exact same edges.
  film.width = canvas.width; film.height = canvas.height*2;
  const context = film.getContext('2d',{alpha:false});
  const matte = document.createElement('canvas');
  matte.width=canvas.width;matte.height=canvas.height;
  const mask=matte.getContext('2d');
  window.frames = (offset,count,length) => Array.from({length:count},(_,i) => {
    draw((offset+i)/length);
    context.fillStyle = '#000'; context.fillRect(0,0,film.width,film.height);
    context.drawImage(canvas,0,0);
    mask.globalCompositeOperation='copy'; mask.drawImage(canvas,0,0);
    mask.globalCompositeOperation='source-in';mask.fillStyle='#fff';mask.fillRect(0,0,matte.width,matte.height);
    context.drawImage(matte,0,canvas.height);
    return film.toDataURL('image/png').split(',')[1];
  });
  window.posters = () => [[0,0,384],[384,0,128],[384,128,128],[384,256,128]].map(([x,y,width]) => {
    const out = document.createElement('canvas');
    out.width=out.height=width;
    out.getContext('2d').drawImage(canvas,x,y,width,width,0,0,width,width);
    return out.toDataURL('image/webp',.92).split(',')[1];
  });
});
</script></body></html>`);
const {server,origin}=await startPreviewServer();
const browser=await requireSite('puppeteer').launch({headless:'shell',protocolTimeout:120000,
  args:['--enable-webgl','--enable-unsafe-swiftshader','--renderer-process-limit=1','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
let encoder;
try {
  const page=await browser.newPage();
  page.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,1800));});
  await page.goto(origin+'/.qa/transmission-field/studio.html');
  await page.waitForFunction(()=>Boolean(window.ready),{timeout:90000});
  await page.evaluate(()=>window.ready);
  const stills=await page.evaluate(()=>window.posters());
  for(const [i,name] of ['body','sun','planet','carrier'].entries()) {
    await writeFile(join(target,'field-'+name+'.webp'),Buffer.from(stills[i],'base64'));
  }
  if(!process.argv.includes('--poster-only')) {
    const frames=32*24;
    encoder=spawn(process.env.FFMPEG_PATH||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe',
      '-framerate','24','-vcodec','png','-i','pipe:0','-an','-c:v','libx264','-preset','slow','-crf','26',
      '-threads','2','-pix_fmt','yuv420p','-movflags','+faststart',join(target,'field-turn.mp4')],{stdio:['pipe','ignore','inherit']});
    const closed=once(encoder,'close');
    for(let offset=0;offset<frames;offset+=8) {
      const batch=await page.evaluate((offset,frames)=>window.frames(offset,Math.min(8,frames-offset),frames),offset,frames);
      for(const data of batch) if(!encoder.stdin.write(Buffer.from(data,'base64'))) await once(encoder.stdin,'drain');
      if(offset%192===0) console.log('Frame',offset,'of',frames);
    }
    encoder.stdin.end();
    const [code]=await closed;
    if(code!==0) throw new Error('FFmpeg exited with '+code);
  }
} finally {
  if(encoder && encoder.exitCode===null)encoder.kill();
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
if(!process.argv.includes('--poster-only')) {
  // Give engines without usable video readback a single image clock shared by all four views.
  const matteFilter = '[0:v]fps=8,split[c][a];[c]crop=512:384:0:0,format=rgba[rgb];' +
    '[a]crop=512:384:0:384,format=gray[mask];[rgb][mask]alphamerge,scale=320:240:flags=area,' +
    'format=rgba,lut=a=32*floor((val+16)/32)[out]';
  const alternate=spawn(process.env.FFMPEG_PATH||'ffmpeg',[
    '-hide_banner','-loglevel','error','-y','-threads','2','-i',join(target,'field-turn.mp4'),
    '-filter_complex_threads','2','-filter_complex',matteFilter,'-map','[out]','-an',
    '-c:v','libwebp_anim','-quality','24','-compression_level','4','-loop','0',
    '-threads','2',join(target,'field-motion.webp'),
  ],{stdio:['ignore','ignore','inherit']});
  const [code]=await once(alternate,'close');
  if(code!==0)throw new Error('Animated WebP encoder exited with '+code);
}
