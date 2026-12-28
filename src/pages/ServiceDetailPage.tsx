import {ServiceBrief} from '../components/ServiceBrief';
import {ProjectTunnel} from '../components/ProjectTunnel';
import {switchLanguage} from '../locale';
import React,{useEffect} from 'react';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {ProjectArt} from '../components/ProjectArt';
import {MagneticCta} from '../components/MotionPrimitives';
import {useRouter} from '../utils/router';
import {SERVICES_CATALOG} from '../data/servicesData';
import {PORTFOLIO_PROJECTS} from '../data/portfolioProjects';
import Logo from '../components/Logo';
import {tr} from '../locale';

const offers:Record<string,{name:string,lead:string,route:string,items:[string,string][]}>={
 web:{
  name:tr('Création de sites web','Website design & development'),
  lead:tr('Un site de conciergerie doit donner envie de visiter un appartement. Un courtier doit pouvoir recevoir une demande de devis. Nous partons de cette action pour dessiner le parcours de vos visiteurs.','A guest wants to explore an apartment. An insurance customer wants a quote. We start with that action and work backwards to design a clear path through your site.'),
  route:'/creation-de-site-web',
  items:[
   [tr('Architecture et contenus','Structure and content'),tr('Nous classons vos offres et organisons la navigation à partir des questions de vos clients.','We organise your products, services and navigation around customer questions.')],
   [tr('Maquettes et prototypes','Design and prototyping'),tr('Testez le parcours sur ordinateur et sur téléphone avant le développement.','Walk through the site on desktop and mobile before development begins.')],
   [tr('Développement et intégrations','Development and integrations'),tr('Site vitrine, boutique ou espace client, nous relions l’interface à vos outils de gestion, de réservation ou de paiement.','We connect your website, store or client portal with booking, payment and management tools.')],
   [tr('Mise en ligne et suivi','Launch and support'),tr('Nous vérifions les formulaires, le référencement et les performances, puis nous vous formons à la mise à jour du site.','We test forms, search visibility and performance, then show you how to maintain the site.')]
  ]},
 branding:{
  name:tr('Identité de marque','Brand identity'),
  lead:tr('Votre marque doit se reconnaître aussi bien sur une carte de visite que sur une enseigne. Nous définissons les éléments qui restent constants et ceux qui s’adaptent à chaque support.','People should recognise your brand on a business card or a storefront. We define what stays constant and what adapts to each format.'),
  route:'/identite-visuelle',
  items:[
   [tr('Direction artistique','Art direction'),tr('Nous comparons plusieurs pistes de couleurs, de formes et de typographies sur des exemples de votre activité.','We compare colours, shapes and typefaces on examples drawn from your business.')],
   [tr('Logo et déclinaisons','Logo and variations'),tr('Le logo est livré en fichiers vectoriels, avec ses versions horizontales, compactes et monochromes.','You receive vector files with horizontal, compact and monochrome versions.')],
   [tr('Charte graphique','Brand guidelines'),tr('Un guide rassemble les marges, les couleurs et les règles de composition pour votre équipe.','Your team gets a guide to spacing, colours and composition.')],
   [tr('Applications','Brand applications'),tr('Nous déclinons la charte sur vos cartes, présentations, brochures, signatures et publications.','We apply the system to cards, presentations, brochures, signatures and social posts.')]
  ]},
 'social-media':{
  name:tr('Community management','Social media management'),
  lead:tr('Expliquer une franchise d’assurance ou présenter un programme immobilier demande des formats différents. Nous choisissons avec vous les sujets, les images et le rythme de publication.','Explaining an insurance deductible and presenting a property development call for different formats. Together we select the topics, visuals and publishing schedule.'),
  route:'/community-management',
  items:[
   [tr('Stratégie éditoriale','Editorial strategy'),tr('Nous identifions vos publics, les réseaux à privilégier et les sujets qui répondent à leurs questions.','We identify audiences, select channels and plan topics around their questions.')],
   [tr('Création de contenus','Content production'),tr('Affiches, carrousels et vidéos courtes sont regroupés dans un calendrier soumis à votre validation.','We prepare posters, carousels and short videos in a calendar for your approval.')],
   [tr('Animation et campagnes','Community and campaigns'),tr('Nous publions les contenus approuvés, suivons les échanges et pilotons les campagnes Meta et LinkedIn.','We publish approved content, monitor conversations and manage Meta and LinkedIn campaigns.')],
   [tr('Bilan mensuel','Monthly review'),tr('Nous rapprochons la portée, les échanges et les demandes reçues pour préparer le mois suivant.','We compare reach, conversations and enquiries to plan the next month.')]
  ]},
 'ia-solutions':{
  name:tr('IA & automatisation','AI & automation'),
  lead:tr('Une demande arrive sur votre site. Elle doit être comprise, transmise à la bonne personne et suivie. Nous définissons avec votre équipe les tâches à automatiser et les décisions à lui laisser.','A website enquiry needs to be understood, routed and followed up. We work with your team to decide which steps to automate and where people make the decisions.'),
  route:'/#contact',
  items:[
   [tr('Analyse des tâches','Workflow review'),tr('Nous repérons les saisies répétitives, les relances oubliées et les passages entre plusieurs logiciels.','We identify repetitive entry, missed follow-ups and handoffs between tools.')],
   [tr('Assistant métier','Business assistant'),tr('Nous préparons des réponses à partir de vos documents avec un relais humain pour les cas incertains.','We use your documents to prepare answers and hand uncertain cases to a person.')],
   [tr('Connexion des outils','Tool integration'),tr('Un formulaire peut alimenter votre CRM et préparer une réponse que votre équipe valide.','A form can update your CRM and prepare a reply for your team to review.')],
   [tr('Tests et prise en main','Testing and training'),tr('Nous vérifions les exceptions et les accès puis documentons le fonctionnement pour vos collaborateurs.','We test edge cases and access controls, then document the process for your team.')]
  ]}
};

export function ServiceDetailPage({slug,onNavigateWithCurtain}:{slug:string;onNavigateWithCurtain?:(path:string)=>void}){
 const {navigate}=useRouter();
 const go=onNavigateWithCurtain||navigate;
 const offer=offers[slug]||offers.web;
 const service=SERVICES_CATALOG[slug]||SERVICES_CATALOG.web;
 const examples=PORTFOLIO_PROJECTS.filter(p=>service.relatedProjectIds.includes(p.slug)||service.relatedProjectIds.includes(p.id));
 useEffect(()=>{document.title=offer.name+' | SALI DigiCom'},[offer]);
 const start=()=>document.querySelector('#demande')?.scrollIntoView({behavior:'instant'});
 return <main className="pf-page offer">
   <header className="pf-nav">
     <button aria-label={tr("Accueil","Home")} onClick={()=>go('/')}><Logo className="pf-logo"/></button>
      <button type="button" className="inner-lang" onClick={switchLanguage} aria-label={tr('Switch to English','Passer au français')}>{tr('EN','FR')}</button>
     <a className="dc-pill-btn" href="/#expertises"><ArrowLeft size={16}/>{tr('Savoir-faire','Expertise')}</a>
   </header>
   <section className="pf-wrap offer-hero">
    <div><div className="pf-meta">SALI DigiCom</div>
      <h1>{offer.name}<span>.</span></h1><p>{offer.lead}</p>
      <button className="project-link" onClick={start}>{tr('Démarrer un projet','Start a project')}<ArrowUpRight/></button>
    </div>
    <img className="offer-photo full-screen" src={slug==='ia-solutions'?'/media/imtiaz-mobile.jpg':slug==='branding'?'/media/guide-capassur.jpg':slug==='social-media'?'/portfolio/axeon/axeon-carousel-01.jpg':'/portfolio/websites/gueliz-mobile.jpg'} alt={offer.name}/>
   </section>
   <div className="pf-wrap">
     <section className="offer-list">
       <h2>{tr('Notre approche','Our approach')}</h2>
       <div>{offer.items.map(([title,desc],index)=><article key={title}><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
     </section>
     <section className="offer-projects">
       <h2>{tr('Nos réalisations','Our work')}</h2>
       {slug==='ia-solutions'&&<p>{tr('Chez Imtiaz Taamine, le visiteur choisit son assurance et pose sa question. L’assistant recueille les premiers éléments de la demande de devis sur WhatsApp. Le cabinet peut alors reprendre l’échange.','At Imtiaz Taamine, visitors choose an insurance category and ask a question. The assistant collects the initial quote details on WhatsApp so the broker can take over.')}</p>}
       {slug==='social-media'&&<a className="project-link" href="https://www.instagram.com/p/DhSxPd9DY90/" target="_blank" rel="noopener noreferrer">{tr('Voir la publication Gueliz Properties','See the Gueliz Properties post')} <ArrowUpRight/></a>}
     </section>
   </div>
   <ProjectTunnel projects={examples.filter(p=>slug!=='social-media'||p.id!=='gueliz-properties')} open={p=>navigate('/projet/'+p.slug)} all={()=>go('/projets')}/>
   <ServiceBrief slug={slug} name={offer.name}/>
   {offer.route.startsWith('/#')?null:<div className="pf-wrap"><a href={offer.route} className="project-link">{tr('Remplir le questionnaire détaillé','Complete the detailed questionnaire')}<ArrowUpRight/></a></div>}
 </main>
}
