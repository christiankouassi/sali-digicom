import React,{useEffect} from 'react';
import {ServiceBrief} from '../components/ServiceBrief';
import {ServiceScene,Steps,Work} from '../components/ServiceScene';
import {ArrowUpRight} from 'lucide-react';
import {tr} from '../locale';

const offers:Record<string,{name:string,route:string,items:[string,string][]}>={
 web:{
  name:tr('Création de sites web','Website design & development'),
  route:'/creation-de-site-web',
  items:[
   [tr('Architecture et contenus','Structure and content'),tr('Nous classons vos offres et organisons la navigation à partir des questions de vos clients.','We organise your products, services and navigation around customer questions.')],
   [tr('Maquettes et prototypes','Design and prototyping'),tr('Testez le parcours sur ordinateur et sur téléphone avant le développement.','Walk through the site on desktop and mobile before development begins.')],
   [tr('Développement et intégrations','Development and integrations'),tr('Site vitrine, boutique ou espace client, nous relions l’interface à vos outils de gestion, de réservation ou de paiement.','We connect your website, store or client portal with booking, payment and management tools.')],
   [tr('Mise en ligne et suivi','Launch and support'),tr('Nous vérifions les formulaires, le référencement et les performances, puis nous vous formons à la mise à jour du site.','We test forms, search visibility and performance, then show you how to maintain the site.')]
  ]},
 branding:{
  name:tr('Identité de marque','Brand identity'),
  route:'/identite-visuelle',
  items:[
   [tr('Direction artistique','Art direction'),tr('Nous comparons plusieurs pistes de couleurs, de formes et de typographies sur des exemples de votre activité.','We compare colours, shapes and typefaces on examples drawn from your business.')],
   [tr('Logo et déclinaisons','Logo and variations'),tr('Le logo est livré en fichiers vectoriels, avec ses versions horizontales, compactes et monochromes.','You receive vector files with horizontal, compact and monochrome versions.')],
   [tr('Charte graphique','Brand guidelines'),tr('Un guide rassemble les marges, les couleurs et les règles de composition pour votre équipe.','Your team gets a guide to spacing, colours and composition.')],
   [tr('Applications','Brand applications'),tr('Nous déclinons la charte sur vos cartes, présentations, brochures, signatures et publications.','We apply the system to cards, presentations, brochures, signatures and social posts.')]
  ]},
 'social-media':{
  name:tr('Community management','Social media management'),
  route:'/community-management',
  items:[
   [tr('Stratégie éditoriale','Editorial strategy'),tr('Nous identifions vos publics, les réseaux à privilégier et les sujets qui répondent à leurs questions.','We identify audiences, select channels and plan topics around their questions.')],
   [tr('Création de contenus','Content production'),tr('Affiches, carrousels et vidéos courtes sont regroupés dans un calendrier soumis à votre validation.','We prepare posters, carousels and short videos in a calendar for your approval.')],
   [tr('Animation et campagnes','Community and campaigns'),tr('Nous publions les contenus approuvés, suivons les échanges et pilotons les campagnes Meta et LinkedIn.','We publish approved content, monitor conversations and manage Meta and LinkedIn campaigns.')],
   [tr('Bilan mensuel','Monthly review'),tr('Nous rapprochons la portée, les échanges et les demandes reçues pour préparer le mois suivant.','We compare reach, conversations and enquiries to plan the next month.')]
  ]},
 'ia-solutions':{
  name:tr('IA & automatisation','AI & automation'),
  route:'/#contact',
  items:[
   [tr('Analyse des tâches','Workflow review'),tr('Nous repérons les saisies répétitives, les relances oubliées et les passages entre plusieurs logiciels.','We identify repetitive entry, missed follow-ups and handoffs between tools.')],
   [tr('Assistant métier','Business assistant'),tr('Nous préparons des réponses à partir de vos documents avec un relais humain pour les cas incertains.','We use your documents to prepare answers and hand uncertain cases to a person.')],
   [tr('Connexion des outils','Tool integration'),tr('Un formulaire peut alimenter votre CRM et préparer une réponse que votre équipe valide.','A form can update your CRM and prepare a reply for your team to review.')],
   [tr('Tests et prise en main','Testing and training'),tr('Nous vérifions les exceptions et les accès puis documentons le fonctionnement pour vos collaborateurs.','We test edge cases and access controls, then document the process for your team.')]
  ]}
};

const story:Record<string,{lead:string;title:string;pics:string[];focus:string;copy:string}>={
 web:{lead:tr('Un site pour réserver une visite, demander un devis ou vendre en ligne. Nous concevons le parcours, les écrans et les outils qui prennent le relais après le clic.','A site to book a viewing, request a quote or shop online. We design the journey, the screens and the tools behind each click.'),
 title:tr('Du besoin à la mise en ligne','From idea to launch'),
 pics:['/portfolio/websites/cap-section-desktop.jpg','/portfolio/websites/gueliz-mobile.jpg','/portfolio/websites/imtiaz-section-desktop.jpg','/portfolio/websites/sc-products.jpg'],
 focus:tr('Que se passe-t-il après le clic ?','What happens after a click?'),
 copy:tr('Chez Gueliz Properties, le propriétaire découvre l’offre de gestion et peut confier son bien. Chez Imtiaz Taamine, la demande de devis continue sur WhatsApp. Chaque parcours mène à une action précise.','Gueliz Properties lets owners explore rental management and offer a property. Imtiaz Taamine takes quote requests to WhatsApp. Each journey leads to a specific action.')},
 branding:{lead:tr('Un logo à plusieurs formats, une palette et des règles de composition. Votre équipe sait quelle version utiliser, du profil mobile au dossier de présentation.','A logo in several formats, a palette and layout rules. Your team knows which version to use, from social icons to pitch decks.'),
 title:tr('Du signe à la charte','From mark to guidelines'),
 pics:['/studio/gueliz-sheet-1.jpg','/studio/guide.jpg','/studio/cap-sheet-2.jpg','/studio/digicom-recto.jpg'],
 focus:tr('Que reçoit votre équipe ?','What will your team receive?'),
 copy:tr('La charte explique les choix de conception. Le guide d’identité rassemble les variantes du logo, les références couleur, les polices et les marges à respecter. Les fichiers du logo sont prêts pour l’impression et le web.','The brand book explains design choices. The quick guide gathers logo variations, colours, fonts and clear space rules. Logo files are ready for print and web.')},
 'social-media':{lead:tr('Nous préparons les sujets, rédigeons les textes et créons les visuels. Vous validez le calendrier avant que nous publiions et animions vos réseaux.','We plan topics, write copy and design visuals. You approve the calendar before we publish and manage your channels.'),
 title:tr('Une ligne éditoriale qui vous ressemble','Your editorial voice'),
 pics:['/studio/gueliz-social-1.jpg','/portfolio/axeon/axeon-carousel-01.jpg','/portfolio/franchise/1.png','/portfolio/franchise/6.png'],
 focus:tr('Une question, plusieurs formats','One question, several formats'),
 copy:tr('Qui paie la franchise après un accident ? Pour CAP’ASSUR, le carrousel pose la question, les exemples expliquent le calcul et la dernière image invite à contacter le cabinet.','Who pays the deductible after an accident? For CAP’ASSUR, the opening slide asks the question, examples explain the maths and the final slide invites readers to contact the agency.')},
 'ia-solutions':{lead:tr('Un assistant répond sur WhatsApp, recueille les informations utiles et signale les demandes à reprendre. Votre équipe garde la main depuis son tableau de bord.','A WhatsApp assistant answers questions, gathers information and flags requests for your team to take over in the dashboard.'),
 title:tr('De la question au suivi','From enquiry to follow-up'),
 pics:['/portfolio/websites/imtiaz-mobile.jpg','/studio/assistant.jpg','/studio/dashboard.jpg','/studio/urgences.jpg'],
 focus:tr('Le relais humain chez Imtiaz Taamine','Handing over to the team at Imtiaz Taamine'),
 copy:tr('Le visiteur choisit une assurance et échange sur WhatsApp. Le cabinet retrouve les demandes en cours, les devis et les alertes dans une interface dédiée. Les données présentées ici sont fictives.','Visitors choose cover and chat on WhatsApp. The broker monitors requests, quotes and alerts in a dedicated dashboard. All data shown here is fictional.')}
};
export function ServiceDetailPage({slug}:{slug:string;onNavigateWithCurtain?:(path:string)=>void}){
 const key=Object.hasOwn(story,slug)?slug:'web';
 const offer=offers[key],info=story[key];
 useEffect(()=>{document.title=offer.name+' | SALI DigiCom'},[offer]);
 return <main key={key} className="pf-page offer service-page">
   <ServiceScene slug={key} title={offer.name} lead={info.lead}/>
   <Steps title={info.title} items={offer.items} pics={info.pics}/>
   <section className="pf-wrap insight"><h2>{info.focus}</h2><p>{info.copy}</p></section>
   <Work slug={key}/>
   <ServiceBrief slug={key} name={offer.name}/>
   {!offer.route.startsWith('/#')&&<div className="pf-wrap"><a href={offer.route} className="project-link">{tr('Remplir le questionnaire détaillé','Complete the detailed questionnaire')}<ArrowUpRight/></a></div>}
 </main>
}
