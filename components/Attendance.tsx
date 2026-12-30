"use client";
import {useOptimistic,useState,useTransition} from "react"; import {mark,markRest} from "@/app/center-actions"; import type {FormState} from "@/lib/types";
type S="present"|"late"|"absent";type Row={id:number;name:string;status:S|null};const L:[S,string][]=[["present","Keldi"],["late","Kechikdi"],["absent","Kelmadi"]];
export function Attendance({group,date,rows,locked}:{group:number;date:string;rows:Row[];locked:boolean}){
 const [opt,add]=useOptimistic(rows,(r:Row[],c:{id:number|null;s:S|null})=>r.map(x=>c.id===null?(x.status?x:{...x,status:"present" as S}):x.id===c.id?{...x,status:c.s}:x));const [err,setErr]=useState("");const [busy,go]=useTransition();
 const run=(c:{id:number|null;s:S|null},f:()=>Promise<FormState>)=>{setErr("");go(async()=>{add(c);try{const r=await f();if(r?.error)setErr(r.error)}catch{setErr("Saqlanmadi. Internetni tekshirib, qayta belgilang.")}})};
 const left=opt.filter(r=>!r.status).length;
 return <div className="att">{err&&<p className="error" role="alert">{err}</p>}<ul className="list">{opt.map(r=><li key={r.id} className="arow"><b>{r.name}</b><div className="seg" role="group" aria-label={r.name}>{L.map(([k,t])=><button key={k} type="button" className={k} aria-pressed={r.status===k} disabled={locked} onClick={()=>run({id:r.id,s:r.status===k?null:k},()=>mark(group,date,r.id,r.status===k?null:k))}>{t}</button>)}</div></li>)}</ul>
  <div className="btns afoot"><p className="muted" role="status">{busy?"Saqlanmoqda…":left?`${left} o‘quvchi belgilanmagan`:"Hammasi belgilangan"}</p>{!locked&&left>0&&<button type="button" className="btn small" onClick={()=>run({id:null,s:null},()=>markRest(group,date))}>{left===opt.length?"Hammasi keldi":"Qolganlarning hammasi keldi"}</button>}</div></div>}
