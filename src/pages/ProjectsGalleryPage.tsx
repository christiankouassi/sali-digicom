import React, { useEffect } from 'react';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioProjects';
import { ProjectArt } from '../components/ProjectArt';
import Logo from '../components/Logo';

export function ProjectsGalleryPage({ onOpenProject, onNavigateWithCurtain }: {
  onOpenProject:(p:PortfolioProject)=>void;
  onNavigateWithCurtain:(path:string)=>void;
}) {
  useEffect(()=>{document.title='Nos réalisations | SALI DigiCom'},[]);
  return <main className="pf-page pf-index">
    <header className="pf-nav">
      <button onClick={()=>onNavigateWithCurtain('/')}><Logo className="pf-logo" /></button>
      <button className="dc-pill-btn" onClick={()=>onNavigateWithCurtain('/')}><ArrowLeft size={18}/> Accueil</button>
    </header>
    <div className="pf-wrap">
      <h1>Nos réalisations<span>.</span></h1>
      <div className="pf-cards">
        {PORTFOLIO_PROJECTS.map(p=>
          <button className="pf-tile" key={p.id} onClick={()=>onOpenProject(p)}>
            <ProjectArt project={p}/>
            <span className="pf-meta">{p.categoryLabel}</span>
            <strong>{p.title}<ArrowUpRight/></strong>
          </button>
        )}
      </div>
    </div>
  </main>;
}
