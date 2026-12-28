const language=new URLSearchParams(location.search).get('lang');
let saved='fr';
try {saved=sessionStorage.getItem('sali-lang')||'fr'} catch {}
export const en=language ? language==='en' : saved==='en';
document.documentElement.lang=en?'en':'fr';
try {sessionStorage.setItem('sali-lang',en?'en':'fr')} catch {}
export const tr=(fr:string,english:string)=>en?english:fr;
export const switchLanguage=()=>{
  const url=new URL(location.href);
  url.searchParams.set('lang',en?'fr':'en');
  location.assign(url);
};
export const staticPreview=location.hostname.endsWith('.chatgpt.site') || ['127.0.0.1','localhost'].includes(location.hostname);
