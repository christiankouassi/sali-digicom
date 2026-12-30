import React,{useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowLeft} from 'lucide-react';
import {tr,switchLanguage} from '../locale';
import {useRouter} from '../utils/router';
import {Player} from './Player';
import Logo from './Logo';

import {projectsFor} from '../data/portfolioProjects';
import {ProjectTunnel} from './ProjectTunnel';

const films:Record<string,string>={branding:'identite',web:'web','ia-solutions':'ia','social-media':'content',popcard:'popcard'};
export function ServiceScene({slug,title,lead}:{slug:string;title:string;lead:string}){
 const {navigate}=useRouter();
 const pop=slug==='popcard';
 return <>
  <header className="pf-nav">
   <button aria-label={tr('Accueil','Home')} onClick={()=>navigate('/')}><Logo className="pf-logo"/></button>
   <button className="inner-lang" onClick={switchLanguage}>{tr('EN','FR')}</button>
   {pop?<a className="dc-pill-btn" href="/mon-espace">{tr('Mon espace','My account')}</a>:<a className="dc-pill-btn" href="/#expertises"><ArrowLeft size={16}/>{tr('Savoir-faire','Expertise')}</a>}
  </header>
  <section className={'scene pf-wrap entrance scene-'+slug}>
    <div className="scene-copy">

     <h1>{title.split(' ').map((w,i,a)=><React.Fragment key={i}><span><b style={{animationDelay:i*.085+'s'}}>{w}</b></span>{i<a.length-1?' ':''}</React.Fragment>)}<em>.</em></h1>
     <p>{lead}</p>
     {pop?<a className="dc-pill-btn" href="/mon-espace?service=popcard">{tr('Créer ma Pop Card','Create my Pop Card')} <ArrowUpRight size={18}/></a>:
     <button className="dc-pill-btn" onClick={()=>document.getElementById('demande')?.scrollIntoView({behavior:'instant'})}>{tr('Parler de mon projet','Discuss my project')} <ArrowUpRight size={18}/></button>}
    </div>
  </section>
  <div className="dc-container-inset film-wide"><Player title={title} film={films[slug]}/></div>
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
