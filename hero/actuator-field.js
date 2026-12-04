import { mountGlyphField, FIELD_PHOTO_CHARSET } from 'asciify-engine/field';

export function loadActuatorTypeface(url) {
  return document.fonts.load('400 12px "IBM Plex Mono"').then(async faces => {
    if (faces.length) return;
    const font = new FontFace('IBM Plex Mono', `url("${url}") format("woff2")`, { weight: '400', style: 'normal' });
    await font.load();
    document.fonts.add(font);
  });
}

export function sizeActuatorCanvas(canvas, dpr = Math.min(devicePixelRatio || 1, 2)) {
  // The stock field sizes from clientWidth/clientHeight. A CSS-only, inverse
  // scale gives it an honest 2x backing surface even on a 1x display: an 8px
  // device cell remains 4px on screen, with shape sampling enabled everywhere.
  // No engine internals, shader, or browser devicePixelRatio are modified.
  const supersample = 2 / dpr;
  canvas.style.width = `${supersample * 100}%`;
  canvas.style.height = `${supersample * 100}%`;
  canvas.style.transformOrigin = '0 0';
  canvas.style.transform = supersample === 1 ? 'none' : `scale(${1 / supersample})`;
  return 4 * supersample;
}

export function mountActuatorField(canvas, source, ink = '#C7CDD0') {
  return mountGlyphField(canvas, {
    source, live: true, worker: false, fit: 'contain',
    color: 'ink', ink, shade: 0, ramp: [], background: 'transparent', backdrop: 0,
    font: '"IBM Plex Mono", monospace', fontWeight: 400, glyphScale: 1,
    charset: FIELD_PHOTO_CHARSET, mark: 'glyph', glyphOrder: 'tone', sample: 'shape',
    cellSize: 8 / Math.min(devicePixelRatio || 1, 2), cellAspect: 0.6, cellFit: 'pixel', maxPixelRatio: 2,
    brightness: 0, contrast: 1, gamma: 1, invert: false, levels: 'none', blend: 'off',
    hover: 'none', tap: 'none', fluid: false, vignette: 0, drift: 0, accents: 0, shuffle: 0, sparkle: 0, effects: [],
    post: { bloom: 0, scanlines: 0, grain: 0, chroma: 0, curvature: 0 }, respectReducedMotion: true,
  });
}
