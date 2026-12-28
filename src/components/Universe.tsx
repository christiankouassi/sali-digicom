import {Earth} from './Earth';
import React,{useRef,useState,useEffect} from 'react';
import {Play, X, ArrowUpRight} from 'lucide-react';
import {tr} from '../locale';
const clips=[
  {id:'web',img:'web',name:tr('Sites web','Websites'),path:'web'},
  {id:'ia',img:'imtiaz-mobile',name:tr('IA & automatisation','AI & automation'),path:'ia-solutions'},
  {id:'content',img:'content',name:tr('Réseaux sociaux','Social media'),path:'social-media'},
  {id:'popcard',img:'digicom',name:'Pop Card',path:'popcard'}
];
function cover(id:string){
 return id==='imtiaz-mobile'?'/media/imtiaz-mobile.jpg':id==='digicom'?'/portfolio/popcard/digicom.png':'/universe/'+id+'.webp'
}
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
      <Earth/>
      {clips.map(item=><button className={'sat sat-'+item.id} key={item.id} onClick={()=>select(item)} aria-haspopup="dialog" aria-label={tr("Lire l’aperçu vidéo · ","Play preview · ")+item.name}>
        <img src={cover(item.img)} alt=""/>
        <span><i><Play size={15} fill="currentColor"/></i>{item.name}</span>
      </button>)}
    </div>
    <dialog className="cinema" ref={box} onClose={()=>select(undefined)} onClick={e=>{if(e.target===box.current)box.current.close()}}>
      {clip && <div>
        <header><strong>{clip.name}</strong><button aria-label={tr("Fermer","Close")} onClick={()=>box.current?.close()}><X/></button></header>
        <video src={'/universe/'+clip.id+'-apercu.mp4'} poster={cover(clip.img)} controls playsInline autoPlay muted/>
        <footer><span>{tr("Aperçu sans son","Silent preview")}</span><button onClick={()=>{box.current?.close();open(clip.path)}}>{tr("Découvrir la prestation","Explore service")} <ArrowUpRight size={17}/></button></footer>
      </div>}
    </dialog>
  </>
}
