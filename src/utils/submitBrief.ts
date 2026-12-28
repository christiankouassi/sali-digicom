type Brief={formType:string;clientInfo:{name:string;email:string;phone?:string;company?:string};responses:{question:string;answer:unknown}[];message?:string};
// A missing SMTP configuration is explicit so we never duplicate a slow send.
export async function submitBrief(endpoint:string,brief:Brief){
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(brief),signal:AbortSignal.timeout(16000)});
 if(res.status===503 && (await res.json()).code==='SMTP_UNCONFIGURED'){
   const info=brief.clientInfo;
   const body=new URLSearchParams({'form-name':'SALI-DigiCom',service:brief.formType,name:info.name,email:info.email,phone:info.phone||'',company:info.company||'',message:brief.message||brief.responses.map(item=>item.question+' — '+String(item.answer)).join('\n')});
   const saved=await fetch('/__forms.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});
   if(!saved.ok)throw new Error('Form unavailable');
   return;
 }
 if(!res.ok || res.headers.get('content-type')?.includes('text/html') || (await res.json()).success!==true)throw new Error('Delivery failed');
}
