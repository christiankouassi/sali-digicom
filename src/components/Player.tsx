import React,{useEffect,useRef,useState} from 'react';
import {Pause,Play,Volume2,VolumeX} from 'lucide-react';
import {tr,en} from '../locale';

let preference:boolean|undefined;
try { if(sessionStorage.getItem('sali-audio')==='off')preference=false }catch{}
export function Player({film,title,modal=false}:{film:string;title:string;modal?:boolean}){
 const ref=useRef<HTMLVideoElement>(null);
 const [paused,pause]=useState(true),[muted,mute]=useState(preference===false);
 const requested=useRef(false);
 const resume=useRef(()=>{});
 useEffect(()=>{
  const v=ref.current!;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=modal,disposed=false,run=0,manualPlay=modal;
  v.muted=preference===false;
  const canPlay=()=>visible&&!document.hidden&&!requested.current&&(!reduce.matches||manualPlay)&&(modal||!document.querySelector('dialog[open],.dc-menu-overlay.is-open'));
  async function sync(){
   const id=++run;
   if(!canPlay()){v.pause();return}
   if(!v.paused)return;
   try{await v.play()}catch(e){
    if(disposed||run!==id||!canPlay()||(e as DOMException).name!=='NotAllowedError')return;
    v.muted=true;mute(true);
    try{await v.play()}catch{if(!disposed)pause(true)}
   }
  }
  resume.current=()=>{manualPlay=true;sync()};
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting&&entry.intersectionRatio>=.12;
   sync();
  },{threshold:[0,.12]});
  observer.observe(v);
  const overlay=new MutationObserver(()=>sync());
  if(!modal)overlay.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  const menu=document.getElementById('mobile-menu'); if(menu&&!modal)overlay.observe(menu,{attributes:true,attributeFilter:['class']});
  if(modal)sync();
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',sync);
  return ()=>{disposed=true;run++;observer.disconnect();overlay.disconnect();v.pause();document.removeEventListener('visibilitychange',sync);reduce.removeEventListener('change',sync)};
 },[film,modal]);
 function toggle(){
  const v=ref.current!;
  requested.current=!v.paused;
  if(requested.current)v.pause();else resume.current();
 }
 function sound(){
  const v=ref.current!;
  v.muted=!v.muted;preference=!v.muted;mute(v.muted);
  try{sessionStorage.setItem('sali-audio',v.muted?'off':'on')}catch{}
  if(!requested.current&&v.paused)resume.current();
 }
 const audioLabel=muted?tr('Activer le son','Sound on'):tr('Couper le son','Mute');
 const playLabel=paused?tr('Lecture','Play'):tr('Pause','Pause');
 return <div className="sali-player">
   <video playsInline loop preload={modal?'auto':'none'} ref={ref} poster={'/films/'+film+'-cover.jpg'} src={'/films/'+film+'.mp4'} aria-label={title}
     onPlay={()=>pause(false)} onPause={()=>pause(true)} onVolumeChange={e=>mute(e.currentTarget.muted)}>
    <track kind="subtitles" src={'/films/'+film+'.en.vtt'} label="English" srcLang="en" default={en}/>
   </video>
   <div className="sali-controls">
    <button onClick={toggle} aria-label={playLabel} title={playLabel}>{paused?<Play fill="currentColor"/>:<Pause fill="currentColor"/>}</button>
    <button onClick={sound} aria-label={audioLabel} title={audioLabel}>{muted?<VolumeX/>:<Volume2/>}</button>
   </div>
 </div>
}
