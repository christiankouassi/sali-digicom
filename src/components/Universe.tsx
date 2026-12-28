import React,{useRef,useState,useEffect} from 'react';
import {Play, X, ArrowUpRight} from 'lucide-react';
import {tr} from '../locale';
const clips=[
  {id:'web',img:'web',name:tr('Sites web','Websites'),path:'web'},
  {id:'ia',img:'ai-automation-v2',name:tr('IA & automatisation','AI & automation'),path:'ia-solutions'},
  {id:'content',img:'content',name:tr('Réseaux sociaux','Social media'),path:'social-media'}
];
export function Universe({open}:{open:(slug:string)=>void}){
  const [clip,select]=useState<typeof clips[number]>();
  const box=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    if(!clip)return;
    const previous=document.body.style.overflow;
    box.current?.showModal();
    document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=previous};
  },[clip]);
  return <>
    <div className="orbit">
      <div className="orbit-track" aria-hidden="true"><i/></div>
      <img className="earth" src="/universe/globe.webp" fetchPriority="high" alt={tr("La Terre vue depuis l’Afrique et l’Europe","Earth centred on Africa and Europe")}/>
      {clips.map(item=><button className={'sat sat-'+item.id} key={item.id} onClick={()=>select(item)} aria-haspopup="dialog" aria-label={tr("Lire l’aperçu vidéo · ","Play preview · ")+item.name}>
        <img src={'/universe/'+item.img+'.webp'} alt=""/>
        <span><i><Play size={15} fill="currentColor"/></i>{item.name}</span>
      </button>)}
    </div>
    <dialog className="cinema" ref={box} onClose={()=>select(undefined)} onClick={e=>{if(e.target===box.current)box.current.close()}}>
      {clip && <div>
        <header><strong>{clip.name}</strong><button aria-label={tr("Fermer","Close")} onClick={()=>box.current?.close()}><X/></button></header>
        <video src={'/universe/'+clip.id+'-apercu.mp4'} poster={'/universe/'+clip.img+'.webp'} controls playsInline autoPlay muted/>
        <footer><span>{tr("Aperçu sans son","Silent preview")} · 21 s</span><button onClick={()=>{box.current?.close();open(clip.path)}}>{tr("Découvrir la prestation","Explore service")} <ArrowUpRight size={17}/></button></footer>
      </div>}
    </dialog>
  </>
}
