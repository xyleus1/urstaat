import '@awesome.me/webawesome/dist/styles/themes/default.css';
import '@awesome.me/webawesome/dist/components/popup/popup.js';
import '@awesome.me/webawesome/dist/components/drawer/drawer.js';
import '@awesome.me/webawesome/dist/components/select/select.js';
import '@awesome.me/webawesome/dist/components/option/option.js';
import '@awesome.me/webawesome/dist/components/details/details.js';
import { createElement, Plus, Minus, Scan, Search, X, Layers, MapPin, Workflow, ArrowUpRight } from 'lucide';
import { createMaterialWorld } from './supply-material-world.js';
import { escaped as e, countryName, percentage } from './supply-view-model.js';
import { getProductionChart } from './supply-production-chart.mjs';
import { previewMarkup, usesInputPhoto } from './supply-preview.js';
import './supply-chain.css';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 768px)');
const version = typeof __ATLAS_DATA_VERSION__ === 'undefined' ? 'dev' : __ATLAS_DATA_VERSION__;
const cache = new Map();
const state = { network:null, atlas:null, assets:null, evidence:null, view:null, sankey:false, flowData:null, includeCandidates:false, layerSeparation:0, selected:null, hover:null, family:null, token:0, year:null, material:null, restore:null, trigger:null };
let hoverTimer, leader, leaderPromise, mapView, flowPromise, flowView, productionChart, productionChartModule, sankeyToken=0;
const popup = $('#entity-popup'), panel = $('#entity-panel'), drawer = $('#entity-drawer');
const icons = {plus:Plus,minus:Minus,scan:Scan,search:Search,x:X,layers:Layers,map:MapPin,flow:Workflow,'map-pin':MapPin,arrow:ArrowUpRight};
function paintIcons(root=document) {
  root.querySelectorAll('[data-icon]').forEach(el=>{ if(icons[el.dataset.icon]) el.replaceChildren(createElement(icons[el.dataset.icon],{width:18,height:18,'stroke-width':1.5,'aria-hidden':'true'})); });
}
async function json(path) {
  if(!cache.has(path)) cache.set(path,fetch(new URL(`${path}?v=${version}`,document.baseURI)).then(r=>{if(!r.ok)throw new Error(`Could not load ${path}`);return r.json();}).catch(error=>{cache.delete(path);throw error;}));
  return cache.get(path);
}
const nodeById = id => state.nodes?.get(state.network?.aliases[id] || id) || state.flowNodes?.get(id);
const flowNode = id => state.flowData?.nodes.find(n=>n.id===id||n.entityId===id);
const isFlowRecord = node => node?.type==='sankey-node'||node?.type==='sankey-link';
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
  $('#world-context').innerHTML=node?`${state.sankey?specimenMarkup(material,{compact:true}):''}<nav aria-label="Selected supply path">${material&&material.id!==node.id?`<button type="button" data-entity="${e(material.id)}">${e(material.name)}</button><span aria-hidden="true">/</span>`:''}<span>${e(node.label)}</span></nav>`:'';
}
function shellMarkup(node) {
  if(isFlowRecord(node))return flowRecordMarkup(node);
  const peers=related(node.id).filter(n=>n.type!=='family');
  const material=materialFor(node),hasOwnership=state.evidence?.ownership.some(r=>r.facilityId===node.id);
  const visible=node.type==='company'?peers.filter(n=>n.type==='material'&&n.id!==material?.id):node.type==='location'&&hasOwnership?[]:peers;
  const flowRecord=state.sankey&&flowNode(state.selectedFlowId||node.id),factory=flowRecord?.stage>1&&flowRecord.capability;
  return `<div class="entity-heading"><h2 id="${narrow.matches?'drawer-entity-title':'entity-title'}">${e(node.label)}</h2><button type="button" class="entity-close" data-close-entity aria-label="Close details"><span data-icon="x"></span></button></div>${factory?`<p class="entity-kind">${e(flowRecord.capability)}</p><p class="entity-description">${e(flowRecord.description)}</p>${flowSourceMarkup(flowRecord.sourceIds)}`:''}${specimenMarkup(material,{showName:node.type!=='material'})}${primaryMarkup(node)}${!factory&&descriptionFor(node)?`<p class="entity-description">${e(descriptionFor(node))}</p>`:''}${relationsMarkup(visible.filter(n=>n.type!=='company'))}<div class="entity-detail"></div>`;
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
const activeSurface=()=>state.sankey?$('#supply-sankey'):$('#network-canvas');
function entityPoint(id){
  if(!state.sankey)return state.view?.getNodePoint(id);
  const node=nodeById(id);if(node?.type!=='sankey-link')return flowView?.getNodePoint(id===state.selected&&state.selectedFlowId?state.selectedFlowId:id);
  const a=flowView?.getNodePoint(node.record.source),b=flowView?.getNodePoint(node.record.target);return a&&b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a||b;
}
// A pinned record stays in one place while the reader scrolls or pans.
const recordAnchor = { getBoundingClientRect() {
  const { right, top } = $('#record-boundary').getBoundingClientRect();
  return new DOMRect(right, top + 20, 0, 0);
} };
function virtualAnchor(id){return{getBoundingClientRect(){
  const bounds=activeSurface().getBoundingClientRect(), p=entityPoint(id)||{x:bounds.width*.6,y:bounds.height*.35};
  return new DOMRect(bounds.x+Math.max(16,Math.min(bounds.width-16,p.x))-5,bounds.y+Math.max(48,Math.min(bounds.height-16,p.y))-5,10,10);
}};}
async function updateLeader(id){
  if(narrow.matches||!popup.active||!state.view)return removeLeader();
  try{
    const Line=await ensureLeader();if(id!==state.selected||!popup.active)return;
    const p=entityPoint(id),bounds=activeSurface().getBoundingClientRect();if(!p||p.x<0||p.y<0||p.x>bounds.width||p.y>bounds.height)return removeLeader();
    const anchor=Line.pointAnchor(activeSurface(),{x:p.x,y:p.y});
    if(!leader){leader=new Line(anchor,panel,{color:'#8D969C',size:1,path:'straight',startPlug:'behind',endPlug:'behind',hide:true});leader.show(reduced.matches?'none':'draw',{duration:180});}
    else leader.setOptions({start:anchor});
    leader.position();
  }catch{/* The record remains usable without its optional tether. */}
}
function reposition(){
  if (!popup.active) return;
  popup.reposition();
  if (state.selected) updateLeader(state.selected);
}
function showPreview(id, anchor) {
  if (state.selected || narrow.matches) return;
  const node = state.sankey ? flowNode(id) : nodeById(id);
  if (!node || !['material','company','location'].includes(node.type)) return;
  let material = materialFor(nodeById(node.entityId) || node);
  if (!material && state.sankey && node.type === 'company') {
    const input = state.flowData.links.find(link => link.target === id && link.source.startsWith('material:'));
    if (input) material = state.atlas.materials.find(m => m.id === flowNode(input.source)?.entityId);
  }
  state.hover = id;
  panel.classList.remove('is-pinned');
  panel.setAttribute('role','tooltip');
  panel.innerHTML = previewMarkup(node, material, state);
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
async function selectEntity(id,{animate=true,updateURL=true}={}){
  const graphNode=state.sankey&&flowNode(id);state.selectedFlowId=graphNode?.id||null;
  if(graphNode?.entityId&&state.nodes.has(graphNode.entityId))id=graphNode.entityId;
  const node=nodeById(id);if(!node)return;if(node.type==='family')return selectFamily(node.id);
  clearTimeout(hoverTimer);removeLeader();productionChart?.destroy();productionChart=null;
  if(!state.selected){state.restore=state.view?.getCameraState();state.trigger=document.activeElement;}
  state.hover=null;state.selected=node.id;if(node.type==='material')state.material=node.id;
  const token=++state.token;state.view?.setHover(null);
  if(state.sankey){if(node.type==='sankey-link'){flowView?.setLinkSelection(node.id);flowView?.revealNode(node.record.source);}else flowView?.setSelection(state.selectedFlowId||node.id,{reveal:true});}
  else state.view?.setFocus(node.id,{animate:animate&&!reduced.matches});
  updateContext();
  mapView?.destroy();mapView=null;panel.classList.add('is-pinned');panel.setAttribute('role','dialog');popup.placement='left-start';
  const host=currentPanel();host.innerHTML=shellMarkup(node);paintIcons(host);host.style.setProperty('--entity-color',colorFor(node));
  if(narrow.matches){popup.active=false;drawer.open=true;}
  else{drawer.open=false;panel.scrollTop=0;popup.anchor=recordAnchor;popup.active=true;popup.updateComplete.then(()=>updateLeader(node.id));}
  if(updateURL)writeURL(node);announce(node.label);await renderDetail(node,host,token);
}
async function setSankey(enabled,{updateURL=true}={}){
  const token=++sankeyToken;closeEntity({restore:true,updateURL:false});state.sankey=!!enabled;removeLeader();
  $('#world-sankey').setAttribute('aria-pressed',String(state.sankey));
  $('#supply-sankey').hidden=!state.sankey;$('#sankey-options').hidden=!state.sankey;
  $('#atlas').classList.toggle('is-sankey',state.sankey);state.view?.setGeography?.(state.sankey);
  $('#world-layers').disabled=state.sankey;$('#page-title').textContent=state.sankey?'The machinery behind the machine':'Material supply';
  updateSearchHint();
  if(updateURL)writeURL(null);updateContext();
  if(!enabled){fillSuggestions($('#network-search').value);return;}
  try{
    $('#supply-sankey').setAttribute('aria-busy','true');
    flowPromise||=Promise.all([import('./supply-sankey.js'),json('./data/sankey.json')]).catch(error=>{flowPromise=null;throw error;});
    const [{createSupplySankey},data]=await flowPromise;
    if(token!==sankeyToken||!state.sankey)return;
    state.flowData=data;state.flowNodes=new Map(data.nodes.filter(n=>!state.nodes.has(n.entityId)).map(n=>[n.id,{...n,type:'sankey-node',record:n}]));
    for(const link of data.links){const a=data.nodes.find(n=>n.id===link.source),b=data.nodes.find(n=>n.id===link.target);state.flowNodes.set(link.id,{id:link.id,type:'sankey-link',label:`${a?.label||link.source} → ${b?.label||link.target}`,familyIds:link.familyIds,description:link.description,record:link});}
    flowView||=createSupplySankey($('#supply-sankey'),data,{onHover,onSelect:selectEntity,onLinkSelect:selectSankeyLink,onReset:()=>closeEntity(),onCamera:reposition,reducedMotion:reduced.matches});
    flowView.setFamily(state.family);flowView.setSearch($('#network-search').value);flowView.resize();
    $('#supply-sankey').setAttribute('aria-busy','false');fillSuggestions($('#network-search').value);announce('Production supply chain');
  }catch(error){console.error(error);announce('The Sankey could not load. Material records remain available.');await setSankey(false,{updateURL});}
}
function selectSankeyLink(id){return selectEntity(id);}
function flowSourceMarkup(ids=[]){
  const sources=[...new Set(ids)].map(id=>state.flowData?.sources?.[id]).filter(source=>source?.url&&/^https?:\/\//.test(source.url));
  return sources.length?`<ul class="sankey-record-sources">${sources.map(source=>`<li><a href="${e(source.url)}" target="_blank" rel="noopener noreferrer">${e(source.title||new URL(source.url).hostname)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>`:'';
}
function flowConnectionsMarkup(node){
  if(!state.sankey||!state.flowData)return '';
  const record=flowNode(state.selectedFlowId||node.id);if(!record)return '';
  const visible=new Set(flowView?.getState().visibleLinkIds||[]);
  const links=state.flowData.links.filter(link=>(link.source===record.id||link.target===record.id)&&visible.has(link.id));
  if(!links.length)return '';
  return `<ul class="sankey-record-connections">${links.map(link=>{const upstream=link.target===record.id,other=flowNode(upstream?link.source:link.target);return `<li><button type="button" data-sankey-link="${e(link.id)}"><span>${upstream?'←':'→'} ${e(other?.label||'Connection')}</span><small>${e(flowType(link))}</small></button></li>`;}).join('')}</ul>`;
}
function flowType(link){return link.relationshipStatus||({producer:'Producer record',process:'Process dependency',verified:'Documented relationship',candidate:'Company example'}[link.type])||link.type;}
function flowRecordMarkup(node){
  const record=node.record,link=node.type==='sankey-link';
  const stage=state.flowData.stages?.find((s,i)=>(s.id??s.index??i)===record.stage);
  const type=link?flowType(record):(record.candidate?'Company example':stage?.label||stage?.name||record.type||'Production');
  const targets=link?[flowNode(record.source),flowNode(record.target)].filter(Boolean):[];
  const credits = !link && usesInputPhoto(record)
    ? '<a class="sankey-teardown-link" href="../sources/#material-photographs">Photo credits</a>' : '';
  return `<div class="entity-heading"><h2 id="${narrow.matches?'drawer-entity-title':'entity-title'}">${e(node.label)}</h2><button type="button" class="entity-close" data-close-entity aria-label="Close details"><span data-icon="x"></span></button></div><p class="entity-kind" data-relationship-type="${e(link?record.type:record.type||'process')}">${e(type)}</p>${node.description?`<p class="entity-description">${e(node.description)}</p>`:''}${targets.length?relationsMarkup(targets):''}${flowConnectionsMarkup(node)}${flowSourceMarkup(record.sourceIds)}${credits}${record.part2Id?`<a class="sankey-teardown-link" href="../research/part-2/">Open teardown ↗</a>`:''}`;
}
function setLayers(value, { animate = true } = {}) {
  const split = Number(value) > 0;
  const button = $('#world-layers');
  hidePreview();
  state.layerSeparation = split ? 1 : 0;
  button.setAttribute('aria-pressed', String(split));
  button.querySelector('.layer-action').textContent = split ? 'Join layers' : 'Split layers';
  state.view?.setLayerSeparation(state.layerSeparation, { animate: animate && !reduced.matches });
  announce(split ? 'Materials, producers and sites in separate rows' : 'Materials, producers and sites grouped together');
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
  if(isFlowRecord(node)){reposition();return;}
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
  detailHost.innerHTML=`${chartMarkup}${ownership}${locationMarkup}${flowConnectionsMarkup(node)}${imageCreditMarkup(node)}`;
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
  const hadSelection=!!state.selected;++state.token;clearTimeout(hoverTimer);state.selected=null;state.selectedFlowId=null;state.hover=null;popup.active=false;drawer.open=false;removeLeader();mapView?.destroy();mapView=null;productionChart?.destroy();productionChart=null;
  state.view?.setFocus(null,{animate:false});state.view?.setHover(null);if(restore&&state.restore)state.view?.restoreCamera(state.restore);state.restore=null;
  updateContext();flowView?.setSelection(null);
  if(updateURL)writeURL(null);if(hadSelection&&state.trigger?.isConnected)state.trigger.focus({preventScroll:true});
}
function selectFamily(id,{animate=true,updateURL=true}={}){
  closeEntity({restore:false,updateURL:false});state.family=id||null;state.material=null;state.year=null;
  document.querySelectorAll('[data-family]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.family===(id||''))));$('#family-select').value=id||'';
  state.view?.setFamily(state.family,{animate:animate&&!reduced.matches});if(updateURL)writeURL(null);
  if(state.sankey)flowView?.setFamily(state.family);
}
function reset(){if(state.sankey){state.includeCandidates=false;selectFamily(null);$('#network-search').value='';fillSuggestions('');flowView?.reset();flowView?.setSearch('');flowView?.setCandidates(false);announce('Production supply chain overview');return;}setLayers(0,{animate:false});selectFamily(null);$('#network-search').value='';fillSuggestions('');state.view?.reset({animate:!reduced.matches});announce('Supply chain overview');}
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
      onSelect: id => { if (state.view) selectEntity(id); },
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
  // The scene can load its specimen textures while the record evidence downloads.
  // Publish the interactive world only once its first selection can show full details.
  const world = prepareWorld();
  try {
    [state.view, state.evidence] = await Promise.all([world, json('./data/world-materials.json')]);
  } catch (error) {
    world.then(view => view?.destroy(), () => {});
    throw error;
  }
  const network = state.network;
  if (state.view) {
    $('#atlas').dataset.worldReady = 'true';
    $('#world-poster').hidden = true;
  }
  document.addEventListener('click',event=>{const target=event.target.closest('[data-entity],[data-close-entity],[data-family],[data-retry-detail],[data-sankey-link]');if(!target)return;
    if(target.hasAttribute('data-sankey-link'))return selectSankeyLink(target.dataset.sankeyLink);
    if(target.hasAttribute('data-close-entity'))return closeEntity();if(target.hasAttribute('data-family'))return selectFamily(target.dataset.family);if(target.hasAttribute('data-retry-detail'))return selectEntity(state.selected,{animate:false});selectEntity(target.dataset.entity);
  });
  bindSearch();
  $('#family-select').addEventListener('change',event=>selectFamily(event.target.value));$('#zoom-in').addEventListener('click',()=>state.sankey?flowView?.zoomIn():state.view?.zoomIn());$('#zoom-out').addEventListener('click',()=>state.sankey?flowView?.zoomOut():state.view?.zoomOut());$('#network-reset').addEventListener('click',reset);
  $('#world-layers').addEventListener('click',()=>setLayers(state.layerSeparation?0:1));
  $('#world-sankey').addEventListener('click',()=>setSankey(!state.sankey));
  popup.addEventListener('wa-reposition',()=>leader?.position());
  drawer.addEventListener('wa-after-hide',()=>{if(narrow.matches&&state.selected)closeEntity();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();state.selected?closeEntity():hidePreview();}});
  narrow.addEventListener('change',()=>{if(state.selected)selectEntity(state.selectedFlowId||state.selected,{animate:false,updateURL:false});else hidePreview();});window.addEventListener('resize',reposition);
  window.addEventListener('pagehide',()=>{state.view?.destroy();mapView?.destroy();flowView?.destroy();productionChart?.destroy();removeLeader();},{once:true});
  async function readURL(){
    syncSkipLink();
    const params=new URL(location.href).searchParams,wantsSankey=params.get('view')==='sankey';
    if(wantsSankey!==state.sankey)await setSankey(wantsSankey,{updateURL:false});
    if(wantsSankey){state.includeCandidates=params.get('examples')==='1';flowView?.setCandidates(state.includeCandidates);}
    const family=params.get('family')||null;if(family!==state.family)selectFamily(family,{animate:false,updateURL:false});
    state.material=params.get('material');state.year=params.get('year');
    const id=params.get('node')||params.get('link')||params.get('company')||params.get('location')||params.get('material');
    if(id)await selectEntity(id,{animate:false,updateURL:false});else closeEntity({updateURL:false});
  }
  window.addEventListener('popstate',readURL);await readURL();
  document.documentElement.dataset.atlasReady='true';
  window.__supplyAtlas={selectEntity,selectFamily,reset,setLayers,setSankey,selectSankeyLink,get state(){return{selected:state.selected,family:state.family,hover:state.hover,sankey:state.sankey,sankeyLink:nodeById(state.selected)?.type==='sankey-link'?state.selected:null,flow:flowView?.getState(),layerSeparation:state.layerSeparation,view:state.view?.getState(),nodeCount:network.nodes.length,edgeCount:network.edges.length};},point:entityPoint,network,get flowData(){return state.flowData;}};
}
boot().catch(error=>{console.error(error);$('#network-fallback').hidden=false;announce('The interactive atlas could not load. The research records remain available below.');});
