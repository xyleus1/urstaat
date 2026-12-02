import { loadFactoryMesh, paintFactory } from './factory-field.js?v=engraved-1';

const surface = new OffscreenCanvas(1, 1);
let render, compact;
self.onmessage = async ({ data }) => {
  try {
    if (!render || surface.width !== data.width || compact !== data.compact) {
      compact = data.compact;
      render = paintFactory(await loadFactoryMesh(), surface, compact, data.width, data.seconds);
    } else {
      render(data.seconds);
    }
    const image = surface.transferToImageBitmap();
    self.postMessage({ image, compact }, [image]);
  } catch {
    self.postMessage({ error: true });
  }
};
