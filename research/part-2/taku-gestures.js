// Leave the first contact to the browser. Claim only a second contact that
// starts on this viewer before native scrolling has taken over. TouchEvent
// supplies both positions together, so a parallel drag doesn't pulse the zoom.
export function installTouchCamera(surface, transform, { signal, enabled = () => true } = {}) {
  let previous;
  function measure(touches) {
    const a = touches[0], b = touches[1];
    return {
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2,
      span: Math.max(8, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
    };
  }
  function clear() {
    previous = null;
  }
  surface.addEventListener('touchstart', (event) => {
    clear();
    const { touches } = event;
    if (touches.length !== 2 || !event.cancelable || !enabled()) return;
    if (!surface.contains(touches[0].target) || !surface.contains(touches[1].target)) return;
    event.preventDefault();
    previous = measure(touches);
  }, { passive: false, signal });
  surface.addEventListener('touchmove', (event) => {
    if (!previous || event.touches.length !== 2 || !enabled()) return clear();
    const next = measure(event.touches);
    transform(next.x - previous.x, next.y - previous.y, next.span / previous.span);
    previous = next;
  }, { passive: true, signal });
  for (const type of ['touchend', 'touchcancel']) {
    surface.addEventListener(type, clear, { passive: true, signal });
  }
}

// Safari also dispatches GestureEvents
// for trackpad pinches, occasionally alongside a Ctrl-wheel event for the same pinch.
export function installZoomGestures(canvas, { hasPointers, zoom, signal }) {
  let gestureScale = 0;
  const options = { capture: true, passive: false, signal };
  const focused = () => canvas.ownerDocument.activeElement === canvas;
  canvas.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' && event.button === 0 && !focused()) canvas.focus({ preventScroll: true });
  }, { capture: true, signal });
  canvas.addEventListener(
    'wheel',
    (event) => {
      // Bypass OrbitControls' native wheel listener so an unfocused canvas lets the page scroll.
      event.stopImmediatePropagation();
      if (!focused() || !event.deltaY) return;
      event.preventDefault();
      if (event.ctrlKey && (gestureScale || hasPointers())) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? canvas.clientHeight : 1;
      const pixels = Math.max(-300, Math.min(300, event.deltaY * unit));
      zoom(Math.exp(-pixels * (event.ctrlKey ? 0.008 : 0.002)));
    },
    options,
  );
  canvas.addEventListener(
    'gesturestart',
    (event) => {
      gestureScale = 0;
      if (!focused()) return;
      event.preventDefault();
      gestureScale = event.scale || 1;
    },
    options,
  );
  canvas.addEventListener(
    'gesturechange',
    (event) => {
      if (!focused() || !gestureScale || !(event.scale > 0)) return;
      event.preventDefault();
      if (!hasPointers()) zoom(event.scale / gestureScale);
      gestureScale = event.scale;
    },
    options,
  );
  canvas.addEventListener(
    'gestureend',
    (event) => {
      if (focused() && gestureScale) event.preventDefault();
      gestureScale = 0;
    },
    options,
  );
}
