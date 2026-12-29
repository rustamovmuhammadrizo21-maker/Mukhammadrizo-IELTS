import {useSyncExternalStore} from "react";
const L=new Set<()=>void>();let ver=0;const bump=()=>{ver++;L.forEach(f=>f())};
export const toHash=(p:string)=>{const [a,b]=p.split("?bolim=");const s=a.replace(/^\/admin\/baholash\//,"baholash-").replace(/^\/(test|natija)\//,"$1-").replace(/^\//,"")||"home";return "#"+s+(b?"-"+b:"")};
export const path=()=>{const h=location.hash.slice(1)||"home";const m=/^(test|natija|baholash)-(.+)$/.exec(h);if(m)return m[1]==="baholash"?"/admin/baholash/"+m[2]:`/${m[1]}/${m[2]}`;const s=/^mashq-(\w+)$/.exec(h);return s?"/mashq?bolim="+s[1]:h==="home"?"/":"/"+h};
export const go=(p:string,rep=false)=>{const h=toHash(p);if(location.hash===h)return bump();if(rep)location.replace(h);else location.hash=h};
addEventListener("hashchange",()=>{scrollTo(0,0);bump()});
export const useVer=()=>useSyncExternalStore(f=>{L.add(f);return()=>{L.delete(f)}},()=>ver);
export const usePathname=()=>{useVer();return path().split("?")[0]};const R={replace:(p:string)=>go(p,true),push:(p:string)=>go(p),refresh:bump};export const useRouter=()=>R;
export class Redirect{constructor(public to:string){}}
export const redirect=(p:string):never=>{throw new Redirect(p)};export const notFound=():never=>{throw new Redirect("/dashboard")};
