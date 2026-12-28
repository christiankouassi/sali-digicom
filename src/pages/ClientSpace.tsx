import React,{useEffect} from 'react';
import Logo from '../components/Logo';
import {switchLanguage,tr} from '../locale';
import {ArrowLeft,ArrowUpRight} from 'lucide-react';

const root='https://sali-popcard.netlify.app';
const actions=[
 ['/app/cards',tr('Mes cartes et brouillons','My cards and drafts')],
 ['/app/orders',tr('Suivre mes commandes','Track my orders')],
 ['/app/profile',tr('Profil et facturation','Profile and billing')],
 ['/app/help',tr('Aide Pop Card','Pop Card support')]
];
export function ClientSpace(){
 useEffect(()=>{document.title=tr('Mon espace','Client area')+' | SALI DigiCom'},[]);
 return <main className="pf-page offer">
   <header className="pf-nav">
     <a href="/"><Logo className="pf-logo"/></a>
     <button className="inner-lang" onClick={switchLanguage}>{tr('EN','FR')}</button>
     <a className="dc-pill-btn" href="/"><ArrowLeft size={16}/>{tr('Accueil','Home')}</a>
   </header>
   <section className="pf-wrap offer-hero">
    <div><h1>{tr('Mon espace','Client area')}<span>.</span></h1>
      <p>{tr('Connectez-vous à Pop Card pour retrouver vos cartes, vos brouillons et le suivi de vos commandes.','Sign in to Pop Card to manage your cards, drafts and orders.')}</p>
      <a href={root+'/connexion'} className="project-link">{tr('Se connecter à Pop Card','Sign in to Pop Card')} <ArrowUpRight/></a>
    </div>
    <div className="dc-choices-list">
      {actions.map(([path,label])=><a className="dc-choice-btn" href={root+path} key={path}><span className="dc-choice-diamond"/>{label}<ArrowUpRight size={19}/></a>)}
    </div>
   </section>
   <section className="pf-wrap offer-list">
    <h2>{tr('Mes autres prestations','My other services')}</h2>
    <div><p>{tr('Pour faire le point sur votre site, votre identité visuelle, vos réseaux sociaux ou votre automatisation, indiquez le nom du projet dans votre message.','For updates about your website, branding, social media or automation work, include the project name in your message.')}</p>
    <a className="project-link" href="mailto:contact@sali-digicom.com?subject=Suivi%20de%20projet">{tr('Contacter mon équipe','Contact my team')} <ArrowUpRight/></a></div>
   </section>
 </main>
}
