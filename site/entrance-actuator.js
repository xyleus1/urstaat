import { loadActuatorRenderer } from '../hero/load-renderer.js';

// The poster, live animation and design exports all go through this controller.
export function mountAsciiScene(stage, { allowSoftware = false } = {}) {
  const factory = stage.dataset.field === 'lineage';
  const surface = document.createElement('div');
  surface.className = 'actuator-surface';
  let canvas = document.createElement('canvas');
  surface.append(canvas);
  stage.append(surface);

  const abort = new AbortController();
  let engine, source, field, stem, width, height, density;
  let playing = false, disposed = false, pending, dirty = false, raf = 0;
  let time = 0, previousTick = 0, lastDraw = 0;
  const fontURL = new URL('../hero/assets/IBMPlexMono-Regular.woff2', import.meta.url).href;

  function selectedDrawing() {
    const picture = stage.querySelector('picture');
    const match = [...picture.querySelectorAll('source')].find(item => matchMedia(item.media).matches);
    return new URL(match?.srcset || picture.querySelector('img').src, document.baseURI).pathname.split('/').pop().split('.')[0];
  }

  function removeField() {
    delete stage.dataset.asciiLive;
    if (field) {
      field.destroy();
      field = undefined;
      if (!disposed) {
        // A destroyed Asciify field can release its own WebGL context.
        const replacement = document.createElement('canvas');
        canvas.replaceWith(replacement);
        canvas = replacement;
      }
    }
    source?.dispose();
    source = undefined;
    width = height = density = undefined;
  }

  function pauseFrames() {
    cancelAnimationFrame(raf);
    raf = previousTick = lastDraw = 0;
    source?.setPlaying?.(false);
  }

  function failed(error) {
    pauseFrames();
    removeField();
    if (!disposed) console.warn('Landing illustration:', error);
  }

  function tick(now) {
    if (!playing || disposed || pending || !field) return;
    if (previousTick) time += Math.min((now - previousTick) / 1000, .1);
    previousTick = now;
    if (!lastDraw || now - lastDraw >= 1000 / 30 - .5) {
      try {
        if (factory) source.draw();
        else source.draw(time);
        field.redraw();
        stage.dataset.asciiLive = '';
        lastDraw = now;
      } catch (error) { failed(error); return; }
    }
    raf = requestAnimationFrame(tick);
  }

  function startFrames() {
    if (!playing || disposed || pending || !field || raf) return;
    source.setPlaying?.(true);
    raf = requestAnimationFrame(tick);
  }

  async function configure() {
    const renderer = engine || await loadActuatorRenderer();
    if (!engine && !renderer.isGlyphFieldSupported({ allowSoftware })) throw new Error('WebGL2 unavailable');
    await renderer.loadActuatorTypeface(fontURL);
    engine = renderer;
    if (disposed) return;
    const next = factory ? selectedDrawing() : 'drive';
    if (!source || stem !== next) {
      delete stage.dataset.asciiLive;
      source?.dispose();
      source = undefined;
      width = height = density = undefined;
      const options = { signal: abort.signal };
      const nextSource = factory
        ? await (await import('./factory-glyph-source.js?v=machinery-contours-1')).createFactoryGlyphSource(next, options)
        : await (await import('./drive-glyph-source.js?v=machinery-contours-1')).createDriveGlyphSource(stage, options);
      if (disposed) { nextSource.dispose(); return; }
      source = nextSource;
      stem = next;
    }

    let w = stage.clientWidth, h = stage.clientHeight;
    if (factory) {
      const fit = Math.min(w / source.width, h / source.height);
      w = Math.round(source.width * fit);
      h = Math.round(source.height * fit);
    }
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (w === width && h === height && density === dpr && field) return;
    width = w; height = h; density = dpr;
    surface.style.width = w + 'px';
    surface.style.height = h + 'px';
    const cellSize = engine.sizeActuatorCanvas(canvas, dpr);
    source.resize?.(w, h);
    if (factory) source.draw();
    else source.draw(time);
    if (field) {
      field.update({ cellSize });
      field.resize();
      await field.setSource(source.canvas);
    } else {
      field = engine.mountActuatorField(canvas, source.canvas, factory ? '#34382f' : undefined);
      await field.ready;
      if (!disposed) field.pause();
    }
    if (disposed) return;
    if (!factory) source.draw(time);
    field.redraw();
  }

  function prepare() {
    dirty = true;
    if (!pending) {
      pauseFrames();
      pending = (async () => {
        while (dirty && !disposed) {
          dirty = false;
          await configure();
        }
      })().finally(() => { pending = undefined; startFrames(); });
    }
    return pending;
  }

  function resize() {
    if (playing && !disposed) prepare().catch(failed);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  window.addEventListener('resize', resize);

  async function renderAt(seconds, decodedFrame) {
    playing = false;
    pauseFrames();
    await prepare();
    if (!field || disposed) throw new Error('Illustration unavailable');
    time = seconds;
    await source.draw(seconds, decodedFrame);
    // A WebGL source must be sampled in the same frame that drew it.
    field.redraw();
    stage.dataset.asciiLive = '';
  }

  return {
    setPlaying(value) {
      if (value === playing || disposed) return;
      playing = value;
      if (playing) prepare().catch(failed);
      else { pauseFrames(); delete stage.dataset.asciiLive; }
    },
    renderAt,
    async snapshot(seconds = time) {
      await renderAt(seconds);
      return canvas.toDataURL('image/png');
    },
    dispose() {
      disposed = true;
      abort.abort();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      pauseFrames();
      removeField();
      surface.remove();
    },
  };
}
