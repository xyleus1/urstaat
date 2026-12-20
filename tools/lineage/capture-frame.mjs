import { prepareFactoryFlow } from './continuous-flow.mjs';

// Rasterize a fresh copy of the SVG for each pose. Use the same drawing
// surface for the export and loop tests, independent of page compositing.
export function createFactoryCapture(svg, native) {
  const flow = prepareFactoryFlow(svg);
  const style = document.createElementNS(svg.namespaceURI, 'style');
  style.textContent = '.ll-plate *{transition:none!important;animation:none!important}';
  svg.append(style);
  const serializer = new XMLSerializer();
  const surface = document.createElement('canvas');
  surface.width = 2 * native.width;
  surface.height = 2 * native.height;
  svg.setAttribute('width', surface.width);
  svg.setAttribute('height', surface.height);
  const ctx = surface.getContext('2d', { alpha: false });
  async function readFrame(seconds) {
    flow.draw(seconds);
    const source = URL.createObjectURL(new Blob([serializer.serializeToString(svg)], { type: 'image/svg+xml' }));
    try {
      const frame = new Image();
      frame.src = source;
      await frame.decode();
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, surface.width, surface.height);
      ctx.drawImage(frame, 0, 0);
      return surface.toDataURL('image/png').split(',')[1];
    } finally { URL.revokeObjectURL(source); }
  }
  return { draw: flow.draw, readFrame };
}
