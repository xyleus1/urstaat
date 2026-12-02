import { WebGLRenderer } from 'three';
import { reflectorEnvironment } from './light-probe.js';

export function bakeProbe() {
  const renderer = new WebGLRenderer({ antialias: false });
  const probe = reflectorEnvironment(renderer);
  const { width, height } = probe;
  const data = new Uint16Array(width * height * 4);
  renderer.readRenderTargetPixels(probe, 0, 0, width, height, data);
  const bytes = new Uint8Array(data.buffer);
  let b64 = '';
  for (let i = 0; i < bytes.length; i += 24576)
    b64 += btoa(String.fromCharCode(...bytes.subarray(i, i + 24576)));
  probe.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  return { width, height, rgba: b64 };
}
