import '@awesome.me/webawesome/dist/styles/themes/default.css';
import '@awesome.me/webawesome/dist/components/button/button.js';
import '@awesome.me/webawesome/dist/components/popup/popup.js';
import '@awesome.me/webawesome/dist/components/drawer/drawer.js';
import '@awesome.me/webawesome/dist/components/select/select.js';
import '@awesome.me/webawesome/dist/components/option/option.js';
import '@awesome.me/webawesome/dist/components/details/details.js';
import '@awesome.me/webawesome/dist/components/slider/slider.js';
import { createElement, Plus, Minus, Scan, Search, X, Layers, MapPin, ArrowUpRight } from 'lucide';
import { createMaterialWorld } from './supply-material-world.js';
import { escaped as e, countryName, percentage } from './supply-view-model.js';
import { getProductionChart } from './supply-production-chart.mjs';
import './supply-chain.css';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 768px)');
const version = typeof __ATLAS_DATA_VERSION__ === 'undefined' ? 'dev' : __ATLAS_DATA_VERSION__;
const cache = new Map();
const state = { network:null, atlas:null, assets:null, evidence:null, view:null, geography:false, layerSeparation:0, selected:null, hover:null, family:null, token:0, year:null, material:null, restore:null, trigger:null };
let hoverTimer, leaveTimer, leader, leaderPromise, mapView, mapPromise, worldMap, productionChart, productionChartModule, geographyToken=0, panelHasPointer = false;
const popup = $('#entity-popup'), panel = $('#entity-panel'), drawer = $('#entity-drawer');
const icons = {plus:Plus,minus:Minus,scan:Scan,search:Search,x:X,layers:Layers,map:MapPin,'map-pin':MapPin,arrow:ArrowUpRight};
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
  if(!nodes.length)return '';
  return `<div class="entity-relations">${nodes.map(node=>`<button type="button" data-entity="${e(node.id)}">${e(node.label)}</button>`).join('')}</div>`;
}
function descriptionFor(node) {
  if(node.type==='company')return (node.materialIds||[]).map(id=>state.atlas.materials.find(m=>m.id===id)?.roboticsRole).filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).slice(0,2).join(' ');
  if(node.type==='location')return [node.region,countryName(node.country)].filter(Boolean).join(', ');
  return node.description||'';
}
function materialFor(node) {
  const ids=node.type==='material'?[node.id]:(node.materialIds||related(node.id).filter(n=>n.type==='material').map(n=>n.id));
  return state.atlas.materials.find(m=>m.id===(ids.includes(state.material)?state.material:ids[0]));
}
function specimenMarkup(material,{compact=false,showName=true}={}) {
  const entry=state.assets?.materials.find(m=>m.id===material?.id);if(!entry)return '';
  return `<div class="entity-material${compact?' is-compact':''}"><div class="entity-specimens">${entry.images.map(img=>`<img src="${e(img.cutoutThumbnailUrl||img.cutoutUrl||img.thumbnailUrl||img.url)}" alt="${e(img.physicalState||material.name)}" width="${img.width}" height="${img.height}" decoding="async">`).join('')}</div>${showName?`<button type="button" class="entity-material-name" data-entity="${e(material.id)}">${e(material.name)}</button>`:''}</div>`;
}
function primaryMarkup(node) {
  const material=materialFor(node);
  if(node.type==='material'){
    const head=state.evidence?.materials.find(m=>m.id===node.id)?.headline;
    return head?`<div class="entity-measurement"><span class="entity-value">${e(head.display)}</span><p class="entity-stage">${e(head.basis)} · ${e(countryName(head.country))}</p><span class="entity-period">${e(head.year)}</span></div>`:'';
  }
  if(node.type!=='company')return '';
  const year=state.year??recordsFor(node).find(record=>record.material.id===material?.id)?.cohort.year??null;
  const chart=material&&getProductionChart(state.evidence,material.id,{year});
  const row=chart?.rows.find(company=>company.companyId===node.id);
  return row?`<div class="entity-measurement"><span class="entity-value">${e(percentage(row.share,2))}</span><p class="entity-stage">${e(material.name)} · global production</p><span class="entity-period">${e(chart.year||'')}</span></div>`:'';
}
function updateContext(){
  const node=nodeById(state.selected), material=node&&materialFor(node);
  $('#world-context').innerHTML=node?`${state.geography?specimenMarkup(material,{compact:true}):''}<nav aria-label="Selected supply path">${material&&material.id!==node.id?`<button type="button" data-entity="${e(material.id)}">${e(material.name)}</button><span aria-hidden="true">/</span>`:''}<span>${e(node.label)}</span></nav>`:'';
}
function shellMarkup(node,pinned) {
  const peers=related(node.id).filter(n=>n.type!=='family');
  const material=materialFor(node),hasOwnership=state.evidence?.ownership.some(r=>r.facilityId===node.id);
  const visible=node.type==='company'?peers.filter(n=>n.type==='material'&&n.id!==material?.id):node.type==='location'&&hasOwnership?[]:peers;
  return `<div class="entity-heading"><h2 id="${pinned&&narrow.matches?'drawer-entity-title':'entity-title'}">${e(node.label)}</h2><wa-button class="entity-close" appearance="plain" data-close-entity aria-label="Close details"><span data-icon="x"></span></wa-button></div>${specimenMarkup(material,{showName:node.type!=='material'})}${primaryMarkup(node)}${descriptionFor(node)?`<p class="entity-description">${e(descriptionFor(node))}</p>`:''}${relationsMarkup(pinned?visible.filter(n=>n.type!=='company'):visible.slice(0,4))}${pinned?'<div class="entity-detail"></div>':`<button type="button" class="entity-open" data-entity="${e(node.id)}">Open record <span aria-hidden="true">↗</span></button>`}`;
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
const activeSurface=()=>state.geography?$('#world-map'):$('#network-canvas');
function entityPoint(id){const node=nodeById(id);return state.geography?worldMap?.getNodePoint(id,node?.locationIds||locationIdsFor(node)):state.view?.getNodePoint(id);}
function virtualAnchor(id){return{getBoundingClientRect(){
  const bounds=activeSurface().getBoundingClientRect(), p=entityPoint(id)||{x:bounds.width*.6,y:bounds.height*.35};
  return new DOMRect(bounds.x+p.x-5,bounds.y+p.y-5,10,10);
}};}
async function updateLeader(id){
  if(narrow.matches||!popup.active||!state.view)return removeLeader();
  try{
    const Line=await ensureLeader();if(id!==(state.selected||state.hover)||!popup.active)return;
    const p=entityPoint(id),bounds=activeSurface().getBoundingClientRect();if(!p||p.x<0||p.y<0||p.x>bounds.width||p.y>bounds.height)return removeLeader();
    const anchor=Line.pointAnchor(activeSurface(),{x:p.x,y:p.y});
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
  if(state.family)url.searchParams.set('family',state.family);
  if(!state.year)url.searchParams.delete('year');if(url.href!==location.href)history.pushState(null,'',url);
}
async function selectEntity(id,{animate=true,updateURL=true}={}){
  const node=nodeById(id);if(!node)return;if(node.type==='family')return selectFamily(node.id);
  clearTimeout(hoverTimer);clearTimeout(leaveTimer);removeLeader();productionChart?.destroy();productionChart=null;
  if(!state.selected){state.restore=state.view?.getCameraState();state.trigger=document.activeElement;}
  state.hover=null;state.selected=node.id;if(node.type==='material')state.material=node.id;
  const token=++state.token;state.view?.setHover(null);state.view?.setFocus(node.id,{animate:animate&&!reduced.matches});
  updateContext();if(state.geography)updateGeography(node);
  mapView?.destroy();mapView=null;panel.classList.add('is-pinned');
  const host=currentPanel();host.innerHTML=shellMarkup(node,true);paintIcons(host);host.style.setProperty('--entity-color',colorFor(node));
  if(narrow.matches){popup.active=false;drawer.open=true;}
  else{drawer.open=false;popup.anchor=virtualAnchor(node.id);popup.active=true;popup.updateComplete.then(()=>updateLeader(node.id));}
  if(updateURL)writeURL(node);announce(node.label);await renderDetail(node,host,token);
}
function locationIdsFor(node){
  if(!node)return state.atlas.facilities.filter(f=>!state.family||f.materialIds.some(id=>state.atlas.materials.find(m=>m.id===id)?.groupId===state.family)).map(f=>f.id);
  if(node.type==='location')return[node.id];
  if(node.type==='material')return state.atlas.facilities.filter(f=>f.materialIds.includes(node.id)).map(f=>f.id);
  return node.locationIds||[];
}
function updateGeography(node=nodeById(state.selected),{fit=true}={}){
  const material=node&&materialFor(node),headline=state.evidence?.materials.find(m=>m.id===material?.id)?.headline;
  worldMap?.setSelection(locationIdsFor(node),{color:node?colorFor(node):'#4CC9F0',country:node?.type==='material'&&headline?headline.country:null,fit});
}
async function setGeography(enabled){
  const token=++geographyToken;state.geography=!!enabled;hidePreview();removeLeader();
  $('#world-geography').setAttribute('aria-pressed',String(state.geography));
  $('#world-map').hidden=!state.geography;$('#atlas').classList.toggle('is-geography',state.geography);
  state.view?.setGeography?.(state.geography);$('#layers-popup').active=false;
  $('#world-layers').disabled=state.geography;updateContext();
  if(!enabled){reposition();return;}
  try{
    mapPromise||=import('./supply-location-map.js');const {createWorldMap}=await mapPromise;
    if(token!==geographyToken||!state.geography)return;
    worldMap||=createWorldMap($('#world-map'),state.atlas.facilities,{onHover,onSelect:selectEntity,onCamera:reposition,reducedMotion:reduced.matches});
    worldMap.resize();updateGeography();reposition();
  }catch(error){console.error(error);announce('Geography could not load. The material records remain available.');setGeography(false);}
}
function setLayers(value,{animate=true}={}){
  state.layerSeparation=Math.max(0,Math.min(1,Number(value)||0));$('#layer-separation').value=state.layerSeparation;
  $('#world-layers').setAttribute('aria-pressed',String(state.layerSeparation>0));state.view?.setLayerSeparation(state.layerSeparation,{animate:animate&&!reduced.matches});reposition();
}
function ownershipInYear(record){
  if(!state.year)return true;const year=Number(state.year);
  return (!record.starts||Number(record.starts.slice(0,4))<=year)&&(!record.ends||Number(record.ends.slice(0,4))>=year);
}
function ownershipPeriod(record){
  const start=record.starts?.slice(0,4),end=record.ends?.slice(0,4);
  return start&&end?(start===end?start:`${start}–${end}`):start?`from ${start}`:end?`through ${end}`:'';
}
function ownershipMarkup(node,sourceIds){
  const records=state.evidence?.ownership.filter(r=>ownershipInYear(r)&&(node.type==='company'?r.companyId===node.id:node.type==='location'?r.facilityId===node.id:false))||[];
  if(!records.length)return '';
  records.forEach(r=>sourceIds.push(...r.sourceIds));if(node.type==='company')return '';
  const unique=[...new Map(records.map(r=>[`${r.companyId}:${r.facilityId}`,r])).values()];
  return `<ul class="entity-ownership">${unique.map(r=>{
    sourceIds.push(...r.sourceIds);const counterpart=nodeById(node.type==='company'?r.facilityId:r.companyId),name=counterpart?.label||(node.type==='company'?r.facilityName:r.companyName);if(!name)return '';
    return `<li>${counterpart?`<button type="button" data-entity="${e(counterpart.id)}">${e(name)}</button>`:e(name)}<span>${r.fraction!=null?`${percentage(r.fraction)} ownership`:e(r.role)}${ownershipPeriod(r)?` · ${e(ownershipPeriod(r))}`:''}</span></li>`;
  }).join('')}</ul>`;
}
function imageCreditMarkup(node){
  const entry=state.assets?.materials.find(m=>m.id===materialFor(node)?.id);if(!entry)return '';
  return `<div class="entity-image-credits">${entry.images.map(img=>`<p><a href="${e(img.sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(img.creator)} · ${e(img.physicalState)}</a> · <a href="${e(img.licenseUrl)}" target="_blank" rel="noopener noreferrer">${e(img.license)}</a>${img.cutoutUrl?' · background removed':''}</p>`).join('')}</div>`;
}
function locationsMarkup(node,locations,sourceIds){
  if(node.type==='location'||!locations.length)return '';
  const row=f=>{
    const ownership=state.evidence?.ownership.find(r=>r.companyId===node.id&&r.facilityId===f.id&&ownershipInYear(r));
    if(ownership)sourceIds.push(...ownership.sourceIds);
    const geography=[f.region,countryName(f.country)].filter(Boolean).join(', ');
    return `<li><button type="button" data-entity="${e(f.id)}">${e(f.name)}</button><p>${e(geography)}${ownership?.fraction!=null?` · ${percentage(ownership.fraction)} ownership${ownershipPeriod(ownership)?` (${e(ownershipPeriod(ownership))})`:''}`:''}</p></li>`;
  };
  return `<ul class="entity-locations">${locations.slice(0,2).map(row).join('')}</ul>${locations.length>2?`<wa-details class="entity-more-locations" summary="${locations.length-2} more locations"><ul class="entity-locations">${locations.slice(2).map(row).join('')}</ul></wa-details>`:''}`;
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
  if(token!==state.token||state.selected!==node.id)return;
  const locations=node.type==='location'?[state.atlas.facilities.find(f=>f.id===node.id)].filter(Boolean):(node.locationIds||[]).map(id=>state.atlas.facilities.find(f=>f.id===id)).filter(Boolean);
  const sourceIds=[];
  let records=recordsFor(node);
  if(state.material&&records.some(r=>r.material.id===state.material))records=records.filter(r=>r.material.id===state.material);
  if(state.year&&records.some(r=>String(r.cohort.year)===String(state.year)))records=records.filter(r=>String(r.cohort.year)===String(state.year));
  const locationOrder=[...new Set(records.flatMap(record=>record.company?.facilityIds||[]))];
  locations.sort((a,b)=>{const rank=id=>{const index=locationOrder.indexOf(id);return index<0?Number.MAX_SAFE_INTEGER:index;};return rank(a.id)-rank(b.id);});
  const ownership=ownershipMarkup(node,sourceIds);
  const locationMarkup=locationsMarkup(node,locations,sourceIds);
  const material=materialFor(node);
  const year=state.year??(node.type==='company'?records.find(record=>record.material.id===material?.id)?.cohort.year:null)??null;
  const chart=material?getProductionChart(state.evidence,material.id,{year}):null;
  const percent=value=>`${(value*100).toLocaleString('en-US',{maximumFractionDigits:2})}%`;
  const companyMarkup=(row,reported)=>{
    const company=nodeById(row.companyId), selected=company?.id===node.id;
    return `<li class="production-row${selected?' is-current':''}"${reported?` data-share="${row.share}"`:''}><button type="button" ${company?`data-entity="${e(company.id)}"`:'disabled'}${selected?' aria-current="true"':''}><span class="production-name">${e(company?.label||row.name)}</span><span class="production-value">${reported?percent(row.share):'—'}</span></button></li>`;
  };
  const chartMarkup=chart?`<section class="entity-production" data-material="${e(material.id)}" aria-label="${e(material.name)} company shares of global production"><div class="production-heading"><h3>${node.type==='material'?'Global production':`${e(material.name)} · global production`}</h3>${chart.year?`<span>${e(chart.year)}</span>`:''}</div>${chart.rows.length?`<div class="production-chart"><div class="production-scale" aria-hidden="true"><span>0%</span><span class="production-scale-max"></span></div><div class="production-marks" aria-hidden="true"></div><ol class="production-rows">${chart.rows.map(row=>companyMarkup(row,true)).join('')}</ol></div>`:''}${chart.unavailable.length?`<p class="production-unavailable">${chart.rows.length?'Share not reported':'Global production shares unavailable'}</p><ul class="production-missing">${chart.unavailable.map(row=>companyMarkup(row,false)).join('')}</ul>`:''}</section>`:'';
  detailHost.innerHTML=`${chartMarkup}${ownership}${locationMarkup}${imageCreditMarkup(node)}`;
  reposition();
  if(chart?.rows.length){
    try{
      productionChartModule||=import('./supply-production-bars.js').catch(error=>{productionChartModule=null;throw error;});
      const {mountProductionBars}=await productionChartModule;
      if(token!==state.token||state.selected!==node.id||!detailHost.isConnected)return;
      productionChart=mountProductionBars(detailHost.querySelector('.production-chart'),chart.rows,{reducedMotion:reduced.matches});
    }catch(error){console.warn('Production bars unavailable; the ranked company figures remain visible.',error);}
  }
}
function closeEntity({restore=true,updateURL=true}={}){
  const hadSelection=!!state.selected;++state.token;clearTimeout(hoverTimer);clearTimeout(leaveTimer);state.selected=null;state.hover=null;popup.active=false;drawer.open=false;removeLeader();mapView?.destroy();mapView=null;productionChart?.destroy();productionChart=null;
  state.view?.setFocus(null,{animate:false});state.view?.setHover(null);if(restore&&state.restore)state.view?.restoreCamera(state.restore);state.restore=null;
  if(restore&&state.view){state.layerSeparation=state.view.getState().layerSeparation;$('#layer-separation').value=state.layerSeparation;$('#world-layers').setAttribute('aria-pressed',String(state.layerSeparation>0));}
  updateContext();if(state.geography)updateGeography(null,{fit:false});
  if(updateURL)writeURL(null);if(hadSelection&&state.trigger?.isConnected)state.trigger.focus({preventScroll:true});
}
function selectFamily(id,{animate=true,updateURL=true}={}){
  closeEntity({restore:false,updateURL:false});state.family=id||null;state.material=null;state.year=null;
  document.querySelectorAll('[data-family]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.family===(id||''))));$('#family-select').value=id||'';
  state.view?.setFamily(state.family,{animate:animate&&!reduced.matches});if(updateURL)writeURL(null);
  if(state.geography)updateGeography();
}
function reset(){setGeography(false);setLayers(0,{animate:false});$('#layers-popup').active=false;$('#world-layers').setAttribute('aria-expanded','false');selectFamily(null);$('#network-search').value='';fillSuggestions('');state.view?.reset({animate:!reduced.matches});announce('Supply chain overview');}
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
  popup.flipBoundary=$('#record-boundary')||$('#atlas');popup.shiftBoundary=$('#record-boundary')||$('#atlas');popup.autoSizeBoundary=$('#record-boundary')||$('#atlas');
  popup.flipPadding=20;popup.shiftPadding=20;popup.autoSizePadding=20;popup.autoSize='vertical';
  paintIcons();const[network,atlas,assets,evidence]=await Promise.all([json('./data/network.json'),json('./data/atlas.json'),json('./assets/materials/manifest.json'),json('./data/world-materials.json')]);Object.assign(state,{network,atlas,assets,evidence});state.nodes=new Map(network.nodes.map(n=>[n.id,n]));fillSuggestions('');
  await document.fonts.load('16px "General Sans"');
  try{state.view=await createMaterialWorld($('#network-canvas'),network,{onHover,onSelect:selectEntity,onCamera:reposition,reducedMotion:reduced.matches,materials:assets,atlas,worldEvidence:evidence});$('#atlas').dataset.worldReady='true';$('#world-poster').hidden=true;}
  catch(error){console.warn('Network renderer unavailable; using records.',error);$('#network-fallback').hidden=false;document.documentElement.dataset.networkFallback='true';}
  document.addEventListener('click',event=>{const target=event.target.closest('[data-entity],[data-close-entity],[data-family],[data-retry-detail]');if(!target)return;
    if(target.hasAttribute('data-close-entity'))return closeEntity();if(target.hasAttribute('data-family'))return selectFamily(target.dataset.family);if(target.hasAttribute('data-retry-detail'))return selectEntity(state.selected,{animate:false});selectEntity(target.dataset.entity);
  });
  $('#network-search-form').addEventListener('submit',event=>{event.preventDefault();searchSelected();});$('#network-search').addEventListener('input',event=>fillSuggestions(event.target.value));$('#network-search').addEventListener('change',searchSelected);
  $('#family-select').addEventListener('change',event=>selectFamily(event.target.value));$('#zoom-in').addEventListener('click',()=>state.geography?worldMap?.zoomIn():state.view?.zoomIn());$('#zoom-out').addEventListener('click',()=>state.geography?worldMap?.zoomOut():state.view?.zoomOut());$('#network-reset').addEventListener('click',reset);
  $('#world-layers').addEventListener('click',()=>{const open=!$('#layers-popup').active;$('#layers-popup').active=open;$('#world-layers').setAttribute('aria-expanded',String(open));if(open&&state.layerSeparation===0)setLayers(1);});
  $('#layer-separation').addEventListener('input',event=>setLayers(event.target.value,{animate:false}));
  $('#world-geography').addEventListener('click',()=>setGeography(!state.geography));
  document.addEventListener('pointerdown',event=>{if(!event.composedPath().some(el=>el.id==='layers-popup'||el.id==='world-layers')){$('#layers-popup').active=false;$('#world-layers').setAttribute('aria-expanded','false');}});
  popup.addEventListener('pointerenter',()=>{panelHasPointer=true;clearTimeout(leaveTimer);});popup.addEventListener('pointerleave',()=>{panelHasPointer=false;leaveTimer=setTimeout(hidePreview,240);});popup.addEventListener('wa-reposition',()=>leader?.position());
  drawer.addEventListener('wa-after-hide',()=>{if(narrow.matches&&state.selected)closeEntity();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();$('#layers-popup').active=false;$('#world-layers').setAttribute('aria-expanded','false');state.selected?closeEntity():hidePreview();}});
  narrow.addEventListener('change',()=>{if(state.selected)selectEntity(state.selected,{animate:false,updateURL:false});else hidePreview();});window.addEventListener('resize',reposition);
  window.addEventListener('pagehide',()=>{state.view?.destroy();mapView?.destroy();worldMap?.destroy();productionChart?.destroy();removeLeader();},{once:true});
  window.addEventListener('popstate',()=>{const params=new URL(location.href).searchParams,family=params.get('family')||null;if(family!==state.family)selectFamily(family,{animate:false,updateURL:false});state.material=params.get('material');state.year=params.get('year');const id=params.get('company')||params.get('location')||params.get('material');if(id)selectEntity(id,{animate:false,updateURL:false});else closeEntity({updateURL:false});});
  const params=new URL(location.href).searchParams;state.year=params.get('year');state.material=params.get('material');if(params.get('family'))selectFamily(params.get('family'),{animate:false});
  const initial=params.get('company')||params.get('location')||params.get('material');if(initial)await selectEntity(initial,{animate:false,updateURL:false});
  document.documentElement.dataset.atlasReady='true';
  window.__supplyAtlas={selectEntity,selectFamily,reset,setLayers,setGeography,get state(){return{selected:state.selected,family:state.family,hover:state.hover,geography:state.geography,layerSeparation:state.layerSeparation,view:state.view?.getState(),nodeCount:network.nodes.length,edgeCount:network.edges.length};},point:entityPoint,network};
}
boot().catch(error=>{console.error(error);$('#network-fallback').hidden=false;announce('The interactive atlas could not load. The research records remain available below.');});
