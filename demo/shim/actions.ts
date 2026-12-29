import {go,Redirect} from "./router";import {save,store} from "./db";import {startAttempt} from "../../lib/attempts";import {roundBand} from "../../lib/score";import {validateItem} from "../../lib/validate";
const s=(f:FormData,k:string)=>String(f.get(k)??"").trim();
export async function start(f:FormData){const id=await startAttempt(1,s(f,"kind"),s(f,"ref"),f.get("timed")==="1");go(id?"/test/"+id:"/dashboard")}
export async function setTarget(f:FormData){store.target=s(f,"target");save();go("/dashboard")}
export async function togglePublish(f:FormData){const id=s(f,"id");store.hidden=store.hidden.includes(id)?store.hidden.filter(x=>x!==id):[...store.hidden,id];save();go("/admin")}
export async function addItem(_:unknown,f:FormData){let r;try{r=JSON.parse(s(f,"json"))}catch{return {error:"JSON o‘qilmadi. Vergul va qavslarni tekshiring."}}const v=validateItem(r);if(typeof v==="string")return {error:v};store.extra.push(v);save();go("/admin");return {ok:`“${v.title}” mashqlarga qo‘shildi.`}}
export async function resetPassword(){return {error:"Ko‘rib chiqish nusxasida hisoblar yo‘q."}}
export async function gradeEval(f:FormData){const e=store.evals.find(e=>e.id===Number(f.get("id")));if(!e)return;const c=e.skill==="writing"?["task","coherence","lexical","grammar"]:["fluency","lexical","grammar","pronunciation"];const o=Object.fromEntries(c.map(k=>[k,Number(f.get(k))]));const v=Object.values(o);Object.assign(e,{status:"done",source:"teacher",scores:o,band:roundBand(v.reduce((a,b)=>a+b,0)/v.length),feedback:{summary:s(f,"summary")}});save();go("/admin")}
export const logout=async()=>go("/"),login=async()=>null,register=async()=>null;
