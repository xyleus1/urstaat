import { select } from 'd3-selection';
import { zoom, ZoomTransform } from 'd3-zoom';

// One world unit at zoom 1 is one CSS pixel, at every depth. Keep the small
// tilt of the specimen planes so their connecting paths remain visible.
const tilt = Math.asin(.17);
const cos = Math.cos(tilt), sin = Math.sin(tilt);
export const projectedY = point => point.y * cos + point.z * sin;
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const ease = t => 1 - (1 - t) ** 3;

export function createAtlasCamera(container, camera, { invalidate, onNavigate, reducedMotion, bounds }) {
  let width, height, minZoom;
  let fixed = false;
  let current = new ZoomTransform(1, 0, 0), target = current, transition = null;
  const root = select(container);
  const maxZoom = 5;
  const center = transform => ({
    x: transform.invertX(width / 2), y: -transform.invertY(height / 2), zoom: transform.k,
  });
  function transformFor({ x, y, zoom }) {
    const k = clamp(zoom, minZoom, maxZoom);
    return new ZoomTransform(k, width / 2 - x * k, height / 2 + y * k);
  }
  // Constrain the center, rather than the edges. The outermost nodes can
  // always be brought clear of the toolbar, even on a phone.
  function constrain(transform) {
    const { x, y, zoom } = center(transform);
    return transformFor({
      x: clamp(x, bounds.minX, bounds.maxX), y: clamp(y, bounds.minY, bounds.maxY), zoom,
    });
  }

  // Keep D3's click suppression on drags even while the diagram is fixed.
  const gesture = zoom().clickDistance(5).constrain(transform => fixed ? current : constrain(transform))
    .on('zoom', ({ sourceEvent, transform }) => {
      if (fixed || !sourceEvent) return;
      onNavigate();
      transition = null;
      current = target = transform;
      invalidate();
    });
  // Use the same surface for photos, markers and HTML labels. D3 handles
  // native drag, two-finger pan/pinch, and click suppression after a drag.
  root.call(gesture).on('dblclick.zoom wheel.zoom', null);

  function moveTo(view, duration = 0) {
    target = constrain(transformFor(view));
    root.call(gesture.transform, target);
    transition = duration && !reducedMotion ? { from: current, first: true, duration } : null;
    if (!transition) current = target;
    invalidate();
  }
  function stop() {
    if (transition) moveTo(center(current));
  }
  function scaleAt(factor, x = width / 2, y = height / 2, duration = 180) {
    const k = clamp(target.k * factor, minZoom, maxZoom);
    if (k === target.k) return;
    // Interpolate the whole screen transform, so the point under the
    // pointer stays still throughout the motion, including on reversal.
    const next = new ZoomTransform(k, x - target.invertX(x) * k, y - target.invertY(y) * k);
    moveTo(center(next), duration);
  }
  function pan(dx, dy) {
    moveTo(center(new ZoomTransform(target.k, target.x - dx, target.y - dy)));
  }
  let lastWheel = -Infinity, wheelPan = false;
  root.on('pointerdown.camera', stop, { capture: true })
    .on('wheel.camera', event => {
      if (event.defaultPrevented || (!event.deltaX && !event.deltaY)) return;
      event.preventDefault();
      if (fixed) return;
      onNavigate();
      const now = performance.now();
      // Keep a diagonal trackpad gesture on the same axis through inertia.
      if (now - lastWheel > 150) {
        stop();
        wheelPan = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      }
      lastWheel = now;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
      const dx = event.deltaX * unit, dy = event.deltaY * unit;
      if (!event.ctrlKey && (event.shiftKey || wheelPan)) {
        pan(event.shiftKey ? dx || dy : dx, event.shiftKey ? 0 : dy);
        return;
      }
      const rect = container.getBoundingClientRect();
      const step = clamp(-dy * (event.ctrlKey ? .009 : .0014), -.24, .24);
      scaleAt(Math.exp(step), event.clientX - rect.left, event.clientY - rect.top, event.ctrlKey ? 0 : 115);
    }, { passive: false });

  function resize(w, h) {
    const view = width ? center(target) : null;
    width = w; height = h;
    minZoom = Math.min(width / (bounds.maxX - bounds.minX), height / (bounds.maxY - bounds.minY)) * .78;
    gesture.scaleExtent([minZoom, maxZoom]);
    camera.left = -w / 2; camera.right = w / 2;
    camera.top = h / 2; camera.bottom = -h / 2;
    if (view) moveTo(view);
  }
  function update(now) {
    if (transition) {
      const { duration, from } = transition;
      // The animation clock can precede the input or a slow first draw.
      // Always present the first increment, even during a stream of events.
      if (transition.first) {
        transition.start = now - 1000 / 60;
        transition.first = false;
      }
      const t = ease(clamp((now - transition.start) / duration, 0, 1));
      current = new ZoomTransform(from.k + (target.k - from.k) * t,
        from.x + (target.x - from.x) * t, from.y + (target.y - from.y) * t);
      if (t === 1) { current = target; transition = null; }
    }
    // A fixed diagram is laid out in CSS pixels. Preserve the original
    // transform separately so returning to the joined view restores it.
    camera.rotation.x = fixed ? 0 : tilt;
    if (fixed) {
      camera.position.set(0, 0, 3000);
      camera.zoom = 1;
    } else {
      const { x, y, zoom } = center(current);
      camera.position.set(x, y * cos - 3000 * sin, y * sin + 3000 * cos);
      camera.zoom = zoom;
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    return Boolean(transition);
  }
  resize(container.clientWidth, container.clientHeight);
  return {
    setFixed(value) {
      stop();
      lastWheel = -Infinity;
      fixed = value;
      invalidate();
    },
    get visibleView() { return fixed ? { x: 0, y: 0, zoom: 1 } : center(current); },
    get moving() { return !!transition; },
    moveTo, resize, update,
    zoomBy(factor) { if (fixed) return; onNavigate(); scaleAt(factor); },
    panBy(dx, dy) { if (fixed) return; onNavigate(); pan(dx, dy); },
    destroy() { root.on('.zoom', null).on('.camera', null); },
  };
}
