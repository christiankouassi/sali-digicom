import { MagneticCta } from '../components/MotionPrimitives';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import Logo from '../components/Logo';
import { ProjectArt } from '../components/ProjectArt';
import { getProjectBySlug, getNextProject } from '../data/portfolioProjects';
import { useRouter } from '../utils/router';

export function ProjectCaseStudyPage({slug,onNavigateWithCurtain:go}:{
  slug:string; onNavigateWithCurtain:(path:string)=>void;
}) {
  const {navigate}=useRouter();
  const p=getProjectBySlug(slug);
  const next=getNextProject(slug);
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState(0);
  useEffect(()=>{
    document.title=(p?.title || 'Projet introuvable')+' | SALI DigiCom';
    return ()=>{document.body.style.overflow=''};
  },[p]);
  if(!p) return <main className="pf-page pf-wrap"><h1>Projet introuvable</h1>
    <button onClick={()=>navigate('/projets')}>Toutes les réalisations</button></main>;
  const slide=(step:number)=>setIndex(i=>(i+p.gallery.length+step)%p.gallery.length);
  const item=p.gallery[index] || p.gallery[0];
  const from=history.state?.portfolioOrigin;
  const cta=p.id==='popcard'?'/services/popcard':p.category==='web'?'/creation-de-site-web':'/community-management';
  return <main className="pf-page" key={slug}>
    <header className="pf-nav">
      <button onClick={()=>go('/')}><Logo className="pf-logo" /></button>
      <button className="dc-pill-btn" onClick={()=>from?history.back():navigate('/projets')}><ArrowLeft size={18}/>
        {from && from!=='/projets' && from!=='/realisations'?'Retour':'Toutes les réalisations'}</button>
    </header>
    <section className="pf-hero">
      <ProjectArt wide project={p}/>
      <div className="pf-wrap pf-heading">
        <div className="pf-meta">{p.categoryLabel}</div>
        <h1 tabIndex={-1}>{p.title}<span>.</span></h1>
      </div>
    </section>
    <div className="pf-wrap">
      <div className="pf-intro">
        <p>{p.ourIntervention}</p>
        <div className="pf-actions">
          {p.liveUrl && <a className="dc-pill-btn" href={p.liveUrl} rel="noopener noreferrer" target="_blank">Visiter le site <ArrowUpRight size={19}/></a>}
          {p.id==='cap-assur' && <a className="dc-pill-btn" href="https://www.instagram.com/p/DhQuIRYFqlC/" target="_blank" rel="noopener noreferrer">Voir la publication <ArrowUpRight size={19}/></a>}
          {p.id==='popcard' && <a className="dc-pill-btn" href="https://capassur.netlify.app/" target="_blank" rel="noopener noreferrer">Voir la carte CAP’ASSUR</a>}
          {p.id==='cap-assur' && <button className="dc-pill-btn" onClick={()=>navigate('/projet/popcard',{replace:true})}>Découvrir la Pop Card</button>}
        </div>
      </div>
      <section id="images" className={'pf-images pf-count-'+p.gallery.length} data-project={p.id} aria-label="Visuels du projet">
        {p.gallery.map((entry,i)=>
          <button key={entry.src} className={'pf-img pf-'+entry.type} onClick={()=>{
            setIndex(i); dialog.current?.showModal(); document.body.style.overflow='hidden';
          }}>
            <span><img alt={entry.caption} loading="lazy" src={entry.src}/><Maximize2 size={18}/></span>
            <small aria-hidden="true">{entry.caption}</small>
          </button>
        )}
      </section>
      <section className="pf-study">
        <div>
          <div className="pf-meta">Le parti pris</div>
          <h2>{p.study.title}</h2>
          <p>{p.study.body}</p>
        </div>
        <MagneticCta label={p.id==='popcard'?'Découvrir Pop Card':'Parlons de votre projet'} onClick={()=>go(cta)}/>
      </section>
      <button className="pf-next" onClick={()=>navigate('/projet/'+next.slug,{replace:true})}>
        <ProjectArt project={next}/>
        <span><span className="pf-meta">Projet suivant</span><strong>{next.title}</strong></span>
        <ArrowRight/>
      </button>
      <button className="pf-back dc-pill-btn" onClick={()=>navigate('/projets')}><ArrowLeft size={18}/> Toutes les réalisations</button>
    </div>
    <dialog className="pf-dialog" aria-label="Galerie du projet" ref={dialog}
      onClose={()=>{document.body.style.overflow=''}} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)}}>
      <button className="pf-close" aria-label="Fermer" onClick={()=>dialog.current?.close()}><X/></button>
      <img src={item.src} alt={item.caption}/>
      <div aria-live="polite"><button aria-label="Image précédente" onClick={()=>slide(-1)}><ArrowLeft/></button>
        <span>{index+1} / {p.gallery.length} · {item.caption}</span>
        <button aria-label="Image suivante" onClick={()=>slide(1)}><ArrowRight/></button></div>
    </dialog>
  </main>;
}
