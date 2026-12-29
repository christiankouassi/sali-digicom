import React,{useState,useEffect} from 'react';
import {tr} from '../locale';
import {Film,ServiceScene,Steps,Work} from '../components/ServiceScene';
import {ServiceBrief} from '../components/ServiceBrief';
import {ArrowUpRight,RotateCw,Plus} from 'lucide-react';

const signup='https://sali-popcard.netlify.app/inscription';
const process=[
 [tr('Présentez votre carte','Hand over your card'),tr('Votre interlocuteur scanne le QR code imprimé au verso avec l’appareil photo de son téléphone.','Your contact scans the code on the back using their phone camera.')],
 [tr('Partagez votre mini-site','Share your mini-site'),tr('Une page à vos couleurs s’ouvre dans son navigateur. Appel, WhatsApp, site et réseaux sociaux sont accessibles sans application.','Your page opens in a browser with your colours, phone, WhatsApp, website and social profiles. No app needed.')],
 [tr('Gardez le contact','Stay in touch'),tr('Votre interlocuteur enregistre votre fiche. Un nouveau numéro ? Actualisez votre page sans changer la carte ni le QR code.','Your contact saves your details. Got a new number? Update your page without replacing the card or QR code.')]
];
const faqs=[
 [tr('Faut-il installer une application ?','Do I need an app?'),tr('Non. L’appareil photo et le navigateur du téléphone suffisent.','No. All you need is a phone camera and browser.')],
 [tr('Puis-je vérifier la carte avant de payer ?','Can I preview before paying?'),tr('Oui. Vérifiez le recto, le verso et le mini-site avant de confirmer. Vous pouvez préparer un brouillon avant de vérifier votre e-mail.','Yes. Review both sides and the mini-site before confirming. You can prepare a draft before verifying your email.')],
 [tr('Que puis-je modifier après la commande ?','What can I change after ordering?'),tr('Les coordonnées et les liens du mini-site restent modifiables. Le modèle, le logo et les couleurs imprimées sont verrouillés.','You can edit links and contact details on the mini-site. The printed layout, logo and colours are locked.')],
 [tr('Quand ma page devient-elle publique ?','When does my page go live?'),tr('Votre brouillon reste privé. Le mini-site est publié à l’expédition de la carte.','Your draft stays private. The mini-site goes live when the card ships.')],
 [tr('Et pour une équipe ?','What about a team?'),tr('Créez une carte par collaborateur dans votre espace. Vous pouvez également commander plusieurs exemplaires d’une même carte.','Create a card for each colleague. You can also order several copies of the same card.')]
];
const models=['Essentiel','Signature','Studio'];
const palettes=['#1c2c46','#135b4a','#593247'];
function Explorer(){
 const [model,pick]=useState(1),[reverse,flip]=useState(false),[color,tint]=useState(0);
 return <section className="pf-wrap models">
   <h2>{tr('À chaque identité, sa signature.','A signature for every brand.')}</h2>
   <div className="model-grid">
    <div>
     <div className="model-tabs">{models.map((m,i)=><button key={m} aria-pressed={i===model} onClick={()=>{pick(i);flip(false)}}>{m}</button>)}</div>
     <p>{[tr('Le logo occupe tout le recto.','Your logo takes the front.'),tr('Votre nom et votre fonction accompagnent le logo.','Your name and role sit alongside your logo.'),tr('Un recto clair donne la priorité à votre nom.','A light front puts your name first.')][model]}</p>
     <div className="tints">{palettes.map((c,i)=><button key={c} aria-label={[tr('Marine','Navy'),tr('Vert','Green'),tr('Prune','Plum')][i]} style={{backgroundColor:c}} aria-pressed={i===color} onClick={()=>{tint(i);flip(false)}}/>)}</div>
     <a href={signup} className="project-link">{tr('Personnaliser ma carte','Personalise my card')}<ArrowUpRight/></a>
    </div>
    <div className="demo">
     <button type="button" className={'flip-card'+(reverse?' turned':'')} onClick={()=>flip(!reverse)} aria-label={tr('Retourner la carte','Flip card')} aria-pressed={reverse} style={{'--tint':palettes[color]} as React.CSSProperties}>
      <span className={'mock-front variant-'+model}><img src={model===0?'/logo-digicom-white-horizontal.png':'/studio/digicom-logo.svg'} alt="SALI DigiCom"/>{model!==0&&<span>Christian Kouassi<small>{tr('Développeur web','Web developer')}</small></span>}</span>
      <span className="mock-back"><img src="/studio/digicom-qr.svg" alt="QR code SALI DigiCom"/></span>
     </button>
     <button className="reverse" onClick={()=>flip(!reverse)}><RotateCw size={17}/>{reverse?tr('Voir le recto','Show front'):tr('Voir le verso','Show back')}</button>
    </div>
   </div>
 </section>
}
export function PopCardServicePage(){
 useEffect(()=>{document.title=tr('Pop Card · Carte de visite digitale','Pop Card · Digital business card')+' | SALI DigiCom'},[]);
 return <main className="pf-page offer service-page pop-page">
   <ServiceScene slug="popcard" title={tr('Votre carte en un scan','Your card in a scan')} lead={tr('Une carte PVC personnalisée, reliée à votre mini-site. Un scan suffit pour ouvrir vos liens et enregistrer vos coordonnées.','A personalised PVC card linked to your mini-site. One scan opens your links and saves your contact details.')}>
    <div className="pair"><img src="/studio/digicom-recto.jpg" alt={tr('Aperçu du recto','Front mockup')}/><img src="/studio/digicom-verso.jpg" alt={tr('Verso avec QR code à scanner','Back with scannable QR code')}/></div>
    <Film slug="popcard" title="Pop Card"/>
   </ServiceScene>
   <Steps title={tr('Du premier échange au prochain contact','From a first meeting to the next')} items={process} pics={['/studio/rencontre.webp','/studio/profile-digicom.jpg','/studio/digicom-verso.jpg']}/>
   <Explorer/>
   <Work slug="popcard"/>
   <section className="insight pf-wrap price">
     <div><div className="scene-kicker"><i/>{tr('Carte et mini-site','Card and mini-site')}</div><h2>400 DH</h2></div>
     <div><p>{tr('Votre première carte PVC personnalisée, son QR code, votre mini-site et l’accès à votre espace. Exemplaires supplémentaires dès 200 DH selon la quantité.','Your first custom PVC card, QR code, mini-site and management area. Additional copies from 200 DH depending on quantity.')}</p>
     <p>{tr('Les frais de livraison s’affichent avant validation. Déposez le justificatif du virement dans votre espace, puis suivez la fabrication et la livraison.','Shipping is calculated before confirmation. Upload proof of your bank transfer and track production and delivery in your account.')}</p>
     <a href={signup} className="dc-pill-btn">{tr('Créer ma Pop Card','Create my Pop Card')}<ArrowUpRight/></a></div>
   </section>
   <section className="pf-wrap faqs"><h2>{tr('Vos questions','Your questions')}</h2><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
   <ServiceBrief name="Pop Card" slug="popcard"/>
 </main>
}
