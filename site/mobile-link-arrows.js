// Request Unicode text presentation for link arrows on mobile. Keep the original
// characters on desktop, including when the viewport changes after page load.
// U+FE0E works without relying on font-variant-emoji browser support.
const mobile = matchMedia('(max-width: 768px)');
const controls = 'a, button, [role="link"], [role="button"], wa-button';
const arrows = /([\u2194-\u2199\u21a9\u21aa\u27a1\u2934\u2935\u2b05-\u2b07])[\ufe0e\ufe0f]?/gu;
const changes = new Map();
const images = new Map();

function replaceArrowImage(image) {
  if (!image.isConnected || !image.closest(controls)) return;
  const source = image.getAttribute('src') || '';
  if (!/arrow-(?:up-right|left)\.svg(?:[?#]|$)/.test(source)) return;
  let path;
  try { path = new URL(source, document.baseURI).pathname; } catch { return; }
  const arrow = path.endsWith('/site/media/arrow-up-right.svg') ? '\u2197\ufe0e'
    : path.endsWith('/site/media/arrow-left.svg') ? '\u2190' : null;
  if (!arrow) return;
  const style = getComputedStyle(image);
  const width = parseFloat(style.width) || Number(image.getAttribute('width')) || 15;
  const height = parseFloat(style.height) || Number(image.getAttribute('height')) || width;
  const text = document.createElement('span');
  text.className = 'mobile-link-arrow';
  text.setAttribute('aria-hidden', 'true');
  text.style.cssText = `display:inline-block;width:${width}px;height:${height}px;line-height:${height}px;flex-shrink:0;text-align:center;font-family:inherit;color:inherit`;
  text.textContent = arrow;
  images.set(text, image);
  image.replaceWith(text);
}

function normalize(node) {
  if (!node.isConnected || !node.parentElement?.closest(controls)
    || node.parentElement.closest('script, style, textarea, [contenteditable="true"]')) return;
  const previous = changes.get(node);
  const original = previous && node.data === previous.rendered ? previous.original : node.data;
  const rendered = original.replace(arrows, '$1\ufe0e');
  if (rendered === original) { changes.delete(node); return; }
  changes.set(node, { original, rendered });
  if (node.data !== rendered) node.data = rendered;
}

function scan(root) {
  if (root.nodeType === Node.TEXT_NODE) { normalize(root); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (root.matches('img')) replaceArrowImage(root);
  else root.querySelectorAll('img').forEach(replaceArrowImage);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) normalize(node);
}

const observer = new MutationObserver(records => {
  if (!mobile.matches) return;
  for (const record of records) {
    if (record.type === 'characterData') normalize(record.target);
    else for (const node of record.addedNodes) scan(node);
  }
  // Expanded graph panels replace their contents; do not retain detached labels.
  if (records.some(record => record.removedNodes.length)) {
    for (const [node, { original, rendered }] of changes) {
      if (!node.isConnected) {
        if (node.data === rendered) node.data = original;
        changes.delete(node);
      }
    }
    for (const [text, image] of images) {
      if (!text.isConnected) { text.replaceWith(image); images.delete(text); }
    }
  }
});

function adapt() {
  observer.disconnect();
  if (mobile.matches) {
    scan(document.body);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  } else {
    for (const [text, image] of images) text.replaceWith(image);
    images.clear();
    for (const [node, { original, rendered }] of changes) {
      if (node.isConnected && node.data === rendered) node.data = original;
    }
    changes.clear();
  }
}

mobile.addEventListener('change', adapt);
adapt();
