import {ServiceBrief} from '../components/ServiceBrief';
import {ProjectTunnel} from '../components/ProjectTunnel';
import {switchLanguage} from '../locale';
import {tr, en} from '../locale';
import {ArrowUpRight} from 'lucide-react';
import React, {useEffect} from 'react';
import { ProjectArt } from '../components/ProjectArt';
import { MagneticCta } from '../components/MotionPrimitives';
import { getProjectBySlug } from '../data/portfolioProjects';
import { useRouter } from '../utils/router';
import Logo from '../components/Logo';

export function PopCardServicePage(){
  const {navigate}=useRouter();
  const project=getProjectBySlug('popcard')!;
  useEffect(()=>{document.title=en?'Pop Card · Digital business card | SALI DigiCom':'Pop Card · Carte de visite digitale | SALI DigiCom'},[]);
  return <main className="pf-page offer pop-offer">
    <header className="pf-nav">
      <button onClick={()=>navigate('/')}><Logo className="pf-logo"/></button>
      <button type="button" className="inner-lang" onClick={switchLanguage} aria-label={tr('Switch to English','Passer au français')}>{tr('EN','FR')}</button>
      <a className="dc-pill-btn" href="/mon-espace">{tr("Mon espace","My account")}</a>
    </header>
    <section className="pf-wrap offer-hero">
      <div><div className="pf-meta">{tr('Carte de visite digitale','Digital business card')}</div>
       <h1>Pop Card<span>.</span></h1>
       <p>{tr("Une rencontre, un scan. Votre interlocuteur retrouve votre profil, peut vous appeler et enregistrer votre contact sans installer d’application.","One meeting, one scan. People can view your profile, call you and save your details without installing an app.")}</p>
       <a className="project-link" href="https://sali-popcard.netlify.app/inscription">{tr("Créer ma Pop Card","Create my Pop Card")}<ArrowUpRight/></a>
      </div>
      <img className="offer-photo full-screen" src="/portfolio/popcard/digicom.png" alt="SALI DigiCom · Pop Card"/>
    </section>
    <div className="pf-wrap">
      <section className="offer-list">
        <h2>{tr('De la création au partage','From design to sharing')}</h2>
        <div>{[
          [tr('Personnalisez votre carte','Design your card'),tr('Choisissez le modèle, les couleurs et les polices. Importez votre logo et contrôlez le recto et le verso avant de commander.','Choose a template, colours and fonts. Upload your logo and check both sides before you order.')],
          [tr('Composez votre profil','Build your profile'),tr('Sélectionnez les coordonnées et les liens à afficher. Vérifiez sur mobile ce que vos contacts verront après le scan.','Choose which contact details and links to show. Preview what people will see on their phones after scanning.')],
          [tr('Suivez votre commande','Track your order'),tr('Retrouvez vos brouillons, vos cartes et le suivi de livraison dans votre espace Pop Card.','Find drafts, cards and delivery updates in your Pop Card account.')]
        ].map(([title,desc],i)=><article key={title}><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
      </section>
      <section className="pf-images pf-count-3" data-project="popcard" aria-label={tr("Exemples de Pop Cards","Pop Card examples")}>
        {project.gallery.map(item=><button key={item.src} className="pf-img" onClick={()=>navigate('/projet/popcard')}>
          <span><img src={item.src} alt={item.caption}/></span>
        </button>)}
      </section>
      <section className="pf-study">
        <div><div className="pf-meta">{tr("La carte et son profil","Your card and profile")}</div>
          <h2>{tr("Vos coordonnées évoluent. Votre carte reste.","New details. Same card.")}</h2>
          <p>{tr("Votre carte physique renvoie vers un profil mobile aux couleurs de votre entreprise. En cas de changement de poste ou de numéro, mettez à jour votre profil depuis votre espace et conservez la même carte.","Your physical card opens a mobile profile that matches your brand. If you change jobs or phone numbers, update your profile from your account and keep your card.")}</p>
        </div>
        <MagneticCta label={tr("Voir les réalisations","View our work")} onClick={()=>navigate('/projet/popcard')}/>
      </section>
    </div>
    <ProjectTunnel projects={[project]} open={()=>navigate('/projet/popcard')} all={()=>navigate('/projets')}/>
    <ServiceBrief slug="popcard" name="Pop Card"/>
    <div className="pf-wrap">
      <button className="dc-pill-btn" onClick={()=>{navigate('/');requestAnimationFrame(()=>document.getElementById('expertises')?.scrollIntoView({behavior:'instant'}))}}>{tr("Tous nos savoir-faire","All services")}</button>
    </div>
  </main>
}
