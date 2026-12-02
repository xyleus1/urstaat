import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

maplibregl.setWorkerUrl(new URL('./assets/maplibre-gl-worker-6.20.0.js', document.baseURI).href);
maplibregl.setWorkerCount(1);

export function createLocationMap(container,locations,{color='#C7CDD0',reducedMotion=false}={}){
  const usable=locations.filter(f=>Number.isFinite(f.longitude)&&Number.isFinite(f.latitude));
  if(!usable.length){container.remove();return{destroy(){}};}
  const features=usable.map(f=>({type:'Feature',geometry:{type:'Point',coordinates:[f.longitude,f.latitude]},properties:{id:f.id,name:f.name,precision:f.precision}}));
  const map=new maplibregl.Map({container,attributionControl:false,interactive:true,scrollZoom:false,dragRotate:false,touchPitch:false,pitchWithRotate:false,renderWorldCopies:false,
    style:{version:8,sources:{land:{type:'geojson',data:new URL('./data/world.json',document.baseURI).href},locations:{type:'geojson',data:{type:'FeatureCollection',features}}},layers:[
      {id:'ground',type:'background',paint:{'background-color':'#101416'}},
      {id:'land',type:'fill',source:'land',paint:{'fill-color':'#222C31','fill-outline-color':'#3B474E'}},
      {id:'locations',type:'circle',source:'locations',paint:{'circle-radius':5,'circle-color':color,'circle-stroke-color':'#101416','circle-stroke-width':2}},
    ]},center:[usable[0].longitude,usable[0].latitude],zoom:2});
  map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'<a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a>'}));
  map.on('load',()=>{map.resize();if(usable.length>1){const bounds=new maplibregl.LngLatBounds();usable.forEach(f=>bounds.extend([f.longitude,f.latitude]));map.fitBounds(bounds,{padding:35,maxZoom:5,duration:reducedMotion?0:350});}else map.jumpTo({center:[usable[0].longitude,usable[0].latitude],zoom:usable[0].precision==='site'?3.5:2.5});container.dataset.mapReady='true';});
  map.on('error',event=>{container.dataset.mapError=event.error?.message||'Geography could not load';});
  const resize=new ResizeObserver(()=>map.resize());resize.observe(container);
  return{destroy(){resize.disconnect();map.remove();}};
}

// MapLibre's GeoJSON, feature-state and fitBounds APIs keep the geographic lens
// on the same published facility IDs as the specimen world. No inferred routes.
export function createWorldMap(container, facilities, {onHover,onSelect,onCamera,reducedMotion=false}={}) {
  const usable = facilities.filter(f=>Number.isFinite(f.longitude)&&Number.isFinite(f.latitude));
  const byId = new Map(usable.map(f=>[f.id,f]));
  const features = usable.map(f=>({type:'Feature',id:f.id,geometry:{type:'Point',coordinates:[f.longitude,f.latitude]},properties:{id:f.id,name:f.name,country:f.country,precision:f.precision}}));
  let selectedIds = [], activeColor = '#4CC9F0', loaded = false, hovered = null;
  const map = new maplibregl.Map({container,attributionControl:false,renderWorldCopies:false,dragRotate:false,touchPitch:false,pitchWithRotate:false,
    center:[30,22],zoom:1.5,minZoom:0.7,maxZoom:12,
    style:{version:8,sources:{land:{type:'geojson',data:new URL('./data/world.json',document.baseURI).href},facilities:{type:'geojson',data:{type:'FeatureCollection',features}}},layers:[
      {id:'ground',type:'background',paint:{'background-color':'#080A0B'}},
      {id:'land',type:'fill',source:'land',paint:{'fill-color':'#151B1F','fill-opacity':1}},
      {id:'borders',type:'line',source:'land',paint:{'line-color':'#3D4C53','line-width':0.6,'line-opacity':0.55}},
      {id:'concentration',type:'fill',source:'land',filter:['==',['get','iso2'],''],paint:{'fill-color':activeColor,'fill-opacity':0.12}},
      {id:'facilities',type:'circle',source:'facilities',paint:{'circle-radius':['interpolate',['linear'],['zoom'],1,4,6,6.5,12,8],'circle-color':activeColor,'circle-opacity':0.85,'circle-stroke-color':'#080A0B','circle-stroke-width':2}},
      {id:'selected-facilities',type:'circle',source:'facilities',filter:['in',['get','id'],['literal',[]]],paint:{'circle-radius':['interpolate',['linear'],['zoom'],1,9,6,12,12,16],'circle-color':activeColor,'circle-opacity':0.08,'circle-stroke-color':activeColor,'circle-stroke-width':1}},
    ]}});
  map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'<a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a>'}));
  const selection = {ids:[],color:activeColor,country:null,fit:false};
  function applySelection() {
    if(!loaded)return;
    selectedIds=selection.ids.filter(id=>byId.has(id));activeColor=selection.color;
    map.setFilter('selected-facilities',['in',['get','id'],['literal',selectedIds]]);
    map.setFilter('concentration',['==',['get','iso2'],selection.country||'']);
    for(const layer of ['facilities','selected-facilities'])map.setPaintProperty(layer,'circle-color',activeColor);
    map.setPaintProperty('selected-facilities','circle-stroke-color',activeColor);
    map.setPaintProperty('concentration','fill-color',activeColor);
    map.setPaintProperty('facilities','circle-opacity',selectedIds.length?['case',['in',['get','id'],['literal',selectedIds]],0.95,0.2]:0.85);
    if(selection.fit&&selectedIds.length){
      const bounds=new maplibregl.LngLatBounds();selectedIds.forEach(id=>{const f=byId.get(id);bounds.extend([f.longitude,f.latitude]);});
      map.fitBounds(bounds,{padding:{top:130,bottom:140,left:80,right:Math.min(420,container.clientWidth*0.28)},maxZoom:selectedIds.length===1?4:3.5,duration:reducedMotion?0:750});
    }
  }
  map.on('load',()=>{loaded=true;map.resize();applySelection();container.dataset.mapReady='true';});
  map.on('error',event=>{container.dataset.mapError=event.error?.message||'Geography could not load';});
  map.on('move',()=>onCamera?.());
  map.on('mousemove','facilities',event=>{
    const id=event.features?.[0]?.properties.id;if(!id||hovered===id)return;hovered=id;
    map.getCanvas().style.cursor='pointer';onHover?.({id,x:event.point.x,y:event.point.y});
  });
  map.on('mouseleave','facilities',()=>{hovered=null;map.getCanvas().style.cursor='';onHover?.(null);});
  map.on('click','facilities',event=>{const id=event.features?.[0]?.properties.id;if(id)onSelect?.(id);});
  const resize=new ResizeObserver(()=>{map.resize();onCamera?.();});resize.observe(container);
  return {
    setSelection(ids=[],{color='#4CC9F0',country=null,fit=true}={}){Object.assign(selection,{ids,color,country,fit});applySelection();},
    getNodePoint(id,locationIds=[]){const f=byId.get(id)||locationIds.map(id=>byId.get(id)).find(Boolean);if(!f)return null;return map.project([f.longitude,f.latitude]);},
    resize(){map.resize();},
    zoomIn(){map.zoomIn({duration:reducedMotion?0:300});},zoomOut(){map.zoomOut({duration:reducedMotion?0:300});},
    reset(){map.easeTo({center:[30,22],zoom:1.5,bearing:0,pitch:0,duration:reducedMotion?0:700});},
    destroy(){resize.disconnect();map.remove();}
  };
}
