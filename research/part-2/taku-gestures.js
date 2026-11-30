// Pointer events already drive physical touch. Safari also dispatches GestureEvents
// for trackpad pinches, occasionally alongside a Ctrl-wheel event for the same pinch.
export function installZoomGestures(canvas, { hasPointers, zoom, signal }) {
  let gestureScale = 0;
  const options = { capture: true, passive: false, signal };
  const focused = () => canvas.ownerDocument.activeElement === canvas;
  canvas.addEventListener('pointerdown', event => {
    if (event.button === 0 && !focused()) canvas.focus({ preventScroll: true });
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
