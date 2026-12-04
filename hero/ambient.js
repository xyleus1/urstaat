export function mountAmbient(field, region) {
  let playing = false, wake, surface, frame = 0, clientX, clientY;

  function clearPointer() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (wake) wake.style.opacity = '0';
  }
  function updatePointer() {
    frame = 0;
    const bounds = field.getBoundingClientRect();
    const x = clientX - bounds.left, y = clientY - bounds.top;
    if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) { clearPointer(); return; }
    // A translated window and counter-translated copy of the field refract
    // only the characters near the cursor. Neither texture changes per frame.
    const left = Math.round(x) - 80, top = Math.round(y) - 80;
    wake.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    surface.style.transform = `translate3d(${2 - left}px, ${1 - top}px, 0)`;
    wake.style.opacity = '1';
  }
  function onPointer(event) {
    if (!playing || event.pointerType === 'touch') return;
    clientX = event.clientX;
    clientY = event.clientY;
    if (!frame) frame = requestAnimationFrame(updatePointer);
  }
  function add(name, parent = field) {
    const node = document.createElement('span');
    node.className = name;
    parent.append(node);
    return node;
  }
  return {
    setPlaying(next) {
      if (!field || playing === next) return;
      playing = next;
      if (!wake) {
        add('swell-phase');
        add('swell-phase swell-next');
        wake = add('swell-wake');
        surface = add('swell-refraction', wake);
      }
      field.dataset.swell = playing ? 'playing' : 'paused';
      if (playing) {
        region?.addEventListener('pointermove', onPointer, { passive: true });
        region?.addEventListener('pointerleave', clearPointer);
      } else {
        region?.removeEventListener('pointermove', onPointer);
        region?.removeEventListener('pointerleave', clearPointer);
        clearPointer();
      }
    },
    dispose() {
      this.setPlaying(false);
      if (wake) { field.replaceChildren(); delete field.dataset.swell; wake = surface = null; }
    },
  };
}
