"use client"; import {useState} from "react"; import type {Check} from "@/content/guides";
/** Qo'llanma ichidagi kichik savol: javob shu zahoti tekshiriladi, natija saqlanmaydi */
export function GuideCheck({c,id}:{c:Check;id:string}){const [v,setV]=useState<number|null>(null);const ok=v===c.a;
 return <fieldset className="q gcheck"><legend>{c.q}</legend><div className="radios">{c.o.map((o,i)=><label key={o} className={v===null?"":i===c.a&&ok?"ok":i===v?"bad":""}><input type="radio" name={id} checked={v===i} onChange={()=>setV(i)}/><span>{o}</span></label>)}</div><p className="fb" aria-live="polite">{v===null?"Choose an answer.":ok?<><b className="g">Correct.</b> {c.why}</>:<><b className="b">Not quite.</b> Look again and choose another answer.</>}</p></fieldset>}
