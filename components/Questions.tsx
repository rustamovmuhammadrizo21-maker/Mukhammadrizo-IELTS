"use client";
import type {Item} from "@/lib/types"; import {Fragment} from "react";
type Review={answers:Record<string,string[]>;explain:Record<string,string>;marks:Record<string,boolean>};
const L=(i:number)=>String.fromCharCode(65+i);
export function Questions({item,offset,value,onChange,review}:{item:Item;offset:number;value:Record<string,string>;onChange?:(n:string,v:string)=>void;review?:Review}){
 const id=(n:number|string)=>`q-${item.id}-${n}`,num=(n:number|string)=>Number(n)+offset,ro=!!review;const cls=(n:number|string)=>review?(review.marks[n]?" ok":" bad"):"";
 const why=(n:number|string,g?:{options?:string[]})=>review&&<div className={"why"+cls(n)}><b>{review.marks[n]?"Correct.":`Correct answer: ${review.answers[n][0]}${g?.options?`, ${g.options[review.answers[n][0].charCodeAt(0)-65]??""}`:""}.`}</b> {review.explain?.[n]}</div>;
 return <div className="qs">{item.groups!.map((g,gi)=>{
  const ns=g.kind==="gaps"?(g.lines??[]).flatMap(l=>[...l.matchAll(/\[\[(\d+)\]\]/g)].map(m=>+m[1])):g.items!.map(i=>i.n);const a=num(ns[0]),b=num(ns[ns.length-1]);
  return <section key={gi} className="group"><h3>{a===b?`Question ${a}`:`Questions ${a}–${b}`}</h3><p className="instr">{g.head}</p>
  {g.kind==="match"&&<ol className="opts" type="A">{g.options!.map((o,i)=><li key={i}><b>{L(i)}</b>{o}</li>)}</ol>}
  {g.kind==="gaps"&&<div className="notes-box">{g.title&&<h4>{g.title}</h4>}{g.lines!.map((l,i)=>{if(l.startsWith("## "))return <h5 key={i}>{l.slice(3)}</h5>;const parts=l.split(/\[\[(\d+)\]\]/);
    return <div key={i} className="line"><p>{parts.map((p,k)=>k%2?<span key={k} className={"gap"+cls(p)}><label htmlFor={id(p)}>{num(p)}</label><input id={id(p)} value={value[p]??""} readOnly={ro} onChange={e=>onChange?.(p,e.target.value)} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} maxLength={60}/></span>:<Fragment key={k}>{p}</Fragment>)}</p>{parts.filter((_,k)=>k%2).map(n=><Fragment key={n}>{why(n)}</Fragment>)}</div>})}</div>}
  {(g.kind==="choice"||g.kind==="tfng")&&g.items!.map(q=>{const os=g.kind==="tfng"?g.labels!:q.o!;return <fieldset key={q.n} id={id(q.n)} tabIndex={-1} className={"q"+cls(q.n)}><legend><b>{num(q.n)}</b>{q.q}</legend><div className={g.kind==="tfng"?"radios row":"radios"}>{os.map((o,i)=>{const v=g.kind==="tfng"?o:L(i);return <label key={v}><input type="radio" name={id(q.n)} checked={value[q.n]===v} disabled={ro} onChange={()=>onChange?.(String(q.n),v)}/><span>{g.kind==="choice"&&<b>{v}</b>}{o}</span></label>})}</div>{why(q.n)}</fieldset>})}
  {g.kind==="match"&&g.items!.map(q=><div key={q.n} className={"q m"+cls(q.n)}><div className="mrow"><label htmlFor={id(q.n)}><b>{num(q.n)}</b>{q.q}</label><select id={id(q.n)} value={value[q.n]??""} disabled={ro} onChange={e=>onChange?.(String(q.n),e.target.value)}><option value="">–</option>{g.options!.map((_,i)=><option key={i}>{L(i)}</option>)}</select></div>{why(q.n,g)}</div>)}
  </section>})}</div>}
