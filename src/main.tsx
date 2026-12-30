import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

const path=location.pathname;
const card=/^\/(app\/|p\/|production\/|apercu\/?$|conditions\/?$)/.test(path);
async function start(){
 if(card){
   document.title='SALI DigiCom · Pop Card';
   const {default:Cards}=await import('./card/App');
   createRoot(document.getElementById('root')!).render(<Cards/>);
 }else{
   const {default:App}=await import('./App');
   createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
 }
}
start();
