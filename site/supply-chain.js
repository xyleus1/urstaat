import '@awesome.me/webawesome/dist/styles/themes/default.css';
import '@awesome.me/webawesome/dist/components/button/button.js';
import '@awesome.me/webawesome/dist/components/popup/popup.js';
import '@awesome.me/webawesome/dist/components/drawer/drawer.js';
import '@awesome.me/webawesome/dist/components/select/select.js';
import '@awesome.me/webawesome/dist/components/option/option.js';
import '@awesome.me/webawesome/dist/components/details/details.js';
import { createElement, Plus, Minus, Scan, Search, X } from 'lucide';
import { createSupplyNetwork } from './supply-network.js';
import { escaped as e, safeURL, countryName, quantity, percentage } from './supply-view-model.js';
import './supply-chain.css';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 700px)');
const version = typeof __ATLAS_DATA_VERSION__ === 'undefined' ? 'dev' : __ATLAS_DATA_VERSION__;
const cache = new Map();
const state = { network:null, atlas:null, view:null, selected:null, hover:null, family:null, token:0, year:null, material:null, restore:null, trigger:null };
let hoverTimer, leaveTimer, leader, leaderPromise, mapView, mapPromise, panelHasPointer = false;
const popup = $('#entity-popup'), panel = $('#entity-panel'), drawer = $('#entity-drawer');
const icons = {plus:Plus,minus:Minus,scan:Scan,search:Search,x:X};
function paintIcons(root=document) {
  root.querySelectorAll('[data-icon]').forEach(el=>{ if(icons[el.dataset.icon]) el.replaceChildren(createElement(icons[el.dataset.icon],{width:18,height:18,'stroke-width':1.5,'aria-hidden':'true'})); });
}
async function json(path) {
  if(!cache.has(path)) cache.set(path,fetch(new URL(`${path}?v=${version}`,document.baseURI)).then(r=>{if(!r.ok)throw new Error(`Could not load ${path}`);return r.json();}).catch(error=>{cache.delete(path);throw error;}));
  return cache.get(path);
}
const nodeById = id => state.nodes?.get(state.network.aliases[id] || id);
const related = id => state.network.edges.filter(edge=>edge.source===id||edge.target===id).map(edge=>nodeById(edge.source===id?edge.target:edge.source)).filter(Boolean);
const announce = text => {$('#network-status').textContent=text;};
const currentPanel = () => narrow.matches&&state.selected ? $('#drawer-content') : panel;
const colorFor = node => state.network.groups.find(g=>g.id===node.familyIds?.[0])?.color || '#C7CDD0';
function relationsMarkup(nodes) {
  return `<div class="entity-relations">${nodes.map(node=>`<button type="button" data-entity="${e(node.id)}">${e(node.label)}</button>`).join('')}</div>`;
}
function descriptionFor(node) {
  if(node.type==='company')return (node.materialIds||[]).map(id=>state.atlas.materials.find(m=>m.id===id)?.roboticsRole).filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).slice(0,2).join(' ');
  if(node.type==='location')return [node.region,countryName(node.country)].filter(Boolean).join(', ');
  return node.description||'';
}
function shellMarkup(node,pinned) {
  const peers=related(node.id).filter(n=>n.type!=='family');
  const visible=node.type==='company'?peers.filter(n=>n.type==='material'):peers;
  return `<div class="entity-heading"><h2 id="${pinned&&narrow.matches?'drawer-entity-title':'entity-title'}">${e(node.label)}</h2><wa-button class="entity-close" appearance="plain" data-close-entity aria-label="Close details"><span data-icon="x"></span></wa-button></div>${descriptionFor(node)?`<p class="entity-description">${e(descriptionFor(node))}</p>`:''}${relationsMarkup(pinned?visible:visible.slice(0,4))}${pinned?'<div class="entity-detail"></div>':`<button type="button" class="entity-open" data-entity="${e(node.id)}">Open record</button>`}`;
}
function removeLeader(){leader?.remove();leader=null;}
async function ensureLeader(){
  if(!leaderPromise)leaderPromise=new Promise((resolve,reject)=>{
    if(window.LeaderLine)return resolve(window.LeaderLine);
    const script=document.createElement('script');script.src=new URL('./assets/leader-line-1.0.8.min.js',document.baseURI);
    script.onload=()=>resolve(window.LeaderLine);script.onerror=()=>{leaderPromise=null;reject(new Error('Connector unavailable'));};document.head.append(script);
  });
  return leaderPromise;
}
function virtualAnchor(id){return{getBoundingClientRect(){
  const bounds=$('#network-canvas').getBoundingClientRect(), p=state.view?.getNodePoint(id)||{x:bounds.width/2,y:bounds.height/2};
  return new DOMRect(bounds.x+p.x-5,bounds.y+p.y-5,10,10);
}};}
async function updateLeader(id){
  if(narrow.matches||!popup.active||!state.view)return removeLeader();
  try{
    const Line=await ensureLeader();if(id!==(state.selected||state.hover)||!popup.active)return;
    const p=state.view.getNodePoint(id);if(!p)return;
    const anchor=Line.pointAnchor($('#network-canvas'),{x:p.x,y:p.y});
    if(!leader){leader=new Line(anchor,panel,{color:'#8D969C',size:1,path:'straight',startPlug:'behind',endPlug:'behind',hide:true});leader.show(reduced.matches?'none':'draw',{duration:180});}
    else leader.setOptions({start:anchor});
    leader.position();
  }catch{/* The record remains usable without its optional tether. */}
}
function reposition(){if(popup.active){popup.reposition();updateLeader(state.selected||state.hover);}}
function showPreview(id){
  if(state.selected||narrow.matches)return;const node=nodeById(id);if(!node)return;
  state.hover=node.id;panel.classList.remove('is-pinned');panel.innerHTML=shellMarkup(node,false);paintIcons(panel);
  panel.style.setProperty('--entity-color',colorFor(node));popup.anchor=virtualAnchor(node.id);popup.active=true;state.view?.setHover(node.id);
  popup.updateComplete.then(()=>updateLeader(node.id));
}
function hidePreview(){clearTimeout(hoverTimer);clearTimeout(leaveTimer);if(state.selected)return;state.hover=null;popup.active=false;removeLeader();state.view?.setHover(null);}
function onHover(event){
  clearTimeout(hoverTimer);clearTimeout(leaveTimer);if(state.selected||narrow.matches)return;
  if(event?.id)hoverTimer=setTimeout(()=>showPreview(event.id),110);
  else leaveTimer=setTimeout(()=>{if(!panelHasPointer)hidePreview();},240);
}
function writeURL(node){
  const url=new URL(location.href);for(const key of ['company','material','location','family'])url.searchParams.delete(key);
  if(node){url.searchParams.set(node.type==='family'?'family':node.type,node.id);if(node.type==='company'&&state.material&&node.materialIds?.includes(state.material))url.searchParams.set('material',state.material);}
  else if(state.family)url.searchParams.set('family',state.family);
  if(!state.year)url.searchParams.delete('year');history.replaceState(null,'',url);
}
async function selectEntity(id,{animate=true,updateURL=true}={}){
  const node=nodeById(id);if(!node)return;if(node.type==='family')return selectFamily(node.id);
  clearTimeout(hoverTimer);clearTimeout(leaveTimer);removeLeader();
  if(!state.selected){state.restore=state.view?.getCameraState();state.trigger=document.activeElement;}
  state.hover=null;state.selected=node.id;if(node.type==='material')state.material=node.id;
  const token=++state.token;state.view?.setHover(null);state.view?.setFocus(node.id,{animate:animate&&!reduced.matches});
  mapView?.destroy();mapView=null;panel.classList.add('is-pinned');
  const host=currentPanel();host.innerHTML=shellMarkup(node,true);paintIcons(host);host.style.setProperty('--entity-color',colorFor(node));
  if(narrow.matches){popup.active=false;drawer.open=true;}
  else{drawer.open=false;popup.anchor=virtualAnchor(node.id);popup.active=true;popup.updateComplete.then(()=>updateLeader(node.id));}
  if(updateURL)writeURL(node);announce(node.label);await renderDetail(node,host,token);
}
function sourceMarkup(ids,extra={}){
  const sources={...state.atlas.sources,...extra};
  return `<ul class="source-list">${[...new Set(ids)].map(id=>{const source=sources[id],url=safeURL(source?.url);return source&&url?`<li><a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(source.title||id)}</a>${source.locator?`<p>${e(source.locator)}</p>`:''}</li>`:'';}).join('')}</ul>`;
}
function recordsFor(node){
  if(node.type==='company')return(node.recordRefs||[]).map(ref=>{
    const material=state.atlas.materials.find(m=>m.id===ref.materialId);
    const cohort=material?.cohorts?.find(c=>c.id===ref.cohortId)||(material?{...material.cohort,companies:material.companies}:null);
    const company=cohort?.companies.find(c=>c.id===ref.companyId);return company?{material,cohort,company}:null;
  }).filter(Boolean).sort((a,b)=>String(b.cohort.year).localeCompare(String(a.cohort.year)));
  if(node.type==='material'){const material=state.atlas.materials.find(m=>m.id===node.id);return(material.cohorts||[{...material.cohort,companies:material.companies}]).map(cohort=>({material,cohort}));}
  return[];
}
async function renderDetail(node,host,token){
  const detailHost=host.querySelector('.entity-detail');if(!detailHost)return;
  let details=[],failed=false;
  if(node.type==='company'){const results=await Promise.allSettled((node.detailUrls||[]).map(path=>json(path)));details=results.filter(r=>r.status==='fulfilled').map(r=>r.value);failed=results.some(r=>r.status==='rejected');}
  if(token!==state.token||state.selected!==node.id)return;
  const locations=node.type==='location'?[state.atlas.facilities.find(f=>f.id===node.id)].filter(Boolean):(node.locationIds||[]).map(id=>state.atlas.facilities.find(f=>f.id===id)).filter(Boolean);
  const sourceIds=[...(node.sourceIds||[]),...locations.flatMap(f=>f.sourceIds||[])],extra=Object.assign({},...details.map(d=>d.sources||{}));
  let records=recordsFor(node);
  if(state.material&&records.some(r=>r.material.id===state.material))records=records.filter(r=>r.material.id===state.material);
  if(state.year&&records.some(r=>String(r.cohort.year)===String(state.year)))records=records.filter(r=>String(r.cohort.year)===String(state.year));
  const measurements=records.map(({material,cohort,company})=>{
    sourceIds.push(...(company?.sourceIds||cohort.sourceIds||[]),...(cohort.denominatorSourceIds||[]));
    const measurement=company?[typeof company.amount==='number'?quantity(company.amount,company.unit):'',typeof company.share==='number'?`${percentage(company.share)} of world ${cohort.shareBasis==='capacity'?'capacity':'production'}`:''].filter(Boolean).join(' · '):'';
    return `<div class="evidence-record"><p>${e(material.name)}${cohort.year?` · ${e(cohort.year)}`:''}</p><p>${e(company?.basis||cohort.basis||'')}${measurement?` · ${e(measurement)}`:''}</p>${company?.qualification?`<p>${e(company.qualification)}</p>`:''}${!company&&material.note?`<p>${e(material.note)}</p>`:''}</div>`;
  }).join('');
  detailHost.innerHTML=`${locations.length?'<div class="entity-map" aria-label="Documented production locations"></div>':''}${locations.length?`<ul class="entity-locations">${locations.map(f=>`<li><button type="button" data-entity="${e(f.id)}">${e(f.name)}</button><p>${e([f.region,countryName(f.country)].filter(Boolean).join(', '))} · ${f.precision==='site'?'Site reference':'Locality reference'}</p></li>`).join('')}</ul>`:''}<wa-details class="entity-evidence" summary="Evidence">${measurements}${node.type==='location'&&locations[0]?.locationNote?`<p>${e(locations[0].locationNote)}</p>`:''}${sourceMarkup(sourceIds,extra)}${failed?'<p>Additional company records could not load.</p><button type="button" data-retry-detail>Retry</button>':''}</wa-details>`;
  if(locations.length){try{mapPromise||=import('./supply-location-map.js');const{createLocationMap}=await mapPromise;if(token!==state.token)return;mapView=createLocationMap(detailHost.querySelector('.entity-map'),locations,{color:colorFor(node),reducedMotion:reduced.matches});}catch{detailHost.querySelector('.entity-map')?.remove();}}
  reposition();
}
function closeEntity({restore=true,updateURL=true}={}){
  const hadSelection=!!state.selected;++state.token;clearTimeout(hoverTimer);clearTimeout(leaveTimer);state.selected=null;state.hover=null;popup.active=false;drawer.open=false;removeLeader();mapView?.destroy();mapView=null;
  state.view?.setFocus(null,{animate:false});state.view?.setHover(null);if(restore&&state.restore)state.view?.restoreCamera(state.restore);state.restore=null;
  if(updateURL)writeURL(null);if(hadSelection&&state.trigger?.isConnected)state.trigger.focus({preventScroll:true});
}
function selectFamily(id,{animate=true}={}){
  closeEntity({restore:false,updateURL:false});state.family=id||null;state.material=null;state.year=null;
  document.querySelectorAll('[data-family]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.family===(id||''))));$('#family-select').value=id||'';
  state.view?.setFamily(state.family,{animate:animate&&!reduced.matches});writeURL(null);
}
function reset(){selectFamily(null);$('#network-search').value='';fillSuggestions('');state.view?.reset({animate:!reduced.matches});announce('Supply chain overview');}
function searchNodes(query){const q=query.trim().toLocaleLowerCase();return[...state.nodes.values()].filter(n=>n.type!=='family').filter(n=>!q||[n.label,...(n.aliasNames||[]),n.country?countryName(n.country):'',...(n.materialIds||[]).map(id=>state.nodes.get(id)?.label||'')].join(' ').toLocaleLowerCase().includes(q));}
function fillSuggestions(query){
  const matches=searchNodes(query);$('#network-suggestions').innerHTML=matches.slice(0,50).map(n=>`<option value="${e(n.label)}">${e(n.type==='location'?'Location':n.type)}</option>`).join('');
  $('#network-fallback').innerHTML=`<ul>${matches.map(n=>`<li><button type="button" data-entity="${e(n.id)}">${e(n.label)}</button></li>`).join('')}</ul>`;return matches;
}
function searchSelected(){
  const value=$('#network-search').value.trim(),matches=searchNodes(value),exact=matches.find(n=>n.label.toLocaleLowerCase()===value.toLocaleLowerCase()||n.aliasNames?.some(a=>a.toLocaleLowerCase()===value.toLocaleLowerCase()));
  if(exact||matches.length===1)selectEntity((exact||matches[0]).id);else announce(matches.length?`${matches.length} matching records. Choose a suggestion.`:'No matching records.');
}
async function boot(){
  popup.flipBoundary=$('#atlas');popup.shiftBoundary=$('#atlas');popup.autoSizeBoundary=$('#atlas');
  popup.flipPadding=20;popup.shiftPadding=20;popup.autoSizePadding=20;popup.autoSize='vertical';
  paintIcons();const[network,atlas]=await Promise.all([json('./data/network.json'),json('./data/atlas.json')]);state.network=network;state.atlas=atlas;state.nodes=new Map(network.nodes.map(n=>[n.id,n]));fillSuggestions('');
  await document.fonts.load('16px "General Sans"');
  try{state.view=createSupplyNetwork($('#network-canvas'),network,{onHover,onSelect:selectEntity,onCamera:reposition,reducedMotion:reduced.matches});}
  catch(error){console.warn('Network renderer unavailable; using records.',error);$('#network-fallback').hidden=false;document.documentElement.dataset.networkFallback='true';}
  document.addEventListener('click',event=>{const target=event.target.closest('[data-entity],[data-close-entity],[data-family],[data-retry-detail]');if(!target)return;
    if(target.hasAttribute('data-close-entity'))return closeEntity();if(target.hasAttribute('data-family'))return selectFamily(target.dataset.family);if(target.hasAttribute('data-retry-detail'))return selectEntity(state.selected,{animate:false});selectEntity(target.dataset.entity);
  });
  $('#network-search-form').addEventListener('submit',event=>{event.preventDefault();searchSelected();});$('#network-search').addEventListener('input',event=>fillSuggestions(event.target.value));$('#network-search').addEventListener('change',searchSelected);
  $('#family-select').addEventListener('change',event=>selectFamily(event.target.value));$('#zoom-in').addEventListener('click',()=>state.view?.zoomIn());$('#zoom-out').addEventListener('click',()=>state.view?.zoomOut());$('#network-reset').addEventListener('click',reset);
  popup.addEventListener('pointerenter',()=>{panelHasPointer=true;clearTimeout(leaveTimer);});popup.addEventListener('pointerleave',()=>{panelHasPointer=false;leaveTimer=setTimeout(hidePreview,240);});popup.addEventListener('wa-reposition',()=>leader?.position());
  drawer.addEventListener('wa-after-hide',()=>{if(narrow.matches&&state.selected)closeEntity();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();state.selected?closeEntity():hidePreview();}});
  narrow.addEventListener('change',()=>{if(state.selected)selectEntity(state.selected,{animate:false,updateURL:false});else hidePreview();});window.addEventListener('resize',reposition);
  window.addEventListener('pagehide',()=>{state.view?.destroy();mapView?.destroy();removeLeader();},{once:true});
  const params=new URL(location.href).searchParams;state.year=params.get('year');state.material=params.get('material');if(params.get('family'))selectFamily(params.get('family'),{animate:false});
  const initial=params.get('company')||params.get('location')||params.get('material');if(initial)await selectEntity(initial,{animate:false,updateURL:false});
  document.documentElement.dataset.atlasReady='true';
  window.__supplyAtlas={selectEntity,selectFamily,reset,get state(){return{selected:state.selected,family:state.family,hover:state.hover,view:state.view?.getState(),nodeCount:network.nodes.length,edgeCount:network.edges.length};},point:id=>state.view?.getNodePoint(id),network};
}
boot().catch(error=>{console.error(error);$('#network-fallback').hidden=false;announce('The interactive atlas could not load. The research records remain available below.');});
