import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';
import { useActiveClient } from '@/store/ActiveClientContext';
import { appFaviconSources } from '@/lib/appFavicon';

export function AppIcon({link,className='h-9 w-9'}:{link?:string;className?:string}) {
  const {selectedClientId,selectedContractId}=useActiveClient();
  const [settledLink,setSettledLink]=useState(link);
  useEffect(()=>{
    const timer=setTimeout(()=>setSettledLink(link),400);
    return ()=>clearTimeout(timer);
  },[link]);
  const sources=appFaviconSources(settledLink,selectedClientId||undefined,selectedContractId);
  return <ResolvedIcon key={sources.join('|')} sources={sources} className={className}/>;
}
function ResolvedIcon({sources,className}:{sources:string[];className:string}) {
  const [attempt,setAttempt]=useState(0);
  const [loaded,setLoaded]=useState(false);
  const source=sources[attempt];
  useEffect(()=>{
    if(!source||loaded)return;
    const timer=setTimeout(()=>setAttempt(value=>value+1),45000);
    return ()=>clearTimeout(timer);
  },[source,loaded]);
  return <span aria-hidden="true" className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white text-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300 ${className}`}>
    {!loaded&&<Monitor className="h-4 w-4"/>}
    {source&&<img key={source} src={source} alt="" referrerPolicy="no-referrer" loading="eager" onLoad={()=>setLoaded(true)} onError={()=>{setLoaded(false);setAttempt(value=>value+1);}} className={`absolute h-6 w-6 object-contain ${loaded?'opacity-100':'opacity-0'}`}/>}
  </span>;
}
