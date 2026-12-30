import Link from "next/link"; import {BRAND,type Item,type Skill} from "@/lib/types";
export const Logo=({href="/"}:{href?:string})=><Link href={href} className="logo" aria-label={`${BRAND}, home`}><svg width="34" height="34" viewBox="0 0 36 36" aria-hidden><rect x=".5" y=".5" width="35" height="35" rx="10" fill="#03060f" stroke="#2b4fae"/><path d="M8 26l7-7 5 4 8-12" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/><circle cx="28" cy="11" r="4" fill="#6b97ff"/></svg><span>Mukhammadrizo&apos;s <em>IELTS</em></span></Link>;
/** Belgi: 0–9 band chizg'ichi */
export function Ruler({value,target,label}:{value:number|null;target?:number;label?:string}){
 const x=(v:number)=>12+v*(576/9);
 return <svg className="ruler" viewBox="0 0 600 64" role="img" aria-label={`${label??"Band"}: ${value??"none yet"}${target?`, target ${target}`:""}`}>
  <line x1={12} x2={588} y1={30} y2={30} className="r-base"/>{value!=null&&<line x1={12} x2={x(value)} y1={30} y2={30} className="r-fill"/>}
  {Array.from({length:19},(_,i)=>{const v=i/2,big=i%2===0;return <g key={i}><line x1={x(v)} x2={x(v)} y1={big?22:26} y2={30} className="r-tick"/>{big&&<text x={x(v)} y={54} textAnchor="middle">{v}</text>}</g>})}
  {target!=null&&<path d={`M${x(target)-7} 4h14l-7 12z`} className="r-target"/>}{value!=null&&<circle cx={x(value)} cy={30} r={8} className="r-dot"/>}</svg>}
export const SkillIcon=({s}:{s:Skill})=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{{listening:<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>,reading:<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>,writing:<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3M13 20h7"/>,speaking:<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>}[s]}</svg>;
export const partName=(it:Pick<Item,"skill"|"part"|"task">)=>it.task?`Task ${it.task}`:it.skill==="reading"?`Passage ${it.part}`:`Part ${it.part}`;
export const date=(d:Date|string)=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Tashkent"}).format(new Date(d));
/** YYYY-MM-DD -> 31 Dec 2026 */
export const dayName=(s:string)=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(s+"T00:00:00Z"));
export const band=(v:number|string|null|undefined)=>v==null?"–":Number(v).toFixed(1);
