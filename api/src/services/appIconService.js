const dns = require('node:dns/promises');
const http = require('node:http');
const https = require('node:https');

function publicIPv4(address) {
  const parts=address.split('.').map(Number);
  if(parts.length!==4||parts.some(n=>!Number.isInteger(n)||n<0||n>255))return false;
  const [a,b]=parts;
  return !(a===0||a===10||a===127||a>=224||(a===100&&b>=64&&b<=127)||(a===169&&b===254)||(a===172&&b>=16&&b<=31)||(a===192&&(b===168||b===0))||(a===198&&(b===18||b===19))||(a===192&&b===2)||(a===198&&b===51)||(a===203&&b===0));
}
function safeUrl(value,base) {
  const url=new URL(value,base);
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password||!['','80','443'].includes(url.port)||url.hostname==='localhost'||url.hostname.endsWith('.localhost'))throw new Error('URL inválida');
  url.hash='';return url;
}
async function requestPublic(value,limit=512*1024,redirects=3) {
  const url=safeUrl(value);
  const addresses=await Promise.race([dns.lookup(url.hostname,{all:true}),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(new Error('DNS timeout')),4000);timer.unref();})]);
  const v4=addresses.filter(row=>row.family===4);
  if(!v4.length||v4.some(row=>!publicIPv4(row.address)))throw new Error('Destino indisponível');
  const pinned=v4[0].address;
  const result=await new Promise((resolve,reject)=>{
    const req=(url.protocol==='https:'?https:http).get(url,{headers:{'User-Agent':'GestorLogan/1.8 favicon','Accept':'text/html,application/json,image/*;q=0.9','Accept-Encoding':'identity'},lookup:(_host,options,callback)=>options?.all?callback(null,[{address:pinned,family:4}]):callback(null,pinned,4)},res=>{
      if([301,302,303,307,308].includes(res.statusCode)&&res.headers.location){res.resume();resolve({redirect:new URL(res.headers.location,url).href});return;}
      if(res.statusCode!==200){res.resume();reject(new Error('Recurso indisponível'));return;}
      const chunks=[];let length=0;
      res.on('data',chunk=>{length+=chunk.length;if(length>limit){res.destroy();reject(new Error('Recurso muito grande'));}else chunks.push(chunk);});
      res.on('end',()=>resolve({url:url.href,body:Buffer.concat(chunks),type:String(res.headers['content-type']||'').split(';')[0].toLowerCase()}));res.on('error',reject);
    });
    const timer=setTimeout(()=>req.destroy(new Error('Tempo excedido')),4500);
    req.on('close',()=>clearTimeout(timer));req.on('error',reject);
  });
  if(result.redirect){if(!redirects)throw new Error('Redirecionamentos excedidos');return requestPublic(result.redirect,limit,redirects-1);}
  return result;
}
const decode=value=>value.replace(/&amp;/gi,'&').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)));
function pageLinks(html,pageUrl) {
  const tags=html.match(/<link\b[^>]*>/gi)||[];
  const icons=[],manifests=[];
  let base=pageUrl;
  const baseTag=html.match(/<base\b[^>]*href\s*=\s*["']([^"']+)["']/i);
  if(baseTag)try{base=safeUrl(decode(baseTag[1]),pageUrl).href;}catch{}
  for(const tag of tags){
    const attrs={};for(const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))attrs[match[1].toLowerCase()]=decode(match[2]??match[3]??match[4]);
    if(!attrs.href)continue;
    let href;try{href=safeUrl(attrs.href,base).href;}catch{continue;}
    const rel=(attrs.rel||'').toLowerCase().split(/\s+/);
    if(rel.includes('icon')||rel.includes('apple-touch-icon')){
      const isSvg = href.toLowerCase().includes('.svg') || (attrs.type||'').includes('svg');
      const isApple = rel.includes('apple-touch-icon');
      const sizeNum = parseInt(attrs.sizes || '', 10) || (isApple ? 180 : 0);
      const score = isSvg ? 1000 : isApple ? 500 + sizeNum : sizeNum;
      icons.push({ href, score });
    }
    if(rel.includes('manifest'))manifests.push(href);
  }
  const sortedIcons = [...new Map(icons.sort((a,b)=>b.score-a.score).map(i=>[i.href,i.href])).values()].slice(0,6);
  return {icons:sortedIcons,manifests:[...new Set(manifests)].slice(0,3)};
}
function imageType(body,type) {
  if(body.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'image/png';
  if(body.subarray(0,4).equals(Buffer.from([0,0,1,0])))return 'image/x-icon';
  if(body.subarray(0,3).equals(Buffer.from([255,216,255])))return 'image/jpeg';
  if(/^GIF8[79]a$/.test(body.subarray(0,6).toString()))return 'image/gif';
  if(body.subarray(0,4).toString()==='RIFF'&&body.subarray(8,12).toString()==='WEBP')return 'image/webp';
  if(type==='image/svg+xml'&&/<svg\b/i.test(body.subarray(0,4096).toString()))return 'image/svg+xml';
  return null;
}
async function discoverIcon(origin,fetcher=requestPublic) {
  const started=Date.now();
  const resource=(...args)=>{if(Date.now()-started>20000)throw new Error('Busca excedeu o prazo');return fetcher(...args);};
  const candidates=[];let links={icons:[],manifests:[]};
  try{const page=await resource(origin,256*1024);links=pageLinks(page.body.toString(),page.url||origin);candidates.push(...links.icons);}catch{}
  async function tryImages(values){for(const value of values){try{const file=await resource(value,512*1024);const type=imageType(file.body,file.type);if(type)return {body:file.body,type,url:file.url||value};}catch{}}return null;}
  let icon=await tryImages(candidates);if(icon)return icon;
  for(const href of links.manifests){
    try{
      const file=await resource(href,128*1024);const manifest=JSON.parse(file.body.toString());
      const icons=Array.isArray(manifest.icons)?manifest.icons:[];
      const urls=icons.filter(item=>typeof item.src==='string').sort((a,b)=>(parseInt(b.sizes,10)||0)-(parseInt(a.sizes,10)||0)).slice(0,3).flatMap(item=>{try{return [safeUrl(item.src,file.url||href).href];}catch{return [];}});
      icon=await tryImages(urls);if(icon)return icon;
    }catch{}
  }
  const conventional=[
    '/apple-touch-icon.png','/assets/favicon/apple-touch-icon.png',
    '/favicon.svg','/assets/favicon/favicon.svg',
    '/favicon.png','/assets/favicon/favicon.png',
    '/favicon.ico','/assets/favicon/favicon.ico',
  ].map(path=>new URL(path,origin).href);
  icon=await tryImages(conventional);if(icon)return icon;
  return null;
}
const cache=new Map(),pending=new Map();
async function getIcon(value) {
  const origin=safeUrl(value).origin;
  const entry=cache.get(origin);if(entry&&entry.expires>Date.now())return entry.icon;
  if(pending.has(origin))return pending.get(origin);
  if(pending.size>=16)throw new Error('Busca ocupada');
  const work=discoverIcon(origin).then(icon=>{
    if(cache.size>=256)cache.delete(cache.keys().next().value);
    cache.set(origin,{icon,expires:Date.now()+(icon?6*3600000:60000)});return icon;
  }).finally(()=>pending.delete(origin));
  pending.set(origin,work);return work;
}
module.exports={getIcon,discoverIcon,pageLinks,imageType,publicIPv4,safeUrl};
