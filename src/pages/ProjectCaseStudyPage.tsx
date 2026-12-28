import {switchLanguage} from '../locale';
import {tr, en} from '../locale';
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
    document.title=(p?.title || tr("Projet introuvable","Project not found"))+' | SALI DigiCom';
    return ()=>{document.body.style.overflow=''};
  },[p]);
  if(!p) return <main className="pf-page pf-wrap"><h1>{tr("Projet introuvable","Project not found")}</h1>
    <button onClick={()=>navigate('/projets')}>{tr("Toutes les réalisations","All projects")}</button></main>;
  const slide=(step:number)=>setIndex(i=>(i+p.gallery.length+step)%p.gallery.length);
  const item=p.gallery[index] || p.gallery[0];
  const from=history.state?.portfolioOrigin;
  const cta=p.id==='popcard'?'/services/popcard':p.category==='web'?'/creation-de-site-web':'/community-management';
  return <main className="pf-page" key={slug}>
    <header className="pf-nav">
      <button onClick={()=>go('/')}><Logo className="pf-logo" /></button>
      <button type="button" className="inner-lang" onClick={switchLanguage} aria-label={tr('Switch to English','Passer au français')}>{tr('EN','FR')}</button>
      <button className="dc-pill-btn" onClick={()=>from?history.back():navigate('/projets')}><ArrowLeft size={18}/>
        {from && from!=='/projets' && from!=='/realisations'?tr("Retour","Back"):tr("Toutes les réalisations","All projects")}</button>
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
          {p.liveUrl && <a className="dc-pill-btn" href={p.liveUrl} rel="noopener noreferrer" target="_blank">{tr("Visiter le site","Visit website")} <ArrowUpRight size={19}/></a>}
          {p.id==='cap-assur' && <a className="dc-pill-btn" href="https://www.instagram.com/p/DhQuIRYFqlC/" target="_blank" rel="noopener noreferrer">{tr("Voir la publication","View post")} <ArrowUpRight size={19}/></a>}
          {p.id==='popcard' && <a className="dc-pill-btn" href="https://capassur.netlify.app/" target="_blank" rel="noopener noreferrer">{tr("Voir la carte CAP’ASSUR","View the CAP’ASSUR card")}</a>}
          {p.id==='cap-assur' && <button className="dc-pill-btn" onClick={()=>navigate('/projet/popcard',{replace:true})}>{tr("Découvrir la Pop Card","Explore Pop Card")}</button>}
        </div>
      </div>
      <section id="images" className={'pf-images pf-count-'+p.gallery.length} data-project={p.id} aria-label={tr("Visuels du projet","Project gallery")}>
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
          <div className="pf-meta">{tr("Le parti pris","Design approach")}</div>
          <h2>{p.study.title}</h2>
          <p>{p.study.body}</p>
        </div>
        <MagneticCta label={p.id==='popcard'?tr("Découvrir Pop Card","Explore Pop Card"):tr("Parlons de votre projet","Discuss your project")} onClick={()=>go(cta)}/>
      </section>
      <button className="pf-next" onClick={()=>navigate('/projet/'+next.slug,{replace:true})}>
        <ProjectArt project={next}/>
        <span><span className="pf-meta">{tr("Projet suivant","Next project")}</span><strong>{next.title}</strong></span>
        <ArrowRight/>
      </button>
      <button className="pf-back dc-pill-btn" onClick={()=>navigate('/projets')}><ArrowLeft size={18}/> {tr("Toutes les réalisations","All projects")}</button>
    </div>
    <dialog className="pf-dialog" aria-label={tr("Galerie du projet","Project gallery")} ref={dialog}
      onClose={()=>{document.body.style.overflow=''}} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)}}>
      <button className="pf-close" aria-label={tr("Fermer","Close")} onClick={()=>dialog.current?.close()}><X/></button>
      <img src={item.src} alt={item.caption}/>
      <div aria-live="polite"><button aria-label={tr("Image précédente","Previous image")} onClick={()=>slide(-1)}><ArrowLeft/></button>
        <span>{index+1} / {p.gallery.length} · {item.caption}</span>
        <button aria-label={tr("Image suivante","Next image")} onClick={()=>slide(1)}><ArrowRight/></button></div>
    </dialog>
  </main>;
}
