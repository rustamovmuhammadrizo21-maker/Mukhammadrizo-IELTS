"use client";
import {useEffect,useState,useTransition} from "react";
/** Tanlangan zahoti saqlanadi. Saqlanmasa, oldingi qiymatga qaytadi va buni aytadi */
export function AutoSelect({action,name,label,value,options}:{action:(f:FormData)=>Promise<void>;name:string;label:string;value:number;options:[number,string][]}){const [v,setV]=useState(value);const [msg,setMsg]=useState("");const [busy,go]=useTransition();useEffect(()=>setV(value),[value]);
 const change=(n:number)=>{setV(n);setMsg("");go(async()=>{try{const f=new FormData();f.set(name,String(n));await action(f);setMsg("Saved")}catch{setV(value);setMsg("Not saved, try again")}})};
 return <div className="target"><label>{label} <select name={name} value={v} onChange={e=>change(Number(e.target.value))}>{options.map(([x,t])=><option key={x} value={x}>{t}</option>)}</select></label><span role="status">{busy?"Saving…":msg}</span></div>}
