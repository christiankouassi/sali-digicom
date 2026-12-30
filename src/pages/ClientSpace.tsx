import React,{useEffect,useState} from 'react';
import {ArrowLeft,ArrowUpRight,ArrowRight,Check,LogOut,Plus,Globe,Share2,Sparkles,Contact,MessagesSquare} from 'lucide-react';
import {Earth} from '../components/Earth';
import Logo from '../components/Logo';
import {en,switchLanguage} from '../locale';
import {api} from '../card/client-api';
import {labels} from '../card/business.mjs';
function t<T>(fr:T,english:T):T{return en?english:fr}
const root='/mon-espace';
const param=new URLSearchParams(location.search);
const urlPath=location.pathname.replace(/\/$/,'');
const selected=param.get('service');
const teamView=param.get('equipe')==='1';
const back=param.get('retour')||'';
const after=/^\/app\/[a-zA-Z0-9/-]+(\?[^#]*)?$/.test(back)?back:root+(param.toString()?'?'+param:'');
const registerLink='/inscription'+location.search;
const loginLink=root+location.search;
const desc=t('Vos projets, leurs étapes et vos échanges avec l’équipe SALI DigiCom.','Your projects, milestones and conversations with SALI DigiCom.');
const services=[
 {key:'web',icon:Globe,label:t('Sites web','Websites'),intro:t('De la maquette à la mise en ligne','From mockup to launch'),
 options:t(['Site vitrine','Boutique en ligne','Application web','Refonte'],['Business website','Online shop','Web app','Redesign']),
 prompts:t(['Quelles pages ou fonctionnalités prévoyez-vous ?','Quel public visez-vous et pour quelle date ?'],['What pages or features do you need?','Who is it for and when do you want to launch?']),
 stages:t(['Demande reçue','Cadrage','Maquettes','Développement','Recette','En ligne'],['Request received','Scope','Design','Development','Testing','Live'])},
 {key:'branding',icon:Sparkles,label:t('Identité visuelle','Brand identity'),intro:t('Du logo au guide de marque','From logo to brand guidelines'),
 options:t(['Création de marque','Refonte de logo','Charte et guide','Déclinaisons'],['New brand','Logo redesign','Brand guidelines','Brand applications']),
 prompts:t(['Que doit exprimer votre marque ?','Sur quels supports allez-vous l’utiliser ?'],['What should your brand convey?','Where will you use it?']),
 stages:t(['Demande reçue','Direction artistique','Propositions','Ajustements','Guide de marque','Livraison'],['Request received','Art direction','Concepts','Revisions','Brand guide','Delivered'])},
 {key:'social-media',icon:Share2,label:t('Réseaux sociaux','Social media'),intro:t('Calendrier, contenus et publications','Calendar, content and posts'),
 options:t(['Gestion mensuelle','Campagne','Création de contenu','Conseil éditorial'],['Monthly management','Campaign','Content creation','Editorial advice']),
 prompts:t(['Sur quels réseaux et à quelle fréquence ?','Quels sujets et objectifs souhaitez-vous privilégier ?'],['Which platforms and how often?','What topics and goals matter most?']),
 stages:t(['Demande reçue','Planning','Création','À valider','Programmation','Publication'],['Request received','Calendar','Creation','For review','Scheduling','Published'])},
 {key:'ia-solutions',icon:MessagesSquare,label:t('IA & automatisation','AI & automation'),intro:t('Des premiers scénarios au déploiement','From initial workflow to deployment'),
 options:t(['Assistant WhatsApp','Qualification des demandes','Intégration de logiciels','Automatisation interne'],['WhatsApp assistant','Enquiry triage','Software integration','Internal automation']),
 prompts:t(['Quelle tâche voulez-vous automatiser ?','Quels outils utilisez-vous et quand faut-il passer le relais à une personne ?'],['What task do you want to automate?','Which tools do you use and when should a person take over?']),
 stages:t(['Demande reçue','Analyse','Scénarios','Intégration','Tests','Déploiement'],['Request received','Analysis','Workflows','Integration','Testing','Deployed'])},
 {key:'popcard',icon:Contact,label:'Pop Card',intro:t('Personnalisation, commande et livraison','Customisation, ordering and delivery'),options:[],prompts:[],stages:[]}
];
const stamp=(d:string)=>new Date(d).toLocaleDateString(en?'en-GB':'fr-FR',{day:'numeric',month:'short',year:'numeric'});
function Header({user}:{user?:any}){
 const [failure,set]=useState('');
 return <><header className="pf-nav"><a href="/"><Logo className="pf-logo"/></a>
 <button className="inner-lang" onClick={switchLanguage}>{t('EN','FR')}</button>
 {user?<button className="dc-pill-btn" onClick={async()=>{try{await api('auth/logout',{});location.replace(root)}catch(e:any){set(e.message)}}}><LogOut size={16}/>{t('Déconnexion','Sign out')}</button>:
 <a href="/" className="dc-pill-btn"><ArrowLeft size={15}/>{t('Accueil','Home')}</a>}</header>
 {failure&&<p role="alert">{failure}</p>}</>
}
function Auth(){
 const action=({'/inscription':'register','/verification':'verify','/mot-de-passe-oublie':'forgot','/reinitialisation':'reset'} as Record<string,string>)[urlPath]||'login';
 const reg=action==='register',login=action==='login',forgot=action==='forgot',verify=action==='verify';
 const [busy,set]=useState(false),[error,fail]=useState(''),[success,done]=useState('');
 const title=login?t('Connexion','Sign in'):reg?t('Créer un compte','Create an account'):forgot?t('Mot de passe oublié','Forgot password'):verify?t('Vérifier mon e-mail','Verify email'):t('Nouveau mot de passe','New password');
 async function send(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;
  const data:any=Object.fromEntries(new FormData(e.currentTarget));set(true);fail('');
  if(reg)data.terms=!!data.terms;
  if(verify||action==='reset')data.token=param.get('token')||'';
  try{
   await api('auth/'+action,data);
   if(login||reg){
    await api('me');location.replace(after);return;
   }
   done(forgot?t('Si votre adresse est enregistrée, consultez vos e-mails pour la suite.','If your account exists, check your inbox.'):verify?t('Votre adresse est vérifiée.','Your email is verified.'):t('Mot de passe modifié.','Password changed.'));
  }catch(err:any){fail(err.message)}finally{set(false)}
 }
 return <div className="portal-gate pf-wrap">
  <section className="portal-art"><div aria-hidden="true"><Earth/></div><h1>{t('Espace client','Client area')}<em>.</em></h1><p>{desc}</p></section>
  <form className="portal-form" onSubmit={send}>
  <h2>{title}</h2>
  {success?<><p role="status">{success}</p><a className="dc-pill-btn" href={root}>{t('Accéder à mon espace','Go to my account')} <ArrowRight size={18}/></a></>:<>
   {reg&&<label>{t('Nom complet','Full name')}<input required minLength={2} maxLength={100} name="name" autoComplete="name"/></label>}
   {(login||reg||forgot)&&<label>{t('Adresse e-mail','Email address')}<input type="email" required name="email" maxLength={254} autoComplete="username"/></label>}
   {!verify&&!forgot&&<label>{t('Mot de passe','Password')}<input name="password" type="password" required autoComplete={login?'current-password':'new-password'} minLength={login?1:10} maxLength={128} pattern={login?undefined:'(?=.*[A-Za-z])(?=.*[0-9]).{10,}'}/>{!login&&<small>{t('Au moins 10 caractères, dont une lettre et un chiffre.','At least 10 characters, including a letter and a number.')}</small>}</label>}
   {(reg||action==='reset')&&<label>{t('Confirmez le mot de passe','Confirm password')}<input type="password" name="confirmation" autoComplete="new-password" required/></label>}
   {reg&&<label className="portal-check"><input type="checkbox" name="terms" required/><span>{t('J’accepte les ','I accept the ')}<a href="/mon-espace/conditions" target="_blank" rel="noopener">{t('conditions et la politique de confidentialité','terms and privacy policy')}</a>.</span></label>}
   {login&&<a className="portal-forgot" href="/mot-de-passe-oublie">{t('Mot de passe oublié ?','Forgot password?')}</a>}
   {error&&<p role="alert">{error}</p>}
   <button className="dc-pill-btn" disabled={busy}>{busy?'…':login?t('Se connecter','Sign in'):forgot?t('Recevoir un lien','Send me a link'):action==='reset'?t('Enregistrer','Save'):title}<ArrowUpRight size={19}/></button>
   <p>{login?t('Pas encore de compte ? ','New here? '):reg?t('Déjà un compte ? ','Already registered? '):''}<a href={login?registerLink:reg?loginLink:root}>{login?t('Créer un compte','Create an account'):t('Se connecter','Sign in')}</a></p>
  </>}
  </form>
 </div>
}
type Service=typeof services[number];
function Intake({s,team,exit,created}:{s:Service;team:boolean;exit:()=>void;created:(id:string)=>void}){
 const [step,go]=useState(0),[title,name]=useState(''),[mail,email]=useState(''),[answers,edit]=useState(['','','']),[error,fail]=useState(''),[busy,set]=useState(false);
 const heading=step===0?t('Quel est votre besoin ?','What do you need?'):step<3?s.prompts[step-1]:t('Votre demande','Your request');
 const change=(value:string)=>edit(answers.map((x,i)=>i===step?value:x));
 return <form className="portal-form intake" onSubmit={async e=>{
 e.preventDefault();if(busy)return;
 if(step<3){if(answers[step].trim())go(step+1);return}
 if(title.trim().length<2)return fail(t('Précisez le nom du projet.','Enter a project name.'));
 set(true);fail('');
 try{const r=await api(team?'projects/team':'projects',{service:s.key,title,email:mail,brief:answers});created(r.id)}catch(e:any){fail(e.message)}finally{set(false)}
 }}>
 <button type="button" className="portal-back" onClick={()=>step?go(step-1):exit()}><ArrowLeft size={18}/> {s.label}</button>
 <h2>{heading}</h2>
 {step===0?<div className="portal-list">{s.options.map(o=><button key={o} type="button" onClick={()=>{change(o);go(1)}}>{o}<ArrowUpRight/></button>)}</div>:
 step<3?<label key={step}><textarea required autoFocus maxLength={1800} rows={4} aria-label={heading} value={answers[step]} onChange={e=>change(e.target.value)}/></label>:
 <><label>{t('Nom du projet ou de l’entreprise','Project or company name')}<input required minLength={2} maxLength={140} value={title} onChange={e=>name(e.target.value)}/></label>
 {team&&<label>{t('E-mail vérifié du client','Verified client email')}<input required type="email" value={mail} onChange={e=>email(e.target.value)}/></label>}
 <div className="summary">{answers.map((a,i)=><p key={i}>{a}</p>)}</div></>}
 {error&&<p role="alert">{error}</p>}
 {step>0&&<button className="dc-pill-btn" disabled={busy||!answers[Math.min(step,2)].trim()}>{busy?'…':step<3?t('Continuer','Continue'):team?t('Associer ce projet','Assign project'):t('Envoyer ma demande','Submit request')}<ArrowRight size={18}/></button>}
 </form>
}
function Project({p,team,refresh,close}:{p:any;team:boolean;refresh:()=>Promise<void>;close:()=>void}){
 const s=services.find(v=>v.key===p.service)!;
 const [error,fail]=useState(''),[pending,save]=useState(false);
 return <section className="portal-project">
 <button className="portal-back" onClick={close}><ArrowLeft size={17}/> {team?t('Suivi équipe','Team view'):t('Mes prestations','My services')}</button>
 <h1>{p.title}<em>.</em></h1><p>{s.label}{team?' · '+p.customer+' · '+p.email:''}</p>
 <ol className="pathway">{s.stages.map((stage,i)=><li key={stage} className={i<=p.stage?'reached':''} aria-current={i===p.stage?'step':undefined}><i>{i<p.stage&&<Check size={12}/>}</i>{stage}</li>)}</ol>
 <div className="portal-columns">
  <div><h2>{t('Suivi du projet','Project updates')}</h2>
  {p.history.map((h:any)=><article key={h.id}><small>{stamp(h.created_at)} · {h.team?'SALI DigiCom':team?p.customer:t('Vous','You')}</small>
   {h.team&&<h3>{s.stages[h.stage]}</h3>}<p>{h.note}</p>{h.url&&<a href={h.url} target="_blank" rel="noopener noreferrer">{t('Ouvrir le lien','Open link')} ↗</a>}</article>)}
  <article><small>{stamp(p.created_at)}</small><h3>{s.stages[0]}</h3>
  {p.brief.map((a:string,i:number)=><p key={i}>{a}</p>)}</article></div>
  <form className="portal-form" onSubmit={async e=>{
    e.preventDefault();if(pending)return;
    const form=e.currentTarget,data=new FormData(form);save(true);fail('');
    try{
     await api('projects/note',{id:p.id,team,note:data.get('note'),...(team?{stage:Number(data.get('stage')),url:data.get('url')}:{} )});
     form.reset();await refresh();
    }catch(e:any){fail(e.message)}finally{save(false)}
  }}>
  <h2>{team?t('Mettre à jour','Update project'):t('Écrire à l’équipe','Message the team')}</h2>
  {team&&<><label>{t('Étape','Stage')}<select name="stage" key={p.stage} defaultValue={p.stage}>{s.stages.map((label,i)=><option value={i} key={i}>{label}</option>)}</select></label>
  <label>{t('Lien vers le livrable ou la publication','Deliverable or published post URL')}<input name="url" type="url" placeholder="https://" maxLength={1000}/></label></>}
  <label>{t('Message','Message')}<textarea name="note" rows={4} required maxLength={2000}/></label>
  {error&&<p role="alert">{error}</p>}<button disabled={pending} className="dc-pill-btn">{pending?'…':t('Envoyer','Send')}<ArrowUpRight size={18}/></button>
  </form>
 </div></section>
}
const statusEN:Record<string,string>={awaiting_receipt:'Bank transfer due',review:'Payment under review',rejected:'Receipt declined',verified:'Payment confirmed',production:'In production',shipped:'Shipped',delivered:'Delivered'};
function Dashboard({user}:{user:any}){
 const team=!!user.is_admin&&teamView;
 const [data,show]=useState<any>(),[error,fail]=useState(''),[message,setMessage]=useState(''),[focus,open]=useState(''),[draft,choose]=useState<Service>();
 const [selecting,select]=useState(false);
 async function reload(){
  try{
   const [items,cards,orders]=await Promise.all([api(team?'projects/team':'projects'),team?[]:api('cards'),team?[]:api('orders')]);
   show({items,cards,orders});fail('');
  }catch(e:any){if(e.status===401)location.replace(root);else fail(e.message)}
 }
 useEffect(()=>{
  if(selected==='popcard'){
   const args=new URLSearchParams();
   for(const k of ['modele','couleur'])if(param.has(k))args.set(k,param.get(k)!);
   location.replace('/app/cards/new'+(args.size?'?'+args:''));return
  }
  if(after.startsWith('/app/')){location.replace(after);return}
  reload();const update=()=>{if(!document.hidden)reload()};window.addEventListener('focus',update);
  const timer=setInterval(update,60000);return()=>{window.removeEventListener('focus',update);clearInterval(timer)}
 },[]);
 const project=data?.items.find((i:any)=>i.id===focus);
 const empty=data&&!data.items.length&&!data.cards.length&&!data.orders.length;
 function top(){window.scrollTo({top:0,behavior:'instant'})}
 return <div className="portal-dashboard pf-wrap">
 {error&&<p role="alert">{error} <button onClick={reload}>{t('Réessayer','Try again')}</button></p>}
 {draft?<Intake s={draft} team={team} exit={()=>choose(undefined)} created={async id=>{choose(undefined);select(false);open(id);top();await reload()}}/>:
 project?<Project p={project} team={team} refresh={reload} close={()=>{open('');top()}}/>:<>
 <div className="portal-head"><div><small>{user.name}</small><h1>{team?t('Suivi équipe','Team view'):t('Mes prestations','My services')}<em>.</em></h1></div>
 {!empty&&data&&<button className="dc-pill-btn" onClick={()=>select(!selecting)}>{selecting?t('Retour','Back'):team?t('Associer un projet','Assign a project'):t('Nouvelle prestation','New service')} <Plus size={18}/></button>}</div>
 <nav className="portal-links">
 {user.is_admin&&<a href={team?root:root+'?equipe=1'}>{team?t('Mes prestations','My services'):t('Suivi équipe','Team view')} ↗</a>}
 {team?<a href="/app/admin">{t('Gérer les commandes Pop Card','Manage Pop Card orders')} ↗</a>:<>
 <a href="/mon-espace/profil">{t('Profil et facturation','Profile and billing')}</a><a href="/mon-espace/securite">{t('Sécurité','Security')}</a></>}
 </nav>
 {!user.verified_at&&<div className="verify">{message||t('Vérifiez votre adresse e-mail pour confirmer votre compte.','Verify your email to confirm your account.')} <button onClick={async()=>{try{const r=await api('auth/resend',{});setMessage(r.status==='sent'?t('Lien envoyé.','Link sent.'):t('Contactez l’équipe pour vérifier votre adresse.','Contact the team to verify your email.'))}catch(e:any){setMessage(e.message)}}}>{t('Renvoyer le lien','Resend link')}</button></div>}
 {!data&&!error&&<p role="status">{t('Chargement…','Loading…')}</p>}
 {(empty||selecting)&&<section className="portal-choose"><h2>{team?t('Quel projet associer au client ?','Which service are you assigning?'):t('Quelle prestation souhaitez-vous ?','Which service do you need?')}</h2>
 <div className="portal-list">{services.filter(s=>!team||s.key!=='popcard').map(s=><button key={s.key} onClick={()=>{if(s.key==='popcard'){location.assign('/app/cards/new');return}choose(s);top()}}>
 <s.icon strokeWidth={1.45}/><span>{s.label}<small>{s.intro}</small></span><ArrowUpRight/></button>)}</div></section>}
 {data&&!empty&&!selecting&&<div className="portal-list">
 {data.items.map((p:any)=>{const s=services.find(v=>v.key===p.service)!;return <button key={p.id} onClick={()=>{open(p.id);top()}}>
 <s.icon/><span>{p.title}<small>{team?p.customer+' · ':''}{s.label} · {stamp(p.updated_at)}</small></span><strong>{s.stages[p.stage]}</strong><ArrowUpRight/></button>})}
 {data.orders.map((o:any)=><a key={o.id} href={'/app/orders/'+o.id}><Contact/><span>Pop Card · {o.reference}<small>{stamp(o.created_at)}</small></span><strong>{(en?statusEN:labels)[o.status]||o.status}</strong><ArrowUpRight/></a>)}
 {data.cards.map((c:any)=><a href={'/app/cards/'+c.id} key={c.id}><Contact/><span>Pop Card · {[c.data.firstName,c.data.lastName].filter(Boolean).join(' ')||c.data.company||t('Ma carte','My card')}<small>{stamp(c.updated_at)}</small></span>
 <strong>{c.status==='live'?t('En ligne','Live'):c.status==='suspended'?t('Suspendue','Suspended'):c.identity_locked?t('Voir ma carte','View card'):t('Brouillon','Draft')}</strong><ArrowUpRight/></a>)}
 </div>}
 </>}
 </div>
}
function Settings({user}:{user:any}){
 const profile=urlPath.endsWith('/profil');
 const [busy,set]=useState(false),[error,fail]=useState(''),[success,done]=useState('');
 const me=user.profile||{};
 const password=t('Mot de passe actuel','Current password');
 const fields=profile?[
 ['name',t('Nom complet','Full name'),user.name,'text'],
 ['email',t('Adresse e-mail','Email address'),user.email,'email'],
 ['current_password',t('Mot de passe actuel pour changer d’adresse e-mail','Current password to change email address'),'','password'],
 ['billing_name',t('Nom de facturation','Billing name'),me.billing_name,'text'],
 ['ice',t('ICE de l’entreprise','Business ID (ICE)'),me.ice,'text'],
 ['address',t('Adresse de facturation','Billing address'),me.address,'text']]:
 [['current_password',password,'','password'],['password',t('Nouveau mot de passe (10 caractères, lettres et chiffres)','New password (10 characters, letters and numbers)'),'','password'],['confirmation',t('Confirmez le nouveau mot de passe','Confirm new password'),'','password']];
 return <div className="pf-wrap"><form className="portal-form portal-settings" onSubmit={async e=>{
  e.preventDefault();if(busy)return;set(true);fail('');done('');
  const form=e.currentTarget;
  try{
   const data=Object.fromEntries(new FormData(form));
   await api(profile?'profile':'password',data);
   if(!profile)form.reset();
   else (form.elements.namedItem('current_password') as HTMLInputElement).value='';
   done(profile?t('Profil enregistré.','Profile saved.'):t('Mot de passe modifié. Les autres sessions ont été fermées.','Password changed. Other sessions were signed out.'));
  }catch(e:any){fail(e.message)}finally{set(false)}
 }}>
 <a className="portal-back" href={root}><ArrowLeft size={18}/>{t('Mes prestations','My services')}</a>
 <h2>{profile?t('Profil et facturation','Profile and billing'):t('Sécurité','Security')}</h2>
 {fields.map(([name,label,value,type])=><label key={name}>{label}<input type={type} name={name} defaultValue={value||''} required={!profile||name==='name'||name==='email'} maxLength={name==='ice'?15:undefined} autoComplete={name==='current_password'?'current-password':type==='password'?'new-password':undefined}/></label>)}
 {error&&<p role="alert">{error}</p>}{success&&<p role="status">{success}</p>}
 <button className="dc-pill-btn" disabled={busy}>{t('Enregistrer','Save')}<Check size={15}/></button>
 </form></div>
}

export function ClientSpace(){
 const [user,set]=useState<any>(undefined),[error,fail]=useState('');
 const special=['/verification','/reinitialisation','/mot-de-passe-oublie'].includes(urlPath);
 useEffect(()=>{
  document.title=t('Espace client','Client area')+' | SALI DigiCom';
  const current=()=>api('me').then(data=>{set(data);fail('')}).catch(e=>{set(null);if(e.status!==401)fail(e.message)});
  if(!special)current();else set(null);
  const restore=(e:PageTransitionEvent)=>{if(e.persisted)location.reload()};window.addEventListener('pageshow',restore);return()=>window.removeEventListener('pageshow',restore);
 },[]);
 return <main className="pf-page portal"><Header user={user}/>
 {urlPath==='/mon-espace/conditions'?<section className="pf-wrap portal-dashboard"><h1>{t('Votre espace','Your account')}</h1><p>{t('Vos coordonnées et vos échanges sont utilisés par SALI DigiCom pour traiter vos demandes et suivre vos prestations. Gardez vos identifiants confidentiels. La création du compte et les demandes de prestation ne déclenchent aucun paiement.','SALI DigiCom uses your details and messages to manage your projects. Keep your credentials private. Creating an account or requesting a service does not trigger payment.')}</p><p>{t('Pour consulter, corriger ou supprimer vos informations, écrivez à ','To access, correct or delete your information, contact ')}<a href="mailto:contact@sali-digicom.com">contact@sali-digicom.com</a>.</p></section>:
 user===undefined?<p role="status" className="pf-wrap">{t('Ouverture de votre espace…','Opening your account…')}</p>:user?(['/mon-espace/profil','/mon-espace/securite'].includes(urlPath)?<Settings user={user}/>:<Dashboard user={user}/>):<>{error&&<p className="pf-wrap" role="alert">{error}</p>}<Auth/></>}
 </main>
}
