import React,{useEffect,useRef} from 'react';
import {tr} from '../locale';

// Equirectangular day and night maps from Three.js examples/textures/planets.
// Inverse-project the visible hemisphere once, then advance longitude, keeping
// the sun, atmosphere and tilted axis stationary. Works without WebGL on phones.
export function Earth(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
   const node=canvas.current!,ctx=node.getContext('2d');
   if(!ctx)return;
   let live=true,visible=false,frame=0,elapsed=0,previous=0;
   const still=matchMedia('(prefers-reduced-motion: reduce)');
   async function texture(path:string){
     const img=new Image(); img.src='/media/'+path;
     await img.decode();
     const surface=document.createElement('canvas');
     surface.width=2048;surface.height=1024;
     const paint=surface.getContext('2d')!;
     paint.drawImage(img,0,0,2048,1024);
     return paint.getImageData(0,0,2048,1024).data;
   }
   const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()});
   let render=()=>{};
   function resume(){
     cancelAnimationFrame(frame);previous=0;
     if(live&&visible&&!document.hidden)render();
   }
   Promise.all([texture('earth_atmos_2048.jpg'),texture('earth_lights_2048.png')]).then(([day,night])=>{
     if(!live)return;
     const size=Math.min(800,Math.max(384,Math.round(node.clientWidth*devicePixelRatio)));
     node.width=node.height=size;
     const pixels=ctx.createImageData(size,size),out=pixels.data;
     const index=new Int32Array(size*size),locations=new Int32Array(index.length);
     const sun=new Float32Array(index.length),rim=new Float32Array(index.length);
     let count=0;
     for(let j=0;j<size;j++)for(let i=0;i<size;i++){
       const x=(i+.5-size/2)/(.445*size),y=(size/2-j-.5)/(.445*size);
       const r=x*x+y*y;if(r>1)continue;
       const z=Math.sqrt(1-r),t=.98*y+.199*x;
       const lon=Math.atan2(.98*x-.199*y,.94*z-.341*t);
       const lat=Math.asin(Math.min(1,.94*t+.341*z));
       locations[count]=4*(j*size+i);
       index[count]=Math.floor((.5-lat/Math.PI)*1024)*2048+Math.floor((.5+lon/(2*Math.PI))*2048);
       const light=Math.max(0,Math.min(1,(-.74*x+.5*y+.37*z+.12)*1.6));
       sun[count]=Math.sqrt(light);
       rim[count]=(1-z)**3;
       count++;
     }
     const draw=(now:number)=>{
       if(!live)return;
       if(!still.matches)frame=requestAnimationFrame(draw);
       if(previous&&now-previous<39)return;
       if(previous)elapsed+=Math.min(now-previous,120);
       previous=now;
       const shift=Math.floor(65+elapsed*2048/76000)%2048;
       for(let k=0;k<count;k++){
         const v=index[k],a=4*((v&~2047)+((v+shift)&2047)),b=locations[k];
         const s=sun[k],d=1-s,h=rim[k];
         out[b]=5+day[a]*s*.95+night[a]*d*1.25+h*110;
         out[b+1]=17+day[a+1]*s*1.15+night[a+1]*d*1.1+h*184;
         out[b+2]=34+day[a+2]*s*1.35+night[a+2]*d+h*209;
         out[b+3]=255;
       }
       ctx.putImageData(pixels,0,0);
       node.style.background='none';
     };
     render=()=>draw(performance.now());
     observer.observe(node);
     document.addEventListener('visibilitychange',resume);
     still.addEventListener('change',resume);
   }).catch(()=>{/* CSS shows the original globe when either map is unavailable. */});
   return ()=>{live=false;cancelAnimationFrame(frame);observer.disconnect();document.removeEventListener('visibilitychange',resume);still.removeEventListener('change',resume)};
 },[]);
 return <canvas className="earth" ref={canvas} role="img" aria-label={tr('La Terre vue de l’espace','Earth from space')}/>;
}
