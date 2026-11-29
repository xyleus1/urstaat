const root = document.querySelector('#supply-map');
const parts = root.querySelector('#atlas-parts');
const links = [...parts.querySelectorAll('[data-atlas-part]')];
const status = root.querySelector('#atlas-load');
const section = root.querySelector('.atlas-body');
let atlas,
  loading,
  applyingLocation = false,
  request = 0;

function writeLocation(part, node) {
  const url = new URL(location.href);
  url.searchParams.set('part', part);
  if (node) url.searchParams.set('node', node);
  else url.searchParams.delete('node');
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}

async function showLocation() {
  const current = ++request;
  const params = new URLSearchParams(location.search);
  const requestedPart = params.get('part');
  const active = links.find((link) => link.dataset.atlasPart === requestedPart) || links[0];
  const id = active.dataset.atlasPart;
  const node = id === requestedPart ? params.get('node') : null;
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (!atlas) {
    status.hidden = false;
    status.textContent = 'Loading the supply chain…';
  }
  try {
    loading ||= import('../part-2/supply-map.js?v=atlas-1')
      .then(({ createAtlas }) =>
        createAtlas(root, {
          onSelection(part, item) {
            if (!applyingLocation) writeLocation(part, item.kind === 'node' ? item.id : null);
          },
        }),
      )
      .catch((error) => {
        loading = undefined;
        throw error;
      });
    atlas = await loading;
    if (current !== request) return;
    applyingLocation = true;
    section.hidden = false;
    status.hidden = true;
    const selected = atlas.setPart(id, node);
    atlas.resize();
    const validNode = node && selected.id === node;
    if ((requestedPart && id !== requestedPart) || (params.has('node') && !validNode))
      writeLocation(id, null);
    if (validNode) {
      const title = root.querySelector('#step-detail h3');
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  } catch {
    status.hidden = false;
    status.textContent = 'The supply chain could not load. ';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'text-control';
    retry.textContent = 'Try again';
    retry.addEventListener('click', showLocation, { once: true });
    status.append(retry);
  } finally {
    applyingLocation = false;
  }
}

parts.addEventListener('click', (event) => {
  const link = event.target.closest('[data-atlas-part]');
  if (
    !atlas ||
    !link ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.metaKey
  )
    return;
  event.preventDefault();
  writeLocation(link.dataset.atlasPart, null);
  showLocation();
});
window.addEventListener('popstate', showLocation);
window.addEventListener('pagehide', (event) => {
  if (!event.persisted) atlas?.destroy();
});
showLocation();
