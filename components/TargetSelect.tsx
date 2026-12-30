"use client";
import {useEffect,useState,useTransition} from "react"; import {setTarget} from "@/app/actions";
/** Tanlangan zahoti saqlanadi. Saqlanmasa, oldingi qiymatga qaytadi va buni aytadi */
export function TargetSelect({value}:{value:number}){const [v,setV]=useState(value);const [msg,setMsg]=useState("");const [busy,go]=useTransition();useEffect(()=>setV(value),[value]);
 const change=(n:number)=>{setV(n);setMsg("");go(async()=>{try{const f=new FormData();f.set("target",String(n));await setTarget(f);setMsg("Saqlandi")}catch{setV(value);setMsg("Saqlanmadi, qayta urinib ko‘ring")}})};
 return <div className="target"><label>Maqsad ball <select name="target" value={v} onChange={e=>change(Number(e.target.value))}>{[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9].map(x=><option key={x} value={x}>{x.toFixed(1)}</option>)}</select></label><span role="status">{busy?"Saqlanmoqda…":msg}</span></div>}
