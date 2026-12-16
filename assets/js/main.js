'use strict';
const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu-button');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('open',open)}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-shell'))setMenu(false)});
const navLinks=[...nav.querySelectorAll('a')];
const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
let scheduled=false;
function updateNav(){scheduled=false;let active=sections[0];const offset=window.innerHeight*.32;for(const section of sections){if(section.getBoundingClientRect().top<=offset)active=section}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-10)active=sections.at(-1);navLinks.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateNav)}},{passive:true});window.addEventListener('resize',updateNav);updateNav();
const filters=[...document.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;projects.forEach(p=>{p.hidden=filter!=='all'&&filter!==p.dataset.category;if(!p.hidden)count++});document.querySelector('#filter-status').textContent=`Showing ${count} project${count===1?'':'s'}.`}));
let opener;
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{const dialog=document.getElementById('dialog-'+button.dataset.dialog);opener=button;dialog.showModal();document.body.classList.add('no-scroll')}));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});dialog.addEventListener('close',()=>{document.body.classList.remove('no-scroll');opener?.focus()})});
const copy=document.querySelector('.copy-button');
copy.addEventListener('click',async()=>{const status=document.querySelector('.copy-status');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(copy.dataset.copy)}else{const field=document.createElement('textarea');field.value=copy.dataset.copy;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();copy.focus();if(!ok)throw Error('copy unavailable')}status.textContent='Email copied to clipboard.'}catch{status.textContent='Copy unavailable. Select the email address above.'}});

const refractionTargets=[...document.querySelectorAll([
  '.nav-shell',
  '.menu-button',
  '.availability',
  '.social',
  '.float-chip',
  '.portrait-shell',
  '.metric-arrow',
  '.filters',
  '.detail',
  '.hero-actions .button:not(.primary)',
  '.project-links .button',
  '.project-dialog',
  '.copy-button',
  '.contact-socials .button'
].join(','))];
const reducedTransparency=window.matchMedia('(prefers-reduced-transparency: reduce)');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const mapCache=new Map();
const filterByElement=new WeakMap();
const observedElements=new Set();
let refractionSvg;
let resizeObserver;
let removalObserver;
let filterSequence=0;

function smoothstep(edge0,edge1,value){
  const t=Math.max(0,Math.min(1,(value-edge0)/(edge1-edge0)));
  return t*t*(3-2*t);
}

function roundedRectDistance(x,y,width,height,radius){
  const qx=Math.abs(x-width/2)-(width/2-radius);
  const qy=Math.abs(y-height/2)-(height/2-radius);
  return Math.min(Math.max(qx,qy),0)+Math.hypot(Math.max(qx,0),Math.max(qy,0))-radius;
}

function makeDisplacementMap(width,height,radius,rim,strength,magnify){
  const key=[width,height,radius,rim,strength,magnify].join(':');
  if(mapCache.has(key))return mapCache.get(key);
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  if(!context)throw new Error('Canvas 2D is unavailable for glass refraction.');
  const image=context.createImageData(width,height);
  const pixels=image.data;
  for(let i=0;i<pixels.length;i+=4){pixels[i]=128;pixels[i+1]=128;pixels[i+2]=0;pixels[i+3]=255}
  const scale=rim*1.2;
  const maxDisplacement=Math.min(rim*.4*strength*magnify,scale*.48);
  for(let y=0;y<height;y++){
    for(let x=0;x<width;x++){
      const signedDistance=roundedRectDistance(x+.5,y+.5,width,height,radius);
      if(signedDistance>0)continue;
      const qx=Math.abs(x+.5-width/2)-(width/2-radius);
      const qy=Math.abs(y+.5-height/2)-(height/2-radius);
      let normalX=0;
      let normalY=0;
      if(qx>0||qy>0){
        const outsideLength=Math.hypot(Math.max(qx,0),Math.max(qy,0))||1;
        normalX=Math.sign(x+.5-width/2)*Math.max(qx,0)/outsideLength;
        normalY=Math.sign(y+.5-height/2)*Math.max(qy,0)/outsideLength;
      }else if(qx>qy){
        normalX=Math.sign(x+.5-width/2);
      }else{
        normalY=Math.sign(y+.5-height/2);
      }
      const edgeStrength=1-smoothstep(0,rim,-signedDistance);
      const offset=maxDisplacement*edgeStrength;
      const index=(y*width+x)*4;
      pixels[index]=Math.max(0,Math.min(255,128-normalX*offset*255/scale));
      pixels[index+1]=Math.max(0,Math.min(255,128-normalY*offset*255/scale));
    }
  }
  context.putImageData(image,0,0);
  const mapUrl=canvas.toDataURL('image/png');
  mapCache.set(key,mapUrl);
  if(mapCache.size>18)mapCache.delete(mapCache.keys().next().value);
  return mapUrl;
}

function getRefractionSvg(){
  if(refractionSvg)return refractionSvg;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('width','0');
  svg.setAttribute('height','0');
  svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  document.body.append(svg);
  refractionSvg=svg;
  return svg;
}

function removeFilter(element){
  const filter=filterByElement.get(element);
  if(filter)filter.remove();
  filterByElement.delete(element);
  element.style.removeProperty('--refract-filter');
  element.removeAttribute('data-refract-ready');
  if(resizeObserver)resizeObserver.unobserve(element);
  observedElements.delete(element);
}

function updateRefraction(element){
  if(!element.isConnected||reducedTransparency.matches||reducedMotion.matches)return;
  const rect=element.getBoundingClientRect();
  const width=Math.max(1,Math.ceil(rect.width));
  const height=Math.max(1,Math.ceil(rect.height));
  if(width<2||height<2)return;
  const style=getComputedStyle(element);
  const radiusValue=parseFloat(style.borderTopLeftRadius)||0;
  const radius=Math.min(Math.max(radiusValue,0),Math.min(width,height)/2);
  const shortestSide=Math.min(width,height);
  const requestedBezel=parseFloat(element.dataset.refractBezel);
  const rim=Math.max(1,Math.min(
    Number.isFinite(requestedBezel)?requestedBezel:radius*.5,
    20,
    shortestSide*.319
  ));
  const strength=Math.max(0,Math.min(2,parseFloat(element.dataset.refractStrength)||1));
  const magnify=Math.max(.5,Math.min(2,parseFloat(element.dataset.refractMagnify)||1));
  const dispersion=Math.max(0,Math.min(.2,parseFloat(element.dataset.refractDispersion)||0));
  const mapUrl=makeDisplacementMap(width,height,radius,rim,strength,magnify);
  let filter=filterByElement.get(element);
  if(!filter){
    filter=document.createElementNS('http://www.w3.org/2000/svg','filter');
    const filterId=`liquid-glass-${++filterSequence}`;
    filter.id=filterId;
    filter.setAttribute('filterUnits','userSpaceOnUse');
    filter.setAttribute('primitiveUnits','userSpaceOnUse');
    const image=document.createElementNS('http://www.w3.org/2000/svg','feImage');
    image.setAttribute('x','0');
    image.setAttribute('y','0');
    image.setAttribute('width','1');
    image.setAttribute('height','1');
    image.setAttribute('preserveAspectRatio','none');
    image.setAttribute('result','displacement-map');
    const displacement=document.createElementNS('http://www.w3.org/2000/svg','feDisplacementMap');
    displacement.setAttribute('in','SourceGraphic');
    displacement.setAttribute('in2','displacement-map');
    displacement.setAttribute('xChannelSelector','R');
    displacement.setAttribute('yChannelSelector','G');
    displacement.setAttribute('result','refracted-background');
    filter.append(image,displacement);
    getRefractionSvg().append(filter);
    filterByElement.set(element,filter);
    element.style.setProperty('--refract-filter',`url("#${filterId}")`);
  }
  filter.setAttribute('x',String(-rim*1.5));
  filter.setAttribute('y',String(-rim*1.5));
  filter.setAttribute('width',String(width+rim*3));
  filter.setAttribute('height',String(height+rim*3));
  const image=filter.querySelector('feImage');
  image.setAttribute('href',mapUrl);
  image.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',mapUrl);
  image.setAttribute('width',String(width));
  image.setAttribute('height',String(height));
  const displacementScale=rim*1.2;
  filter.querySelector('feDisplacementMap').setAttribute('scale',String(displacementScale));
  if(dispersion>0){
    const colorMaps=[
      {name:'red',factor:1+dispersion,values:'1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'},
      {name:'green',factor:1,values:'0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0'},
      {name:'blue',factor:1-dispersion,values:'0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0'}
    ];
    colorMaps.forEach(channel=>{
      let displacement=filter.querySelector(`[data-channel="${channel.name}"]`);
      let matrix=filter.querySelector(`[data-matrix="${channel.name}"]`);
      if(!displacement){
        displacement=document.createElementNS('http://www.w3.org/2000/svg','feDisplacementMap');
        displacement.dataset.channel=channel.name;
        displacement.setAttribute('in','SourceGraphic');
        displacement.setAttribute('in2','displacement-map');
        displacement.setAttribute('xChannelSelector','R');
        displacement.setAttribute('yChannelSelector','G');
        displacement.setAttribute('result',`${channel.name}-refracted`);
        filter.append(displacement);
      }
      displacement.setAttribute('scale',String(displacementScale*channel.factor));
      if(!matrix){
        matrix=document.createElementNS('http://www.w3.org/2000/svg','feColorMatrix');
        matrix.dataset.matrix=channel.name;
        matrix.setAttribute('in',`${channel.name}-refracted`);
        matrix.setAttribute('type','matrix');
        matrix.setAttribute('result',`${channel.name}-only`);
        matrix.setAttribute('values',channel.values);
        filter.append(matrix);
      }
    });
    if(!filter.querySelector('[data-dispersion-merge="rg"]')){
      const mergeRg=document.createElementNS('http://www.w3.org/2000/svg','feComposite');
      mergeRg.dataset.dispersionMerge='rg';
      mergeRg.setAttribute('in','red-only');
      mergeRg.setAttribute('in2','green-only');
      mergeRg.setAttribute('operator','arithmetic');
      mergeRg.setAttribute('k2','1');
      mergeRg.setAttribute('k3','1');
      mergeRg.setAttribute('result','red-green');
      const mergeBlue=document.createElementNS('http://www.w3.org/2000/svg','feComposite');
      mergeBlue.dataset.dispersionMerge='blue';
      mergeBlue.setAttribute('in','red-green');
      mergeBlue.setAttribute('in2','blue-only');
      mergeBlue.setAttribute('operator','arithmetic');
      mergeBlue.setAttribute('k2','1');
      mergeBlue.setAttribute('k3','1');
      filter.append(mergeRg,mergeBlue);
    }
  }
  element.style.setProperty('--refract-blur',element.dataset.refractBlur||(
    element.dataset.refractKind==='clear'?'.5px':'10px'
  ));
  element.setAttribute('data-refract-ready','true');
}

function enableRefraction(){
  if(reducedTransparency.matches||reducedMotion.matches)return;
  if(!resizeObserver){
    resizeObserver=new ResizeObserver(entries=>{
      entries.forEach(entry=>updateRefraction(entry.target));
    });
  }
  refractionTargets.forEach(element=>{
    element.dataset.refract='true';
    if(element.matches('.float-chip,.portrait-shell'))element.dataset.refractKind='clear';
    if(!observedElements.has(element)){
      observedElements.add(element);
      resizeObserver.observe(element);
    }
    updateRefraction(element);
  });
  if(!removalObserver){
    removalObserver=new MutationObserver(()=>{
      observedElements.forEach(element=>{
        if(!element.isConnected)removeFilter(element);
      });
    });
    removalObserver.observe(document.body,{childList:true,subtree:true});
  }
}

function disableRefraction(){
  observedElements.forEach(element=>{
    removeFilter(element);
    element.dataset.refract='off';
  });
}

if('ResizeObserver'in window&&'MutationObserver'in window){
  refractionTargets.forEach(element=>{
    if(!element.hasAttribute('data-refract'))element.dataset.refract='true';
  });
  if(reducedTransparency.matches||reducedMotion.matches)disableRefraction();
  else enableRefraction();
  reducedTransparency.addEventListener('change',()=>{
    if(reducedTransparency.matches||reducedMotion.matches)disableRefraction();
    else enableRefraction();
  });
  reducedMotion.addEventListener('change',()=>{
    if(reducedTransparency.matches||reducedMotion.matches)disableRefraction();
    else enableRefraction();
  });
}
