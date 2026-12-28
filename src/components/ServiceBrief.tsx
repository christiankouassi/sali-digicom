import React,{useRef,useState} from 'react';
import {tr} from '../locale';
import {SuptitleTag} from './MotionPrimitives';
import {submitBrief} from '../utils/submitBrief';

const needs:Record<string,string[]>={
 web:[tr('Un site vitrine','A business website'),tr('Une boutique en ligne','An online store'),tr('Une application web','A web application'),tr('La refonte de mon site','A website redesign')],
 branding:[tr('Créer ma marque','Create a brand'),tr('Faire évoluer mon logo','Refresh my logo'),tr('Décliner mon identité sur de nouveaux supports','Apply my brand across new formats')],
 'social-media':[tr('Définir ma ligne éditoriale','Plan my editorial strategy'),tr('Confier la gestion de mes réseaux','Manage my social accounts'),tr('Lancer une campagne','Launch a campaign')],
 'ia-solutions':[tr('Répondre sur WhatsApp','Reply on WhatsApp'),tr('Qualifier les demandes de devis','Qualify quote requests'),tr('Relier mes logiciels','Connect my tools')],
 popcard:[tr('Une carte pour moi','A card for myself'),tr('Des cartes pour mon équipe','Cards for my team'),tr('Mettre à jour des cartes existantes','Update existing cards')]
};
export function ServiceBrief({slug,name}:{slug:string;name:string}){
 const [step,set]=useState(0),[choice,choose]=useState(''),[note,write]=useState('');
 const [fields,update]=useState({name:'',email:'',phone:'',company:''});
 const [status,change]=useState<'idle'|'busy'|'error'>('idle');
 const heading=useRef<HTMLHeadingElement>(null);
 function show(i:number){
  set(i);change('idle');
  requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:'center',behavior:'instant'})});
 }
 const titles=[tr('Que recherchez-vous ?','What do you need?'),tr('Parlez-nous de votre projet','Tell us about your project'),tr('Comment vous joindre ?','How can we reach you?'),tr('Merci pour votre demande.','Thank you for your enquiry.')];
 const labels={name:tr('Nom complet','Full name'),email:tr('Adresse e-mail','Email address'),phone:tr('Téléphone','Phone'),company:tr('Entreprise','Company')};
 const message=[name,choice,note].join('\n');
 return <section id="demande" className="service-brief pf-wrap">
   <SuptitleTag label={name}/>
   <h2 tabIndex={-1} ref={heading}>{titles[step]}</h2>
   {step===0?<div className="dc-choices-list">{(needs[slug]||needs.web).map(item=><button className="dc-choice-btn" key={item} onClick={()=>{choose(item);show(1)}}><span className="dc-choice-diamond"/>{item}</button>)}</div>:
   step===3?<p>{tr('L’équipe SALI DigiCom vous répondra par e-mail.','The SALI DigiCom team will reply by email.')}</p>:
   <form key={step} onSubmit={async e=>{
      e.preventDefault();if(step===1){show(2);return}
      if(status==='busy')return;
      change('busy');
      try{
        await submitBrief('/api/send-email',{formType:slug,clientInfo:fields,responses:[{question:name,answer:choice},{question:titles[1],answer:note}],message});
        show(3);
      }catch{change('error')}
   }}>
    <p>{choice}</p>
    {step===1?<label className="dc-field-wrap mt-7"><textarea className="dc-textarea" placeholder={tr('Objectif, délai, question…','Goal, timing, question…')} rows={4} maxLength={2400} required aria-label={titles[1]} value={note} onChange={e=>write(e.target.value)}/><span className="dc-field-focus-line"/></label>:
    <div className="dc-field-grid mt-7">{(Object.keys(labels) as (keyof typeof labels)[]).map(key=><label className="dc-field-wrap" key={key}>
     <input className="dc-input" name={key} placeholder={labels[key]+(['name','email'].includes(key)?' *':'')} aria-label={labels[key]} required={['name','email'].includes(key)} type={key==='email'?'email':key==='phone'?'tel':'text'} maxLength={180} value={fields[key]} onChange={e=>update({...fields,[key]:e.target.value})}/><span className="dc-field-focus-line"/>
    </label>)}</div>}
    <div className="brief-actions">
      <button className="dc-pill-btn" type="submit" disabled={status==='busy'}>{step===1?tr('Continuer','Next'):status==='busy'?tr('Envoi…','Sending…'):tr('Envoyer ma demande','Send enquiry')}</button>
      <button type="button" onClick={()=>show(step-1)} disabled={status==='busy'}>{tr('Retour','Back')}</button>
    </div>
    {status==='error'&&<p role="alert">{tr('Envoi impossible. Réessayez ou écrivez à ','Delivery failed. Try again or email ')}<a href={'mailto:contact@sali-digicom.com?body='+encodeURIComponent(message)}>contact@sali-digicom.com</a></p>}
   </form>}
 </section>
}
