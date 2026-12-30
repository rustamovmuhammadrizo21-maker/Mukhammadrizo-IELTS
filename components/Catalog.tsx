"use client";
import {useState} from "react"; import Link from "next/link"; import {Icon} from "./Icon"; import {SkillIcon} from "./ui"; import type {Skill} from "@/lib/types"; import {pl} from "@/lib/plural";
export type CatTab={id:Skill|"articles"|"guides";name:string;about:string;unit:string;total:number;minutes:number;href:string;cta:string;items:{t:string;m:string;min:number;h:string}[]};
/** Bosh sahifadagi katalog: tablar, raqamlangan ro'yxat va qora yon kartochka */
export function Catalog({tabs}:{tabs:CatTab[]}){const [i,setI]=useState(0);const t=tabs[i];
 return <><div className="pills" role="group" aria-label="Choose a section">{tabs.map((x,k)=><button key={x.id} type="button" aria-pressed={k===i} onClick={()=>setI(k)}>{x.id==="articles"||x.id==="guides"?<Icon n={x.id==="guides"?"guide":"book"} s={18}/>:<SkillIcon s={x.id}/>}{x.name}</button>)}</div>
 <div className="catalog"><ol className="lessons">{t.items.map((x,k)=><li key={x.t+k}><Link href={x.h}><i aria-hidden>{k+1}</i><span><b>{x.t}</b><small>{x.m}</small></span><em><Icon n="clock" s={15}/>{x.min} min</em></Link></li>)}</ol>
 <aside className="night sidecard"><p className="eyebrow">{t.name}</p><p className="sum">{pl(t.total,t.unit)}, {t.minutes} minutes</p><p className="muted">{t.about}</p><Link className="btn" href={t.href}><Icon n="play" s={20}/>{t.cta}</Link></aside></div></>}
