import "server-only"; import {one,q} from "./db"; import {gradeItem,rawToBand,roundBand,words} from "./score"; import type {Attempt,Answers,Eval,Item,Mock,Result,Section,Skill} from "./types";
export const getAttempt=(id:string)=>/^[0-9a-f-]{36}$/.test(id)?one<Attempt>("select * from attempts where id=$1",[id]):Promise.resolve(undefined);
export async function getItems(ids:string[]){const r=await q<{data:Item}>("select data from items where id=any($1)",[ids]);return ids.map(i=>r.find(x=>x.data.id===i)?.data).filter(Boolean) as Item[]}
/** Javob, izoh va transkript brauzerga imtihon paytida yuborilmaydi */
export const publicItem=({answers,explain,transcript,...x}:Item):Item=>x;
export async function startAttempt(uid:number,kind:string,ref:string,timed:boolean){
 let title:string,sections:Section[];
 if(kind==="mock"){const m=await one<{data:Mock}>("select data from mocks where id=$1 and published",[ref]);if(!m)return null;title=m.data.title;sections=m.data.sections}
 else{const it=(await one<{data:Item}>("select data from items where id=$1 and published and pool='practice'",[ref]))?.data;if(!it)return null;title=it.title;sections=[{skill:it.skill,minutes:timed&&it.skill!=="speaking"&&it.skill!=="listening"?it.minutes:0,items:[it.id]}]}
 const open=await one<{id:string}>("select id from attempts where user_id=$1 and kind=$2 and ref=$3 and finished_at is null and created_at>now()-interval '2 days' order by created_at desc limit 1",[uid,kind,ref]);
 if(open&&kind==="mock")return open.id;
 return (await one<{id:string}>("insert into attempts(user_id,kind,ref,title,sections) values($1,$2,$3,$4,$5) returning id",[uid,kind,ref,title,JSON.stringify(sections)]))!.id}
export function expired(a:Attempt){const s=a.sections[a.section];return !!(s?.minutes&&a.section_started&&Date.now()>+new Date(a.section_started)+s.minutes*60000+30000)}
/** Faqat joriy bo'limning savollari, cheklangan hajmda */
export function cleanAnswers(a:Attempt,raw:unknown):Answers{const out:Answers={};if(!raw||typeof raw!=="object")return out;
 for(const id of a.sections[a.section]?.items??[]){const v=(raw as Record<string,unknown>)[id];if(!v||typeof v!=="object")continue;out[id]={};
  for(const [k,x] of Object.entries(v).slice(0,60))if(/^(\d{1,2}|text)$/.test(k)&&typeof x==="string")out[id][k]=x.slice(0,k==="text"?12000:120)}return out}
export async function saveAnswers(a:Attempt,raw:unknown){if(expired(a))return;const c=cleanAnswers(a,raw);if(Object.keys(c).length)await q("update attempts set answers=answers||$2 where id=$1 and finished_at is null and section=$3",[a.id,c,a.section])}
export async function advance(a:Attempt){
 if(a.section<a.sections.length-1){await q("update attempts set section=section+1,section_started=null where id=$1 and section=$2 and finished_at is null",[a.id,a.section]);return false}
 const fresh=(await getAttempt(a.id))!;const items=await getItems(a.sections.flatMap(s=>s.items));const result:Result={items:{},bands:{}};
 for(const it of items)if(it.groups)result.items[it.id]=gradeItem(it,fresh.answers[it.id]);
 if(a.kind==="mock")for(const s of a.sections)if(s.skill==="listening"||s.skill==="reading")result.bands[s.skill]=rawToBand(s.skill,s.items.reduce((n,i)=>n+(result.items[i]?.correct??0),0));
 const done=await one("update attempts set finished_at=now(),result=$2 where id=$1 and finished_at is null returning id",[a.id,result]);if(!done)return true;
 for(const s of a.sections){
  if(s.skill==="writing")for(const id of s.items){const n=words(fresh.answers[id]?.text??"");await mk(a,id,"writing",n<20)}
  if(s.skill==="speaking"){const r=await one<{n:number}>("select count(*)::int n from recordings where attempt_id=$1 and item_id=any($2)",[a.id,s.items]);await mk(a,"speaking","speaking",!r!.n)}}
 return true}
const mk=(a:Attempt,item:string,skill:Skill,empty:boolean)=>q("insert into evals(attempt_id,user_id,item_id,skill,status,band) values($1,$2,$3,$4,$5,$6) on conflict do nothing",[a.id,a.user_id,item,skill,empty?"empty":"pending",empty?0:null]);
export function bandsOf(a:Pick<Attempt,"sections"|"result">,evals:Eval[],items:Item[]){
 const b:Partial<Record<Skill,number>>={...a.result?.bands};
 for(const s of a.sections){
  if(s.skill==="writing"){const es=s.items.map(i=>({e:evals.find(e=>e.item_id===i),w:items.find(x=>x.id===i)?.task===2?2:1}));if(es.every(x=>x.e?.band!=null))b.writing=roundBand(es.reduce((n,x)=>n+Number(x.e!.band)*x.w,0)/es.reduce((n,x)=>n+x.w,0))}
  if(s.skill==="speaking"){const e=evals.find(e=>e.item_id==="speaking");if(e?.band!=null)b.speaking=Number(e.band)}}
 const v=Object.values(b);return {bands:b,overall:v.length===4?roundBand(v.reduce((x,y)=>x+y,0)/4):null}}
