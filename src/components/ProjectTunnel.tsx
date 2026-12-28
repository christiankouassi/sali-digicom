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
   let previous=-1;
   return subscribeMotion(s=>{
     if(s.reducedMotion)return;
     const rect=root.getBoundingClientRect();
     if(rect.top>s.vh || rect.bottom<0)return;
     const wide=s.vw>=1024;
     const progress=unit((-rect.top-(wide?s.rawY-s.smoothY:0))/Math.max(1,rect.height-s.vh));
     const camera=-150+progress*depth;
     cards.forEach((el,i)=>{
       const z=camera-i*750, side=i%2?1:-1;
       const x=wide?side*s.vw*.23-s.normX*14:side*s.vw*(.055+.42*unit(-z/750));
       const y=wide?-z*.12+10+s.normY*10:s.vh*.014-z*.026;
       const alpha=wide?Math.min(unit((z+2100)/1550),unit((600-z)/360)):Math.min(unit((z+1220)/980),unit((430-z)/360));
       el.style.opacity=alpha.toFixed(3);
       el.tabIndex=alpha>.32?0:-1;
       el.style.pointerEvents=alpha>.32?'auto':'none';
       if(alpha<=.32 && hover.current===i)hover.current=null;
       if(!alpha)return;
       el.style.transform='translate3d(calc(-50% + '+x.toFixed(1)+'px),calc(-50% + '+y.toFixed(1)+'px),'+z.toFixed(1)+'px) rotateX('+Math.max(-8,Math.min(8,s.velocity*.075)).toFixed(2)+'deg) rotateY('+(-4.5*side)+'deg)';
     });
     const next=camera>last*750+(wide?475:370)?last+1:(wide?hover.current:null)??Math.min(last,Math.round((camera+60)/750));
     if(next!==previous){set(next);previous=next}
   });
 },[depth,last]);
 const current=projects[active];
 const label=current?tr('Voir le projet','View project'):all?tr('Tous les projets','All projects'):tr('Revoir','Replay');
 return <section id="poles" className="dc-tunnel-section project-tunnel" ref={track} style={{'--travel':(100+projects.length*88)+'svh'} as React.CSSProperties} aria-label={tr('Nos réalisations','Our work')}>
   <div className="dc-tunnel-sticky">
    <div className="dc-tunnel-stage">
    {projects.map((p,i)=><button className="dc-tunnel-plate" key={p.slug} aria-label={p.title} onMouseEnter={()=>hover.current=i} onMouseLeave={()=>hover.current=null} onClick={()=>open(p)}>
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
