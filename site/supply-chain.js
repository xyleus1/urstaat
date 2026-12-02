import { computePosition, offset, flip, shift, autoUpdate } from '@floating-ui/dom';
import { animate } from 'motion/mini';
import { createSupplyMap, shareRadius } from './supply-map.js';
import { countryName, hasNumber, percentage, quantity, activeCohort, buildMapSites, coverageFor, safeURL, escaped as e } from './supply-view-model.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 900px)');
const narrow = matchMedia('(max-width: 600px)');
const hoverEnabled = matchMedia('(hover: hover)');
const dataVersion = typeof __ATLAS_DATA_VERSION__ === 'string' ? __ATLAS_DATA_VERSION__ : 'development';
const dataURL = path => { const url = new URL(path,document.baseURI); if(url.pathname.endsWith('.json'))url.searchParams.set('v',dataVersion); return url.href; };
const preview = $('#company-preview');
const leader = $('#preview-leader');
const sheet = $('#company-sheet');
const detailsCache = new Map();
const remembered = new Map();
const state = { atlas: null, material: null, cohort: null, selected: null, map: null, camera: 'world', preview: null, detailToken: 0, lastTrigger: null };
let showTimer, closeTimer, stopPositioning, previewToken = 0, pinnedMenu = false, previewCorridor = null, previousCohortId = null;

const labelForMeasure = measure => ({ actual: 'Reported output', estimate: 'Source estimate', capacity: 'Operating capacity', floor: 'Reported lower bound', sales: 'Sales', inventory: 'Inventory' }[measure] || 'Reported measure');
const readableBasis = basis => String(basis || '').replace(/ /g, ' ');
function placesFor(company) {
  return (company.facilityIds || []).map(id => state.atlas.facilities.find(facility => facility.id === id)).filter(Boolean);
}
function locationLabel(company) {
  const facilities = placesFor(company);
  const countries = [...new Set(facilities.map(facility => countryName(facility.country)))];
  if (facilities.length === 1) return [facilities[0].region, countries[0]].filter(Boolean).join(', ');
  if (countries.length) return countries.length <= 2 ? countries.join(' / ') : `${countries.length} countries`;
  return 'Production locations under review';
}
function sourceLink(sourceId, title) {
  const source = state.atlas.sources[sourceId];
  const url = safeURL(source?.url);
  return url ? `<a href="${e(url)}" target="_blank" rel="noopener">${e(title || source.title)}</a>` : '';
}
function sourcesMarkup(sourceIds, extraSources = {}) {
  const sources = { ...state.atlas.sources, ...extraSources };
  return `<ul class="source-list">${[...new Set(sourceIds)].map(id => {
    const source = sources[id], url = safeURL(source?.url);
    if (!source || !url) return '';
    return `<li><a href="${e(url)}" target="_blank" rel="noopener">${e(source.title)}</a>${source.locator ? `<small>${e(source.locator)}</small>` : ''}</li>`;
  }).join('')}</ul>`;
}
function companyById(id) { return state.cohort.companies.find(company => company.id === id); }
function setText(selector, value) { $(selector).textContent = value ?? ''; }
function announce(message = '') { setText('#atlas-status', message); }

function renderSelectors() {
  const { atlas, material, cohort } = state;
  $('#material-groups').innerHTML = atlas.groups.map(group => `<button data-group="${e(group.id)}" aria-pressed="${group.id === material.groupId}">${e(group.label)}</button>`).join('');
  $('#material-select').innerHTML = atlas.groups.map(group => `<optgroup label="${e(group.label)}">${atlas.materials.filter(item => item.groupId === group.id).map(item => `<option value="${e(item.id)}"${item.id === material.id ? ' selected' : ''}>${e(item.name)}</option>`).join('')}</optgroup>`).join('');
  setText('#element-symbol', material.symbol || material.name.slice(0, 2));
  const years = [...new Set((material.cohorts || [cohort]).map(item => item.year))];
  $('#year-select').innerHTML = years.map(year => `<option value="${e(year || '')}"${year === cohort.year ? ' selected' : ''}>${e(year || '—')}</option>`).join('');
  $('#year-select').disabled = years.length <= 1;
  setText('#cohort-basis', readableBasis(cohort.basis));
  setText('#cohort-measure', cohort.shareBasis === 'capacity' ? 'Share of operating capacity' : cohort.shareBasis === 'not-quantified' ? 'Reported producers' : 'Share of world production');
  const measured = cohort.companies.some(company => hasNumber(company.share));
  $('#bubble-key').hidden = !measured;
  $('#bubble-key .key-description').textContent = cohort.shareBasis === 'capacity' ? 'Area = world capacity share' : 'Area = world production share';
  // The key uses the exact radius scale of the current map, not decorative circles.
  $$('#bubble-key i').forEach((node, index) => node.style.setProperty('--key-size', `${2 * shareRadius([.01,.05,.1][index], narrow.matches ? 18 / Math.sqrt(.1) : 28 / Math.sqrt(.1))}px`));
}

function renderProducers() {
  const query = $('#producer-search').value.trim().toLowerCase();
  const companies = state.cohort.companies.filter(company => company.name.toLowerCase().includes(query));
  setText('#producer-count', state.cohort.companies.length);
  const refRadius = narrow.matches ? 18 / Math.sqrt(.1) : 28 / Math.sqrt(.1);
  const orbitColumn = Math.max(54, ...state.cohort.companies.map(company => hasNumber(company.share) ? 2 * shareRadius(company.share,refRadius) : 6));
  $('#producer-list').style.setProperty('--orbit-column',`${Math.ceil(orbitColumn)}px`);
  $('#producer-list').innerHTML = companies.map(company => {
    const scaled = hasNumber(company.share);
    const diameter = scaled ? 2 * shareRadius(company.share, refRadius) : 6;
    const value = scaled ? percentage(company.share) : hasNumber(company.amount) ? quantity(company.amount, company.unit) : '—';
    return `<button class="producer${state.selected === company.id ? ' active' : ''}" data-company="${e(company.id)}" aria-label="${e(company.name)}, ${e(value)}. Open company details."><span class="producer-orbit${scaled ? '' : ' unscaled'}"><i style="--diameter:${diameter}px"></i></span><span><span class="producer-name">${e(company.name)}</span><span class="producer-meta">${e(locationLabel(company))}</span></span><span class="producer-value">${e(value)}${scaled ? `<small>${state.cohort.shareBasis === 'capacity' ? 'world capacity' : 'world output'}</small>` : ''}</span></button>`;
  }).join('') || '<p class="empty-state">No producers match this search.</p>';
  setText('#rail-note', state.material.id === 'gallium' ? 'Three plant operators within one corporate group.' : state.cohort.shareBasis === 'capacity' ? 'Capacity is shown separately from actual output.' : state.cohort.shareBasis === 'not-quantified' ? 'Comparable world shares are not available for this material.' : 'Company totals appear once. Site markers show documented production locations.');
}

function renderMap() {
  const sites = buildMapSites(state.atlas, state.cohort, state.selected);
  state.map.setData({ sites, selectedCompanyId: state.selected });
  if(previousCohortId!==state.cohort.id&&!reduced.matches){
    const marks=$('#supply-map .atlas-marks');
    if(marks)animate(marks,{opacity:[0,1]},{duration:.4});
  }
  previousCohortId=state.cohort.id;
  const regional = sites.filter(site => /region|locality|city|town|province|approx|district|village/i.test(site.precision || '')).length;
  setText('#location-count', sites.length ? `${sites.length} mapped ${sites.length === 1 ? 'site' : 'sites'}` : 'Locations under review');
  setText('#location-note', regional ? `${regional} ${regional === 1 ? 'location is' : 'locations are'} approximate. Precision and sources appear in company details.` : 'Only documented production locations are mapped.');
  if (!sites.length) setText('#location-note', 'These producers remain available in the list while production locations are verified.');
}

function renderFindings() {
  const { material, cohort } = state;
  const context = material.context.find(item => String(item.year) === String(cohort.year)) || material.context[0];
  if (context) {
    $('#country-number').innerHTML = `${Math.round(context.share * 100)}<span>%</span>`;
    setText('#country-title', `${countryName(context.country)}’s share of production`);
    setText('#country-description', `${context.basis}, ${context.year}.`);
    $('#country-strip').style.width = `${context.share * 100}%`;
    $('.share-strip').hidden = false;
    const source = state.atlas.sources[context.sourceIds[0]];
    $('#country-source').hidden = !safeURL(source?.url);
    if (source) { $('#country-source').href = safeURL(source.url) || '#'; $('#country-source').textContent = source.title; }
  } else {
    $('#country-number').textContent = material.symbol || '—';
    setText('#country-title', state.atlas.groups.find(group => group.id === material.groupId)?.label);
    setText('#country-description', material.roboticsRole);
    $('.share-strip').hidden = true;
    $('#country-source').hidden = false;
    $('#country-source').href = state.atlas.sources.PAPER?.url || '#';
    $('#country-source').textContent = 'Material research';
  }
  const coverage = coverageFor(cohort), count = cohort.companies.length;
  const basis = cohort.shareBasis === 'capacity' ? 'operating capacity' : 'output';
  $('#coverage-summary').innerHTML = coverage !== null
    ? `<strong>${e(percentage(coverage, 0))}</strong> of world ${basis} is attributed to the ${count} ${material.id === 'gallium' ? 'plants' : 'producers'} shown.`
    : `<strong>${count} producers</strong> in the research. Comparable world shares are not available.`;
  setText('#coverage-detail', coverage !== null ? `The remaining ${basis} is not attributed to these producers.${material.id === 'gallium' ? ' National production and company coverage are separate measures.' : ''}` : material.note);
  const sourceIds = [...new Set([...(material.sourceIds || []), ...(cohort.sourceIds || []), ...(cohort.denominatorSourceIds || [])])];
  $('#atlas-sources').innerHTML = `<h3>Current comparison · ${e(material.name)}${cohort.year ? `, ${e(cohort.year)}` : ''}</h3>${sourcesMarkup(sourceIds)}`;
}

function renderDirectory() {
  const search = $('#directory-search').value.trim().toLowerCase();
  $('#material-directory').innerHTML = state.atlas.materials.map(material => {
    const allCompanies = [...new Map((material.cohorts || [{companies:material.companies}]).flatMap(cohort => cohort.companies || []).map(company => [company.id, company])).values()];
    const matches = allCompanies.filter(company => company.name.toLowerCase().includes(search));
    if (search && !material.name.toLowerCase().includes(search) && !matches.length) return '';
    const group = state.atlas.groups.find(group => group.id === material.groupId);
    return `<div class="directory-entry"><button data-material="${e(material.id)}"><span class="directory-symbol">${e(material.symbol)}</span><span><strong>${e(material.name)}</strong><small>${e(group.label)}</small></span><span class="directory-count">${allCompanies.length}</span></button>${search && matches.length ? `<div class="directory-matches">${matches.map(company => `<button data-material="${e(material.id)}" data-directory-company="${e(company.id)}">${e(company.name)}</button>`).join('')}</div>` : ''}</div>`;
  }).join('') || '<p class="empty-state">No materials or producers match this search.</p>';
}

function chooseMaterial(id, year, { scroll = false, companyId = null } = {}) {
  const material = state.atlas.materials.find(item => item.id === id);
  if (!material) return;
  closePreview(); closeInspector(false);
  state.material = material;
  const requestedCompanyCohort = companyId && !activeCohort(material,year).companies.some(company=>company.id===companyId)
    ? material.cohorts?.find(cohort=>cohort.companies.some(company=>company.id===companyId)) : null;
  state.cohort = activeCohort(material, requestedCompanyCohort?.year ?? year);
  remembered.set(material.groupId, id);
  $('#producer-search').value = '';
  renderSelectors(); renderProducers(); renderMap(); renderFindings();
  announce('');
  const url = new URL(location.href);
  url.searchParams.set('material', id);
  if (state.cohort.year) url.searchParams.set('year', state.cohort.year); else url.searchParams.delete('year');
  url.searchParams.delete('company');
  history.replaceState(null, '', url);
  if (scroll) $('#atlas').scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block:'start' });
  if (companyId) openInspector(companyId);
}

function previewAnchor(anchor) {
  if (anchor instanceof Element) return { contextElement: anchor, getBoundingClientRect: () => anchor.getBoundingClientRect() };
  return { contextElement: $('#supply-map'), getBoundingClientRect: () => ({ ...anchor, left: anchor.x, top: anchor.y, right: anchor.x + anchor.width, bottom: anchor.y + anchor.height, toJSON: () => ({}) }) };
}
function clearPreviewTimers() { clearTimeout(showTimer); clearTimeout(closeTimer); }
function closePreview() {
  clearPreviewTimers(); ++previewToken; stopPositioning?.(); stopPositioning = null;
  preview.hidden = true; leader.querySelector('path').setAttribute('d', '');
  state.preview = null; pinnedMenu = false; previewCorridor = null;
}
function scheduleClose() {
  clearTimeout(showTimer);
  if (!pinnedMenu) { clearTimeout(closeTimer); closeTimer = setTimeout(() => { if (!preview.matches(':hover') && !preview.contains(document.activeElement)) closePreview(); }, 180); }
}
function schedulePreview(company, anchor, eventType = 'hover') {
  if (!company || (!hoverEnabled.matches && eventType === 'hover')) return;
  clearPreviewTimers();
  showTimer = setTimeout(() => showPreview(company, anchor), eventType === 'focus' ? 0 : 180);
}
async function positionPreview(anchor) {
  stopPositioning?.();
  const reference = previewAnchor(anchor);
  const token = ++previewToken;
  const update = async () => {
    const { x, y } = await computePosition(reference, preview, { strategy:'fixed', placement: 'left-start', middleware: [offset(35), flip({fallbackPlacements:['right-start','bottom','top']}), shift({padding:16})] });
    if (token !== previewToken || preview.hidden) return;
    Object.assign(preview.style, { left:`${x}px`, top:`${y}px` });
    const a = reference.getBoundingClientRect(), p = preview.getBoundingClientRect();
    const from = {x: a.left + a.width / 2, y: a.top + a.height / 2};
    const to = {x: from.x > p.right ? p.right : from.x < p.left ? p.left : Math.max(p.left+10,Math.min(p.right-10,from.x)), y: Math.max(p.top+18,Math.min(p.bottom-18,from.y))};
    leader.querySelector('path').setAttribute('d', `M${from.x},${from.y} L${(from.x+to.x)/2},${from.y} L${to.x},${to.y}`);
    // A real pointer corridor, not just a timeout, lets readers reach a remote annotation.
    previewCorridor = {anchor:a,card:p,points:from.x<p.left?[from,{x:p.left+8,y:p.top-12},{x:p.left+8,y:p.bottom+12}]:from.x>p.right?[from,{x:p.right-8,y:p.top-12},{x:p.right-8,y:p.bottom+12}]:[from,{x:p.left-12,y:from.y<p.top?p.top+8:p.bottom-8},{x:p.right+12,y:from.y<p.top?p.top+8:p.bottom-8}]};
  };
  stopPositioning = autoUpdate(reference, preview, update);
  await update();
}
function showPreview(company, anchor) {
  if (sheet.open) return;
  clearPreviewTimers(); pinnedMenu = false;
  state.preview = { companyId: company.id };
  preview.innerHTML = `<button class="preview-close" data-preview-close aria-label="Close preview">×</button><h3>${e(company.name)}</h3><p class="preview-location">${e(locationLabel(company))}</p><p class="preview-basis">${e(state.material.name)} · ${e(state.cohort.basis)}${company.year ? `<br>${e(company.year)}` : ''}</p>${hasNumber(company.amount) ? `<div class="preview-measure"><span>${e(labelForMeasure(company.measure))}</span><strong>${e(quantity(company.amount, company.unit))}</strong></div>` : ''}${hasNumber(company.share) ? `<div class="preview-measure"><span>${state.cohort.shareBasis === 'capacity' ? 'World capacity' : 'World production'}</span><strong>${e(percentage(company.share))}</strong></div>` : '<p class="preview-basis">Comparable world share unavailable.</p>'}<div class="preview-actions"><button data-open-company="${e(company.id)}">Company details ↗</button>${sourceLink(company.sourceIds[0], 'Source')}</div>`;
  preview.hidden = false;
  positionPreview(anchor);
  const line=leader.querySelector('path');line.setAttribute('pathLength','1');line.setAttribute('stroke-dasharray','1');
  if(!reduced.matches)animate(line,{strokeDashoffset:[1,0]},{duration:.18});
  if (!reduced.matches) animate(preview, {opacity:[0,1],transform:['translateY(4px)','translateY(0)']}, {duration:.14});
}
function showCluster({sites, anchor, eventType='hover'}) {
  if (!hoverEnabled.matches && eventType === 'hover') return;
  const companyIds = [...new Set(sites.flatMap(site => site.companyIds || [site.companyId]))];
  const companies = companyIds.map(companyById).filter(Boolean);
  if (!companies.length) return;
  clearPreviewTimers();
  const show = () => {
    clearPreviewTimers(); pinnedMenu = eventType === 'select';
    state.preview = { cluster: true };
    preview.innerHTML = `<button class="preview-close" data-preview-close aria-label="Close producer menu">×</button><p class="cluster-title">${companies.length} producers at nearby sites</p>${companies.map(company => `<button class="cluster-choice" data-open-company="${e(company.id)}">${e(company.name)}${hasNumber(company.share) ? ` <span style="float:right">${e(percentage(company.share))}</span>` : ''}</button>`).join('')}`;
    preview.hidden = false; positionPreview(anchor);
    if (eventType === 'focus' || eventType === 'select') preview.querySelector('.cluster-choice')?.focus({preventScroll:true});
  };
  if (eventType === 'hover') showTimer = setTimeout(show, 180); else show();
}

function inspectorMarkup(company, detail, failed = false) {
  const facilities = (detail?.facilities || placesFor(company)).filter(facility=>(company.facilityIds || []).includes(facility.id));
  const parent = detail?.parentGroup || state.atlas.parentGroups?.find?.(group => group.id === company.parentGroupId) || state.atlas.parentGroups?.[company.parentGroupId];
  const allSources = [...new Set([...(company.sourceIds || []), ...(state.cohort.denominatorSourceIds || []), ...facilities.flatMap(facility => facility.sourceIds || [])])];
  const capacities = (detail?.observations || []).filter(observation => observation.measure === 'capacity' && observation.material === state.material.name);
  const sourceObservations = (detail?.observations || []).filter(observation => observation.material === state.material.name && String(observation.year) === String(company.year) && observation.measure === company.measure);
  const mapped = facilities.filter(facility => hasNumber(facility.latitude) && hasNumber(facility.longitude));
  return `<div class="inspector-nav"><button data-close-inspector>All producers</button><button class="inspector-close" data-close-inspector aria-label="Close company details">×</button></div><div class="inspector-scroll"><h2 class="inspector-title">${e(company.name)}</h2><p class="inspector-group">${parent ? `${e(parent.name)} · Operating subsidiary` : e(locationLabel(company))}</p><div class="inspector-measures"><div><strong>${e(hasNumber(company.share) ? percentage(company.share) : '—')}</strong><span>${state.cohort.shareBasis === 'capacity' ? 'World capacity share' : 'World production share'}${company.year ? ` · ${e(company.year)}` : ''}</span></div><div><strong>${e(hasNumber(company.amount) ? quantity(company.amount, company.unit) : '—')}</strong><span>${e(labelForMeasure(company.measure))}</span></div></div><section class="inspector-section"><h3>${e(state.material.name)}</h3><p>${e(state.material.roboticsRole)}</p></section><section class="inspector-section"><h3>Production locations${mapped.length > 1 ? ` · ${mapped.length} mapped` : ''}</h3>${facilities.length ? `<ul class="inspector-sites">${facilities.map(facility => `<li>${e(facility.name)}${facility.localName ? `<small lang="zh">${e(facility.localName)}</small>` : ''}<small>${e([facility.region, countryName(facility.country)].filter(Boolean).join(', '))}</small><small>${hasNumber(facility.latitude) ? `Location: ${e(facility.precision || 'verified facility')}` : 'Precise location under review'}</small>${facility.locationNote ? `<small>${e(facility.locationNote)}</small>` : ''}${hasNumber(facility.latitude) ? `<button data-focus-site="${e(facility.id)}">Show on map</button>` : ''}</li>`).join('')}</ul>` : '<p>Production sites have not yet been verified for this company. Its reported company-wide quantity remains in the comparison.</p>'}${mapped.length > 1 ? '<button class="text-button" data-focus-company>Show all sites</button>' : ''}</section>${capacities.length && company.measure !== 'capacity' ? `<section class="inspector-section"><h3>Capacity, separately reported</h3>${capacities.map(item => `<p>${e(quantity(item.amount,item.unit))} · ${e(item.year)}</p>`).join('')}</section>` : ''}<section class="inspector-section"><details class="inspector-evidence"><summary>Sources &amp; measurement</summary><p>${e(company.basis || state.cohort.basis)}</p>${hasNumber(company.amount) ? `<p>Original quantity: ${e(quantity(company.amount,company.unit,true))}.</p>` : ''}${hasNumber(state.cohort.denominator) ? `<p>World denominator: ${e(quantity(state.cohort.denominator,state.cohort.unit,true))}, ${e(state.cohort.year)}.</p>` : ''}${sourceObservations.map(observation => `<p>${e(observation.locator || '')}</p>`).join('')}${parent ? `<p>The parent group is not added again to the production total.</p>` : ''}${sourcesMarkup(allSources, detail?.sources)}${failed ? '<p>Additional company records could not load. The selected comparison and its sources remain available.</p><button class="text-button" data-retry-company>Retry company record</button>' : ''}</details></section></div>`;
}
async function openInspector(id, trigger = document.activeElement) {
  const company = companyById(id);
  if (!company) return;
  if ($('#map-frame').classList.contains('is-expanded')) toggleMapExpansion(false);
  closePreview(); state.selected = id; state.lastTrigger = trigger;
  const token = ++state.detailToken;
  renderProducers(); renderMap();
  const target = mobile.matches ? $('#sheet-content') : $('#company-inspector');
  target.innerHTML = inspectorMarkup(company, detailsCache.get(id));
  if (mobile.matches) { if (!sheet.open) sheet.showModal(); }
  else { $('#rail-list').hidden = true; target.hidden = false; target.querySelector('[data-close-inspector]')?.focus({preventScroll:true}); }
  const url = new URL(location.href); url.searchParams.set('company',id); history.replaceState(null,'',url);
  if (!detailsCache.has(id)) {
    try {
      const response = await fetch(dataURL(company.detailUrl || `data/companies/${encodeURIComponent(id)}.json`));
      if (!response.ok) throw new Error(`Company request: ${response.status}`);
      const detail = await response.json(); detailsCache.set(id, detail);
      if (token !== state.detailToken) return;
      // Preserve keyboard focus and the evidence disclosure while upgrading the record.
      const focused = target.contains(document.activeElement) ? document.activeElement?.getAttribute('data-close-inspector') : null;
      const evidenceOpen = !!target.querySelector('details[open]');
      target.innerHTML = inspectorMarkup(company,detail);
      if (evidenceOpen) target.querySelector('details').open = true;
      if (focused !== null || mobile.matches) target.querySelector('[data-close-inspector]')?.focus({preventScroll:true});
    } catch {
      if (token !== state.detailToken) return;
      target.innerHTML = inspectorMarkup(company,null,true);
    }
  }
}
function closeInspector(returnFocus = true) {
  ++state.detailToken;
  const oldId = state.selected;
  state.selected = null;
  if (sheet.open) sheet.close();
  $('#company-inspector').hidden = true; $('#rail-list').hidden = false;
  if (state.atlas && oldId) { renderProducers(); renderMap(); }
  if (returnFocus && oldId) {
    const trigger = state.lastTrigger?.isConnected ? state.lastTrigger : $(`#producer-list [data-company="${CSS.escape(oldId)}"]`);
    trigger?.focus?.({preventScroll:true});
  }
  if (oldId) { const url = new URL(location.href); url.searchParams.delete('company'); history.replaceState(null,'',url); }
}
function focusRegion(region) {
  closePreview(); state.camera = region;
  state.map.focus(region);
  $$('[data-camera]').forEach(button => button.setAttribute('aria-pressed',button.dataset.camera === region));
}

function bindEvents() {
  $('#material-groups').addEventListener('click',event => { const button = event.target.closest('[data-group]'); if (!button) return; const group = state.atlas.groups.find(item => item.id === button.dataset.group); chooseMaterial(remembered.get(group.id) || group.materialIds[0]); });
  $('#material-select').addEventListener('change',event => chooseMaterial(event.target.value));
  $('#year-select').addEventListener('change',event => chooseMaterial(state.material.id,event.target.value));
  $('#producer-search').addEventListener('input',renderProducers);
  $('#directory-search').addEventListener('input',renderDirectory);
  $('#producer-list').addEventListener('pointerover',event => {const row=event.target.closest('[data-company]');if(row&&!row.contains(event.relatedTarget))schedulePreview(companyById(row.dataset.company),row);});
  $('#producer-list').addEventListener('pointerout',event => { const row=event.target.closest('[data-company]');if(row&&!row.contains(event.relatedTarget))scheduleClose(); });
  $('#producer-list').addEventListener('focusin',event => {const row=event.target.closest('[data-company]');if(row&&row.matches(':focus-visible'))schedulePreview(companyById(row.dataset.company),row,'focus');});
  $('#producer-list').addEventListener('focusout',event => { if(!preview.contains(event.relatedTarget))scheduleClose(); });
  $('#producer-list').addEventListener('click',event => { const row=event.target.closest('[data-company]');if(row)openInspector(row.dataset.company,row); });
  preview.addEventListener('pointerenter',clearPreviewTimers);
  preview.addEventListener('pointerleave',scheduleClose);
  preview.addEventListener('focusout',event=>{if(!preview.contains(event.relatedTarget))scheduleClose();});
  document.addEventListener('pointermove',event=>{
    if(preview.hidden||!previewCorridor||pinnedMenu)return;
    const {anchor,card,points:[a,b,c]}=previewCorridor,p={x:event.clientX,y:event.clientY};
    const cross=(p1,p2,p3)=>(p1.x-p3.x)*(p2.y-p3.y)-(p2.x-p3.x)*(p1.y-p3.y);
    const signs=[cross(p,a,b),cross(p,b,c),cross(p,c,a)];
    const insideTriangle=!(signs.some(value=>value<0)&&signs.some(value=>value>0));
    const inRect=rect=>p.x>=rect.left-6&&p.x<=rect.right+6&&p.y>=rect.top-6&&p.y<=rect.bottom+6;
    if(insideTriangle||inRect(anchor)||inRect(card))clearTimeout(closeTimer);
    else if(!preview.contains(document.activeElement))scheduleClose();
  },{passive:true});
  preview.addEventListener('click',event => { const open=event.target.closest('[data-open-company]');if(open)openInspector(open.dataset.openCompany);if(event.target.closest('[data-preview-close]'))closePreview(); });
  document.addEventListener('click',event => {
    if(event.target.closest('[data-close-inspector]'))closeInspector();
    const focusSite=event.target.closest('[data-focus-site]');
    if(focusSite){const id=focusSite.dataset.focusSite;closePreview();if(sheet.open)sheet.close();state.map.focus([id]);$('#map-frame').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});}
    if(event.target.closest('[data-focus-company]')){const ids=placesFor(companyById(state.selected)).map(site=>site.id);if(sheet.open)sheet.close();state.map.focus(ids);}
    if(event.target.closest('[data-retry-company]'))openInspector(state.selected);
  });
  sheet.addEventListener('cancel',event=>{event.preventDefault();closeInspector();});
  sheet.addEventListener('click',event=>{if(event.target===sheet){const r=sheet.getBoundingClientRect();if(event.clientY<r.top||event.clientX<r.left||event.clientX>r.right)closeInspector();}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(!preview.hidden){closePreview();event.preventDefault();}else if($('#map-frame').classList.contains('is-expanded')){toggleMapExpansion(false);event.preventDefault();}else if(state.selected){closeInspector();event.preventDefault();}}});
  document.addEventListener('pointerdown',event=>{if(!preview.hidden&&!preview.contains(event.target)&&!event.target.closest('[data-company]')&&!event.target.closest('#supply-map'))closePreview();});
  $('#supply-map').addEventListener('pointerdown',()=>{if(!pinnedMenu)closePreview();});
  $$('[data-camera]').forEach(button=>button.addEventListener('click',()=>focusRegion(button.dataset.camera)));
  $('#zoom-in').addEventListener('click',()=>{closePreview();state.map.zoomBy(1.6);});
  $('#zoom-out').addEventListener('click',()=>{closePreview();state.map.zoomBy(1/1.6);});
  $('#map-expand').addEventListener('click',()=>toggleMapExpansion());
  $('#explore-copper').addEventListener('click',()=>chooseMaterial('copper',null,{scroll:true}));
  $('#explore-rare-earths').addEventListener('click',()=>chooseMaterial('neodymium-praseodymium',null,{scroll:true}));
  $('#material-directory').addEventListener('click',event=>{const button=event.target.closest('[data-material]');if(button)chooseMaterial(button.dataset.material,null,{scroll:true,companyId:button.dataset.directoryCompany});});
  const explanations=[
    'China accounted for 60% of mining for these four magnet rare earths. Production outside China is more substantial at this first stage than further downstream.',
    'China accounted for 91% of separation and refining. Mining a rare earth elsewhere does not, on its own, remove dependence on Chinese processing.',
    'China accounted for 94% of sintered permanent-magnet production. The geographic concentration is greatest close to the material that enters the motor.'
  ];
  $$('[data-stage]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.stage);$$('[data-stage]').forEach(other=>other.setAttribute('aria-pressed',other===button));setText('#stage-step',`0${i+1} / 03`);setText('#stage-explanation',explanations[i]);if(!reduced.matches)animate($('#stage-explanation'),{opacity:[0,1],transform:['translateY(5px)','translateY(0)']},{duration:.3});}));
  mobile.addEventListener('change',()=>{closePreview();if(state.selected){const id=state.selected;closeInspector(false);openInspector(id);}});
  narrow.addEventListener('change',()=>{renderSelectors();renderProducers();});
  addEventListener('scroll',()=>{if(!preview.hidden)closePreview();},{passive:true});
  addEventListener('resize',closePreview,{passive:true});
}
function toggleMapExpansion(force) {
  const frame=$('#map-frame'),expanded=force??!frame.classList.contains('is-expanded');
  frame.classList.toggle('is-expanded',expanded);
  $('#map-expand').setAttribute('aria-label',expanded?'Close expanded map':'Expand map');
  $('#map-expand').setAttribute('aria-expanded',String(expanded));
  document.body.style.overflow=expanded?'hidden':'';
  closePreview();
}

async function init() {
  try {
    const responses=await Promise.all(['data/atlas.json','data/world.json'].map(path=>fetch(dataURL(path))));
    if(responses.some(response=>!response.ok))throw new Error('Atlas data unavailable');
    const [atlas,world]=await Promise.all(responses.map(response=>response.json()));
    state.atlas=atlas;
    state.map=createSupplyMap({svg:$('#supply-map'),world,reducedMotion:()=>reduced.matches,
      onHover:({site,anchor,eventType})=>site.companyIds?.length>1?showCluster({sites:[site],anchor,eventType}):schedulePreview(companyById(site.companyId),anchor,eventType),
      onLeave:scheduleClose,
      onSelect:site=>site.companyIds?.length>1?showCluster({sites:[site],anchor:site.anchor||$('#supply-map').getBoundingClientRect(),eventType:'select'}):openInspector(site.companyId),
      onCluster:showCluster});
    bindEvents();renderDirectory();
    const params=new URLSearchParams(location.search);
    const id=atlas.materials.some(item=>item.id===params.get('material'))?params.get('material'):atlas.defaultMaterialId;
    chooseMaterial(id,params.get('year'),{companyId:params.get('company')});
    document.documentElement.dataset.atlasReady='true';
    window.__supplyAtlas={get state(){return {materialId:state.material.id,cohortId:state.cohort.id,selectedCompanyId:state.selected,sites:buildMapSites(state.atlas,state.cohort,state.selected),preview:state.preview};}};
    if(!reduced.matches)animate($('.atlas-intro'),{opacity:[.65,1],transform:['translateY(5px)','translateY(0)']},{duration:.4});
  } catch(error) {
    console.error('Supply atlas could not initialize:',error);
    announce('The interactive atlas could not load. The opening comparison is still available. Reload to try again.');
  }
}
init();
