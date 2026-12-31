import React,{useRef,useState,useLayoutEffect} from 'react';
import {tr} from '../locale';
import {PortfolioProject} from '../data/portfolioProjects';
import {ProjectArt} from './ProjectArt';
import {MagneticPrismCta,subscribeMotion} from './MotionPrimitives';

const unit=(x:number)=>Math.min(1,Math.max(0,x));
export function ProjectTunnel({projects,open,all}:{projects:PortfolioProject[],open:(p:PortfolioProject)=>void,all?:()=>void}){
 const track=useRef<HTMLElement>(null);
 const hover=useRef<number|null>(null);
 const [active,set]=useState(0);
 const last=projects.length-1;
 const depth=750*last+930;
 useLayoutEffect(()=>{
   const root=track.current!;
   const cards=root.querySelectorAll<HTMLButtonElement>('.dc-tunnel-plate');
   const stage=root.querySelector<HTMLElement>('.dc-tunnel-sticky')!;
   let previous=-1;
   return subscribeMotion(s=>{
     if(s.reducedMotion)return;
     const rect=root.getBoundingClientRect();
     if(rect.top>s.vh || rect.bottom<0)return;
     const portrait=s.vw<960 && s.vw<=s.vh;
     const lag=Math.min(s.vh*.28,Math.max(-s.vh*.28,s.rawY-s.smoothY));
     const progress=unit((-rect.top-lag)/Math.max(1,rect.height-stage.offsetHeight));
     const camera=-150+progress*depth;
     const tilt=Math.max(-3,Math.min(3,s.velocity*.035));
     const fade=(t:number)=>unit(t)**2*(3-2*unit(t));
     cards.forEach((el,i)=>{
       const offset=camera-i*750, side=i%2?1:-1;
       const z=i===last?Math.min(offset,215):offset;
       // Release each side before the next artwork enters that side.
       const alpha=fade((z+945)/340)*fade((555-z)/305);
       el.style.opacity=alpha.toFixed(3);
       el.tabIndex=alpha>.4?0:-1;
       el.style.pointerEvents=alpha>.4?'auto':'none';
       if(alpha<=.4 && hover.current===i)hover.current=null;
       if(!alpha)return;
       // Limit the projected size, compensating for perspective in screen space.
       const t=unit((z+945)/1500);
       const scale=.5+.72*t;
       const distance=1120*(1-1/scale);
       // Same depth, timing and alternating lanes at every width. Stagger
       // the lanes vertically to use the extra height of a portrait screen.
       const x=side*s.vw*(portrait ? .178+.054*t : .169+.111*t)-(portrait?0:s.normX*7);
       const y=s.vh*((portrait ? .025 : .077)-.048*t)+(portrait ? side*s.vh*.075 : s.normY*4);
       el.style.transform='translate3d(calc(-50% + '+(x/scale).toFixed(2)+'px),calc(-50% + '+(y/scale).toFixed(2)+'px),'+distance.toFixed(2)+'px) rotateX('+tilt.toFixed(2)+'deg) rotateY('+(-3*side)+'deg)';
     });
     const next=camera>last*750+425?last+1:(portrait?null:hover.current)??Math.min(last,Math.round(camera/750));
     if(next!==previous){set(next);previous=next}
   });
 },[depth,last]);
 const current=projects[active];
 const label=current?tr('Voir le projet','View project'):all?tr('Tous les projets','All projects'):tr('Revoir','Replay');
 return <section id="poles" className="dc-tunnel-section project-tunnel" ref={track} style={{'--travel':(100+projects.length*88)+'svh'} as React.CSSProperties} aria-label={tr('Nos réalisations','Our work')}>
   <div className="dc-tunnel-sticky">
    <div className="dc-tunnel-stage">
    {projects.map((p,i)=><button className="dc-tunnel-plate" key={p.slug} aria-label={p.title} onPointerEnter={event=>{if(event.pointerType==='mouse')hover.current=i}} onMouseLeave={()=>hover.current=null} onClick={()=>open(p)}>
      <div className="dc-tunnel-single-card"><ProjectArt project={p}/></div>
    </button>)}
    </div>
    <div className="dc-tunnel-bottom-cta">
      <MagneticPrismCta label={label} ariaLabel={current?label+' · '+current.title:label} dashOffset={current?340*(1-(active+1)/projects.length):0} onClick={()=>current?open(current):all?all():track.current?.scrollIntoView({behavior:'instant'})}/>
    </div>
   </div>
   <div className="still-projects pf-wrap">
     <div className="pf-cards">{projects.map(p=><button key={p.id} className="pf-tile" onClick={()=>open(p)}><ProjectArt project={p}/><strong>{p.title}</strong></button>)}</div>
     {all && <button className="dc-pill-btn" onClick={all}>{tr('Tous les projets','All projects')}</button>}
   </div>
 </section>
}
