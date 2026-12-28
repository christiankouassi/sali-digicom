import {switchLanguage} from '../locale';
import {tr, en} from '../locale';
import React, { useEffect } from 'react';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioProjects';
import {ProjectTunnel} from '../components/ProjectTunnel';
import Logo from '../components/Logo';

export function ProjectsGalleryPage({ onOpenProject, onNavigateWithCurtain }: {
  onOpenProject:(p:PortfolioProject)=>void;
  onNavigateWithCurtain:(path:string)=>void;
}) {
  useEffect(()=>{document.title=en?'Our work | SALI DigiCom':'Nos réalisations | SALI DigiCom'},[]);
  return <main className="pf-page all-work">
    <header className="pf-nav">
      <button onClick={()=>onNavigateWithCurtain('/')}><Logo className="pf-logo" /></button>
      <button type="button" className="inner-lang" onClick={switchLanguage} aria-label={tr('Switch to English','Passer au français')}>{tr('EN','FR')}</button>
      <button className="dc-pill-btn" onClick={()=>onNavigateWithCurtain('/')}><ArrowLeft size={18}/> {tr("Accueil","Home")}</button>
    </header>
    <h1 className="sr-only">{tr('Nos réalisations','Our work')}</h1>
    <ProjectTunnel projects={PORTFOLIO_PROJECTS} open={onOpenProject}/>
  </main>;
}
