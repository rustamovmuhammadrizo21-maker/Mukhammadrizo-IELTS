import Link from "next/link"; import {BRAND,type Item,type Skill} from "@/lib/types";
/** Logo: M harfi to'rt chiziqdan (Listening, Reading, Writing, Speaking). Harakati globals.css'dagi .lm qoidalarida, uzluksiz */
const LM:[string,string][]=[["M25 73V36","#2350d8"],["M25 36L50 61","#4a7cf5"],["M50 61L75 36","#7ea6ff"],["M75 36V73","#c4d7ff"]];
export const LogoMark=({size=36}:{size?:number})=><svg className="lm" width={size} height={size} viewBox="0 0 100 100" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="1.500" y="1.500" width="97" height="97" rx="26" fill="#03060f" stroke="#2b4fae" strokeWidth="3"/><path d="M25 73V36L50 61 75 36V73" stroke="#1b2f66" strokeWidth="13"/>{LM.map(([d,c],i)=><path key={d} className={`lm-${i+1}`} d={d} pathLength={100} stroke={c} strokeWidth="13"/>)}<circle className="lm-r" cx="50" cy="31" r="8" stroke="#fff" strokeWidth="2"/><circle className="lm-d" cx="50" cy="31" r="8" fill="#fff"/></svg>;
export const Logo=({href="/"}:{href?:string})=><Link href={href} className="logo" aria-label={`${BRAND}, home`}><LogoMark/><span>Mukhammadrizo&apos;s <em>IELTS</em></span></Link>;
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
