import React, {useEffect} from 'react';
import { ProjectArt } from '../components/ProjectArt';
import { MagneticCta } from '../components/MotionPrimitives';
import { getProjectBySlug } from '../data/portfolioProjects';
import { useRouter } from '../utils/router';
import Logo from '../components/Logo';

export function PopCardServicePage(){
  const {navigate}=useRouter();
  const project=getProjectBySlug('popcard')!;
  useEffect(()=>{document.title='Pop Card · Carte de visite digitale | SALI DigiCom'},[]);
  return <main className="pf-page">
    <header className="pf-nav">
      <button onClick={()=>navigate('/')}><Logo className="pf-logo"/></button>
      <a className="dc-pill-btn" href="https://sali-popcard.netlify.app/connexion">Mon espace</a>
    </header>
    <section className="pf-hero">
      <ProjectArt project={project} wide/>
      <div className="pf-heading pf-wrap"><div className="pf-meta">Savoir-faire · Carte de visite digitale</div><h1>Pop Card<span>.</span></h1></div>
    </section>
    <div className="pf-wrap">
      <div className="pf-intro">
        <p>Une rencontre, un scan. Votre interlocuteur retrouve votre profil, peut vous appeler et enregistrer votre contact sans installer d’application.</p>
        <a className="dc-pill-btn" href="https://sali-popcard.netlify.app/inscription">Créer ma Pop Card</a>
      </div>
      <section className="pf-images pf-count-3" data-project="popcard" aria-label="Exemples de Pop Cards">
        {project.gallery.map(item=><button key={item.src} className="pf-img" onClick={()=>navigate('/projet/popcard')}>
          <span><img src={item.src} alt={item.caption}/></span>
        </button>)}
      </section>
      <section className="pf-study">
        <div><div className="pf-meta">La carte et son profil</div>
          <h2>Vos coordonnées évoluent. Votre carte reste.</h2>
          <p>Votre carte physique renvoie vers un profil mobile aux couleurs de votre entreprise. En cas de changement de poste ou de numéro, mettez à jour votre profil depuis votre espace et conservez la même carte.</p>
        </div>
        <MagneticCta label="Voir les réalisations" onClick={()=>navigate('/projet/popcard')}/>
      </section>
      <button className="dc-pill-btn" onClick={()=>{navigate('/');requestAnimationFrame(()=>document.getElementById('expertises')?.scrollIntoView({behavior:'instant'}))}}>Tous nos savoir-faire</button>
    </div>
  </main>
}
