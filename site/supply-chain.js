import '@awesome.me/webawesome/dist/styles/themes/default.css';
import '@awesome.me/webawesome/dist/components/popup/popup.js';
import '@awesome.me/webawesome/dist/components/drawer/drawer.js';
import '@awesome.me/webawesome/dist/components/select/select.js';
import '@awesome.me/webawesome/dist/components/option/option.js';
import { createElement, Plus, Minus, Scan, Search, X, Layers, Workflow } from 'lucide';
import { createMaterialWorld } from './supply-material-world.js';
import { escaped as e, countryName } from './supply-view-model.js';
import { cardMarkup } from './supply-preview.js';
import './supply-chain.css';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 768px)');
const version = typeof __ATLAS_DATA_VERSION__ === 'undefined' ? 'dev' : __ATLAS_DATA_VERSION__;
const cache = new Map();
const state = { network:null, atlas:null, assets:null, view:null, sankey:false, flowData:null, includeCandidates:false, layerSeparation:0, selected:null, hover:null, family:null, year:null, material:null, restore:null, trigger:null };
let hoverTimer, flowPromise, flowView, sankeyToken=0;
const popup = $('#entity-popup'), panel = $('#entity-panel'), drawer = $('#entity-drawer');
const icons = {plus:Plus,minus:Minus,scan:Scan,search:Search,x:X,layers:Layers,flow:Workflow};
function paintIcons(root=document) {
  root.querySelectorAll('[data-icon]').forEach(el=>{ if(icons[el.dataset.icon]) el.replaceChildren(createElement(icons[el.dataset.icon],{width:18,height:18,'stroke-width':1.5,'aria-hidden':'true'})); });
}
async function json(path) {
  if(!cache.has(path)) cache.set(path,fetch(new URL(`${path}?v=${version}`,document.baseURI)).then(r=>{if(!r.ok)throw new Error(`Could not load ${path}`);return r.json();}).catch(error=>{cache.delete(path);throw error;}));
  return cache.get(path);
}
const nodeById = id => state.nodes?.get(state.network?.aliases[id] || id) || state.flowNodes?.get(id);
const flowNode = id => state.flowData?.nodes.find(n=>n.id===id||n.entityId===id);
const announce = text => {$('#network-status').textContent=text;};
const activeSurface=()=>state.sankey?$('#supply-sankey'):$('#network-canvas');
function entityPoint(id){
  if(!state.sankey)return state.view?.getNodePoint(id);
  const node=nodeById(id);if(node?.type!=='sankey-link')return flowView?.getNodePoint(id===state.selected&&state.selectedFlowId?state.selectedFlowId:id);
  const a=flowView?.getNodePoint(node.record.source),b=flowView?.getNodePoint(node.record.target);return a&&b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a||b;
}
// A pinned record stays in one place while the reader scrolls or pans.
const recordAnchor = { getBoundingClientRect() {
  const { right, top } = $('#record-boundary').getBoundingClientRect();
  return new DOMRect(right, top + (state.sankey ? 66 : 20), 0, 0);
} };
function virtualAnchor(id){return{getBoundingClientRect(){
  const bounds=activeSurface().getBoundingClientRect(), p=entityPoint(id)||{x:bounds.width*.6,y:bounds.height*.35};
  return new DOMRect(bounds.x+Math.max(16,Math.min(bounds.width-16,p.x))-5,bounds.y+Math.max(48,Math.min(bounds.height-16,p.y))-5,10,10);
}};}
function reposition() {
  if (popup.active && !state.selected) popup.reposition();
}
function showPreview(id, anchor) {
  if (state.selected || narrow.matches) return;
  const node = state.sankey ? flowNode(id) : nodeById(id);
  if (!node || !['material','company','location'].includes(node.type)) return;
  state.hover = id;
  panel.classList.remove('is-pinned');
  panel.setAttribute('role','tooltip');
  panel.innerHTML = cardMarkup(node, state);
  popup.placement = anchor ? 'top' : 'right';
  popup.anchor = anchor || virtualAnchor(id);
  popup.active = true;
}
function hidePreview() {
  clearTimeout(hoverTimer);
  if (state.selected) return;
  state.hover = null;
  popup.active = false;
  if (!state.sankey) state.view?.setHover(null);
}
function onHover(event) {
  clearTimeout(hoverTimer);
  if (state.selected || narrow.matches) return;
  if (!event?.id) return hidePreview();
  if (state.hover !== event.id) { state.hover = null; popup.active = false; }
  hoverTimer = setTimeout(() => showPreview(event.id, event.anchor), 100);
}
// The chapter's asset base points at /supply-chain/. Keep the keyboard skip
// link on the current document, including the selected record and filters.
function syncSkipLink(){
  const target=new URL(location.href);
  target.hash='atlas';
  $('.atlas-skip').href=target.href;
}
function writeURL(node){
  const url=new URL(location.href);for(const key of ['company','material','location','family','node','link'])url.searchParams.delete(key);
  if(state.sankey)url.searchParams.set('view','sankey');else url.searchParams.delete('view');
  if(state.sankey&&state.includeCandidates)url.searchParams.set('examples','1');else url.searchParams.delete('examples');
  if(node){
    if(state.sankey&&node.type!=='sankey-link'&&flowNode(state.selectedFlowId||node.id))url.searchParams.set('node',state.selectedFlowId||flowNode(node.id).id);
    else url.searchParams.set(node.type==='sankey-node'?'node':node.type==='sankey-link'?'link':node.type==='family'?'family':node.type,node.id);
    if(node.type==='company'&&state.material&&node.materialIds?.includes(state.material))url.searchParams.set('material',state.material);
  }
  else if(state.family)url.searchParams.set('family',state.family);
  if(state.family)url.searchParams.set('family',state.family);
  if(!state.year)url.searchParams.delete('year');if(url.href!==location.href)history.pushState(null,'',url);
  syncSkipLink();
}
function showCard(node) {
  const mobile = narrow.matches;
  const host = mobile ? $('#drawer-content') : panel;
  const inactive = mobile ? panel : $('#drawer-content');
  inactive.replaceChildren();
  host.innerHTML = cardMarkup(node, state, true);
  paintIcons(host);
  if (mobile) {
    popup.active = false;
    drawer.label = node.label;
    drawer.open = true;
  } else {
    drawer.open = false;
    panel.classList.add('is-pinned');
    panel.setAttribute('role', 'dialog');
    popup.placement = 'left-start';
    popup.anchor = recordAnchor;
    popup.active = true;
  }
}

function selectEntity(id, { animate = true, updateURL = true, reveal = true } = {}) {
  const graphNode = state.sankey && flowNode(id);
  const node = nodeById(graphNode?.entityId) || nodeById(id);
  if (!node) return;
  if (node.type === 'family') return selectFamily(node.id);
  clearTimeout(hoverTimer);
  if (!state.selected) {
    state.trigger = document.activeElement;
    state.restore = null;
  }
  // Searching and following links can frame an off-screen result. A direct
  // click already has a visible target and should leave the reader in place.
  if (reveal && !state.sankey && !state.layerSeparation) state.restore ??= state.view?.getCameraState();
  state.hover = null;
  state.selected = node.id;
  state.selectedFlowId = graphNode?.id || null;
  if (node.type === 'material') state.material = node.id;
  state.view?.setHover(null);
  if (!state.sankey) {
    state.view?.setFocus(node.id, { animate: animate && !reduced.matches, reveal });
  } else if (node.type === 'sankey-link') {
    flowView?.setLinkSelection(node.id);
    if (reveal) flowView?.revealNode(node.record.source);
  } else {
    flowView?.setSelection(state.selectedFlowId || node.id, { reveal });
  }
  showCard(graphNode || node);
  if (updateURL) writeURL(node);
  announce(node.label);
}
async function setSankey(enabled,{updateURL=true}={}){
  const token=++sankeyToken;closeEntity({restore:true,updateURL:false});state.sankey=!!enabled;
  $('#world-sankey').setAttribute('aria-pressed',String(state.sankey));
  $('#supply-sankey').hidden=!state.sankey;$('#sankey-options').hidden=!state.sankey;
  $('#atlas').classList.toggle('is-sankey',state.sankey);
  updateZoomControls();
  $('#world-layers').disabled=state.sankey;$('#page-title').textContent=state.sankey?'The machinery behind the machine':'Material supply';
  state.view?.setGeography?.(state.sankey);
  updateSearchHint();
  if(updateURL)writeURL(null);
  if(!enabled){fillSuggestions($('#network-search').value);return;}
  try{
    $('#supply-sankey').setAttribute('aria-busy','true');
    flowPromise||=Promise.all([import('./supply-sankey.js'),json('./data/sankey.json')]).catch(error=>{flowPromise=null;throw error;});
    const [{createSupplySankey},data]=await flowPromise;
    if(token!==sankeyToken||!state.sankey)return;
    state.flowData=data;state.flowNodes=new Map(data.nodes.filter(n=>!state.nodes.has(n.entityId)).map(n=>[n.id,{...n,type:'sankey-node',record:n}]));
    for(const link of data.links){const a=data.nodes.find(n=>n.id===link.source),b=data.nodes.find(n=>n.id===link.target);state.flowNodes.set(link.id,{id:link.id,type:'sankey-link',label:`${a?.label||link.source} → ${b?.label||link.target}`,familyIds:link.familyIds,description:link.description,record:link});}
    flowView||=createSupplySankey($('#supply-sankey'),data,{onHover,onSelect:selectVisible,onLinkSelect:selectVisible,onReset:()=>closeEntity(),onCamera:reposition,reducedMotion:reduced.matches});
    flowView.setFamily(state.family);flowView.setSearch($('#network-search').value);flowView.resize();
    $('#supply-sankey').setAttribute('aria-busy','false');fillSuggestions($('#network-search').value);announce('Production supply chain');
  }catch(error){console.error(error);announce('The Sankey could not load. Material records remain available.');await setSankey(false,{updateURL});}
}
function selectSankeyLink(id){return selectEntity(id);}
function selectVisible(id) { selectEntity(id, { reveal: false }); }
function updateZoomControls() {
  const fixed = !state.sankey && state.layerSeparation === 1;
  $('#zoom-in').disabled = $('#zoom-out').disabled = fixed;
  $('#atlas').classList.toggle('is-fixed', fixed);
}
function setLayers(value) {
  const split = Number(value) > 0;
  const button = $('#world-layers');
  hidePreview();
  state.layerSeparation = split ? 1 : 0;
  button.setAttribute('aria-pressed', String(split));
  button.querySelector('.layer-action').textContent = split ? 'Join layers' : 'Split layers';
  updateZoomControls();
  state.view?.setLayerSeparation(state.layerSeparation);
  announce(split ? 'Materials, producers and sites in fixed rows' : 'Materials, producers and sites grouped together');
}
function closeEntity({ restore = true, updateURL = true } = {}) {
  const hadSelection = !!state.selected;
  clearTimeout(hoverTimer);
  state.selected = state.selectedFlowId = state.hover = null;
  popup.active = drawer.open = false;
  panel.replaceChildren();
  state.view?.setFocus(null, { animate: false });
  state.view?.setHover(null);
  if (restore && state.restore) state.view?.restoreCamera(state.restore);
  state.restore = null;
  flowView?.setSelection(null);
  if (updateURL) writeURL(null);
  if (hadSelection && state.trigger?.isConnected) state.trigger.focus({ preventScroll: true });
}
function selectFamily(id,{animate=true,updateURL=true}={}){
  closeEntity({restore:false,updateURL:false});state.family=id||null;state.material=null;state.year=null;
  document.querySelectorAll('[data-family]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.family===(id||''))));$('#family-select').value=id||'';
  state.view?.setFamily(state.family,{animate:animate&&!reduced.matches});if(updateURL)writeURL(null);
  if(state.sankey)flowView?.setFamily(state.family);
}
function reset(){if(state.sankey){state.includeCandidates=false;selectFamily(null);$('#network-search').value='';fillSuggestions('');flowView?.reset();flowView?.setSearch('');flowView?.setCandidates(false);announce('Production supply chain overview');return;}selectFamily(null);$('#network-search').value='';fillSuggestions('');state.view?.reset({animate:!reduced.matches});announce('Supply chain overview');}
function searchNodes(query){
  const q=query.trim().toLocaleLowerCase();
  const visible=state.sankey&&state.flowData?state.flowData.nodes.filter(n=>(!n.candidate||state.includeCandidates)&&(!state.family||n.familyIds.includes(state.family))).map(n=>({...nodeById(n.entityId)||nodeById(n.id),searchId:n.id,searchText:n.searchText,aliases:n.aliases})).filter(n=>n.id):[...state.nodes.values()];
  return visible.filter(n=>n.type!=='family').filter(n=>!q||[n.label,...(n.aliasNames||n.aliases||[]),n.searchText||'',n.country?countryName(n.country):'',...(n.materialIds||[]).map(id=>state.nodes.get(id)?.label||'')].join(' ').toLocaleLowerCase().includes(q));
}
function fillSuggestions(query){
  const matches=searchNodes(query);$('#network-suggestions').innerHTML=matches.slice(0,50).map(n=>`<option value="${e(n.label)}">${e(n.type==='location'?'Location':n.type)}</option>`).join('');
  $('#network-fallback').innerHTML=`<ul>${matches.map(n=>`<li><button type="button" data-entity="${e(n.id)}">${e(n.label)}</button></li>`).join('')}</ul>`;return matches;
}
function updateSearchHint(){
  const input=$('#network-search');
  input.labels[0].textContent=state.sankey?'Find a company, material, or process':'Find a material, company, or location';
  const compact=input.clientWidth<242;
  input.placeholder=state.sankey
    ? (compact?'Search flows':'Find a company or process')
    : (compact?'Search records':'Find a material or company');
}
function searchSelected(){
  const value=$('#network-search').value.trim(),matches=searchNodes(value),exact=matches.find(n=>n.label.toLocaleLowerCase()===value.toLocaleLowerCase()||n.aliasNames?.some(a=>a.toLocaleLowerCase()===value.toLocaleLowerCase()));
  if(exact||matches.length===1){
    const match=exact||matches[0],id=match.searchId||match.id;
    // A single Enter can fire both change and submit. Open the record only once.
    if(id!==(state.selectedFlowId||state.selected))selectEntity(id);
  }else announce(matches.length?`${matches.length} matching records. Choose a suggestion.`:'No matching records.');
}
function bindSearch(){
  const input=$('#network-search');
  new ResizeObserver(updateSearchHint).observe(input);
  input.addEventListener('input',()=>{
    fillSuggestions(input.value);
    if(state.sankey)flowView?.setSearch(input.value);
  });
  let pending;
  const commit=()=>{clearTimeout(pending);searchSelected();};
  input.form.addEventListener('submit',event=>{event.preventDefault();commit();});
  input.addEventListener('change',commit);
  input.addEventListener('keydown',event=>{
    // Allow the native suggestion list to finish first. WebKit can consume
    // Enter without sending either a change or a form submission.
    if(event.key!=='Enter'||event.isComposing||event.repeat)return;
    clearTimeout(pending);
    pending=setTimeout(commit,0);
  });
}
async function prepareWorld() {
  const [network, atlas, assets] = await Promise.all([
    json('./data/network.json'), json('./data/atlas.json'), json('./assets/materials/manifest.json'),
  ]);
  Object.assign(state, { network, atlas, assets });
  state.nodes = new Map(network.nodes.map(node => [node.id, node]));
  fillSuggestions('');
  await document.fonts.load('16px "General Sans"');
  try {
    return await createMaterialWorld($('#network-canvas'), network, {
      onHover: event => { if (state.view) onHover(event); },
      onSelect: id => { if (state.view) selectVisible(id); },
      onBlank: () => { if (state.selected) closeEntity(); },
      onCamera: reposition, reducedMotion: reduced.matches, materials: assets, atlas,
    });
  } catch (error) {
    console.warn('Network renderer unavailable; using records.', error);
    $('#network-fallback').hidden = false;
    document.documentElement.dataset.networkFallback = 'true';
    return null;
  }
}
async function boot(){
  syncSkipLink();
  popup.flipBoundary=$('#record-boundary')||$('#atlas');popup.shiftBoundary=$('#record-boundary')||$('#atlas');popup.autoSizeBoundary=$('#record-boundary')||$('#atlas');
  popup.flipPadding=20;popup.shiftPadding=20;popup.autoSizePadding=20;popup.autoSize='vertical';
  paintIcons();
  state.view = await prepareWorld();
  const network = state.network;
  if (state.view) {
    $('#atlas').dataset.worldReady = 'true';
    $('#world-poster').hidden = true;
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-entity],[data-close-entity],[data-family]');
    if (!target) return;
    if (target.hasAttribute('data-close-entity')) return closeEntity();
    if (target.hasAttribute('data-family')) return selectFamily(target.dataset.family);
    selectEntity(target.dataset.entity);
  });
  bindSearch();
  $('#family-select').addEventListener('change',event=>selectFamily(event.target.value));$('#zoom-in').addEventListener('click',()=>state.sankey?flowView?.zoomIn():state.view?.zoomIn());$('#zoom-out').addEventListener('click',()=>state.sankey?flowView?.zoomOut():state.view?.zoomOut());$('#network-reset').addEventListener('click',reset);
  $('#world-layers').addEventListener('click',()=>setLayers(state.layerSeparation?0:1));
  $('#world-sankey').addEventListener('click',()=>setSankey(!state.sankey));
  drawer.addEventListener('wa-after-hide', () => {
    if (!drawer.open && narrow.matches && state.selected) closeEntity();
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();state.selected?closeEntity():hidePreview();}});
  narrow.addEventListener('change', () => {
    if (state.selected) showCard((state.selectedFlowId && flowNode(state.selectedFlowId)) || nodeById(state.selected));
    else hidePreview();
  });
  window.addEventListener('resize', reposition);
  window.addEventListener('pagehide', () => { state.view?.destroy(); flowView?.destroy(); }, { once: true });
  async function readURL(){
    syncSkipLink();
    const params=new URL(location.href).searchParams,wantsSankey=params.get('view')==='sankey';
    if(wantsSankey!==state.sankey)await setSankey(wantsSankey,{updateURL:false});
    if(wantsSankey){state.includeCandidates=params.get('examples')==='1';flowView?.setCandidates(state.includeCandidates);}
    const family=params.get('family')||null;if(family!==state.family)selectFamily(family,{animate:false,updateURL:false});
    state.material=params.get('material');state.year=params.get('year');
    const id=params.get('node')||params.get('link')||params.get('company')||params.get('location')||params.get('material');
    if(id)selectEntity(id,{animate:false,updateURL:false});else closeEntity({updateURL:false});
  }
  window.addEventListener('popstate',readURL);await readURL();
  document.documentElement.dataset.atlasReady='true';
  window.__supplyAtlas={selectEntity,selectFamily,reset,setLayers,setSankey,selectSankeyLink,get state(){return{selected:state.selected,family:state.family,hover:state.hover,sankey:state.sankey,sankeyLink:nodeById(state.selected)?.type==='sankey-link'?state.selected:null,flow:flowView?.getState(),layerSeparation:state.layerSeparation,view:state.view?.getState(),nodeCount:network.nodes.length,edgeCount:network.edges.length};},point:entityPoint,network,get flowData(){return state.flowData;}};
}
boot().catch(error=>{console.error(error);$('#network-fallback').hidden=false;announce('The interactive atlas could not load. The research records remain available below.');});
