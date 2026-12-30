"use client";
import {useState} from "react"; import {roundBand} from "@/lib/score";
export function GradeScores({crit,init}:{crit:{id:string;name:string}[];init:Record<string,number>}){const [s,set]=useState<Record<string,number>>(()=>Object.fromEntries(crit.map(c=>[c.id,init[c.id]??6])));const v=Object.values(s);
 return <><div className="critgrid">{crit.map(c=><label key={c.id}>{c.name}<select name={c.id} value={s[c.id]} onChange={e=>set({...s,[c.id]:Number(e.target.value)})}>{Array.from({length:19},(_,i)=>i/2).map(n=><option key={n} value={n}>{n.toFixed(1)}</option>)}</select></label>)}</div><p>Overall band: <b>{roundBand(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1)}</b></p></>}
