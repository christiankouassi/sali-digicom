import React,{useEffect,useRef,useState,type ReactNode} from 'react';
import {ArrowUpRight,Play,X,ArrowLeft} from 'lucide-react';
import {tr,en,switchLanguage} from '../locale';
import {useRouter} from '../utils/router';
import {Earth} from './Earth';
import Logo from './Logo';
import {subscribeMotion} from './MotionPrimitives';
import {projectsFor} from '../data/portfolioProjects';
import {ProjectTunnel} from './ProjectTunnel';

const films:Record<string,string>={branding:'identite',web:'web','ia-solutions':'ia','social-media':'content',popcard:'popcard'};
const covers:Record<string,string>={branding:'/films/identite.jpg',web:'/universe/web.webp','ia-solutions':'/studio/dashboard.jpg','social-media':'/universe/content.webp',popcard:'/studio/digicom-verso.jpg'};
export function Film({slug,title}:{slug:string;title:string}){
 const ref=useRef<HTMLDialogElement>(null);
 const [show,toggle]=useState(false);
 useEffect(()=>{
  if(!show)return;
  const last=document.body.style.overflow;
  ref.current?.showModal();document.body.style.overflow='hidden';
  return ()=>{document.body.style.overflow=last};
 },[show]);
 return <>
  <button className="film-link" onClick={()=>toggle(true)} aria-label={tr('Voir le film','Watch film')+' · '+title}>
    <img src={covers[slug]} alt=""/><span><Play size={15} fill="currentColor"/>{tr('Voir la vidéo','Play video')}</span>
  </button>
  <dialog ref={ref} className="cinema" onClose={()=>toggle(false)} onClick={e=>{if(e.target===ref.current)ref.current?.close()}}>
    {show&&<div><header><strong>{title}</strong><button aria-label={tr('Fermer','Close')} onClick={()=>ref.current?.close()}><X/></button></header>
     <video className="service-movie" controls autoPlay playsInline preload="metadata" src={'/films/'+films[slug]+'.mp4'} aria-label={title}>
         <track kind="subtitles" label="English" srcLang="en" src={'/films/'+films[slug]+'.en.vtt'} default={en}/>
        </video>
    </div>}
  </dialog>
 </>
}
export function ServiceScene({slug,title,lead,children}:{slug:string;title:string;lead:string;children?:ReactNode}){
 const {navigate}=useRouter();
 const scene=useRef<HTMLElement>(null);
 useEffect(()=>subscribeMotion(s=>{
   const el=scene.current;if(!el)return;
   const rect=el.getBoundingClientRect();
   if(rect.bottom<0)return;
   const v=s.reducedMotion?0:Math.max(0,Math.min(1,-rect.top/rect.height));
   el.style.setProperty('--leave',String(v));
 }),[]);
 const pop=slug==='popcard';
 return <>
  <header className="pf-nav">
   <button aria-label={tr('Accueil','Home')} onClick={()=>navigate('/')}><Logo className="pf-logo"/></button>
   <button className="inner-lang" onClick={switchLanguage}>{tr('EN','FR')}</button>
   {pop?<a className="dc-pill-btn" href="/mon-espace">{tr('Mon espace','My account')}</a>:<a className="dc-pill-btn" href="/#expertises"><ArrowLeft size={16}/>{tr('Savoir-faire','Expertise')}</a>}
  </header>
  <section ref={scene} className={'scene pf-wrap entrance scene-'+slug}>
    <div className="scene-copy">
     <div className="scene-kicker"><i/>{pop?'Pop Card':'SALI DigiCom'}</div>
     <h1>{title.split(' ').map((w,i,a)=><React.Fragment key={i}><span><b style={{animationDelay:i*.085+'s'}}>{w}</b></span>{i<a.length-1?' ':''}</React.Fragment>)}<em>.</em></h1>
     <p>{lead}</p>
     {pop?<a className="dc-pill-btn" href="https://sali-popcard.netlify.app/inscription">{tr('Créer ma Pop Card','Create my Pop Card')} <ArrowUpRight size={18}/></a>:
     <button className="dc-pill-btn" onClick={()=>document.getElementById('demande')?.scrollIntoView({behavior:'instant'})}>{tr('Parler de mon projet','Discuss my project')} <ArrowUpRight size={18}/></button>}
    </div>
    <div className="scene-art">
      {children|| (slug==='branding'?<><div className="brand-fan">{['cap-sheet-1','gueliz-sheet-0','guide'].map(n=><img key={n} src={'/studio/'+n+'.jpg'} alt=""/>)}</div><Film slug={slug} title={title}/></>:<><div className="orbit"><Earth/><div className="orbit-track"><i/></div></div><Film slug={slug} title={title}/></>)}
    </div>
  </section>
 </>
}
export function Work({slug}:{slug:string}){
 const {navigate}=useRouter();
 return <><h2 className="pf-wrap work-heading">{tr('Nos réalisations','Our work')}</h2>
 <ProjectTunnel projects={projectsFor(slug)} open={p=>navigate('/projet/'+p.slug)} all={()=>navigate('/projets')}/></>
}
export function Steps({title,items,pics}:{title:string;items:string[][];pics:string[]}){
 const [active,set]=useState(0);
 const rows=useRef<Array<HTMLButtonElement|null>>([]);
 useEffect(()=>{
   // On mobile, follow the text below the pinned illustration.
   let previous=-1;
   const follow=()=>{
     const line=window.innerHeight*(window.innerWidth>900 ? .47 : .7);
     const i=rows.current.findIndex(el=>el && el.getBoundingClientRect().bottom>line);
     const next=i<0?items.length-1:i;
     if(next!==previous){previous=next;set(next)}
   };
   follow();
   window.addEventListener('scroll',follow,{passive:true});
   window.addEventListener('resize',follow);
   return ()=>{window.removeEventListener('scroll',follow);window.removeEventListener('resize',follow)};
 },[items]);
 return <section className="journey pf-wrap">
   <div className="journey-sticky"><h2>{title}</h2><div className="journey-pics">{pics.map((pic,i)=><img key={pic} src={pic} alt={items[i][0]} aria-hidden={i!==active} loading="lazy"/>)}</div></div>
   <div>{items.map(([label,body],i)=><button type="button" key={label} ref={el=>{rows.current[i]=el}} onClick={()=>set(i)} className={active===i?'selected':''} aria-pressed={active===i}><strong>{label}</strong><span>{body}</span></button>)}</div>
 </section>
}
