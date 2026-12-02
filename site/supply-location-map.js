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
