import type {Item,ItemResult,Skill} from "./types";
const L=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[11,4],[8,3.5],[6,3],[4,2.5],[3,2],[1,1]];
const R=[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[3,2],[1,1]];
export const rawToBand=(skill:Skill,raw:number)=>(skill==="listening"?L:R).find(([m])=>raw>=m)?.[1]??0;
/** IELTS yaxlitlash: .25 -> .5, .75 -> keyingi butun */
export const roundBand=(x:number)=>Math.floor(x*2+0.5+1e-9)/2;
export const normalize=(s:string)=>s.toLowerCase().replace(/[‘’ʻ`]/g,"'").replace(/£|\$|,/g,"").replace(/\s*-\s*/g,"-").replace(/[.\s]+$/,"").replace(/\s+/g," ").trim();
export function gradeItem(it:Item,given:Record<string,string>={}):ItemResult{
 const marks:Record<string,boolean>={},kinds:Record<string,[number,number]>={};let correct=0,total=0;
 for(const g of it.groups??[]){
  const ns=g.kind==="gaps"?(g.lines??[]).flatMap(l=>[...l.matchAll(/\[\[(\d+)\]\]/g)].map(m=>m[1])):(g.items??[]).map(i=>String(i.n));
  for(const n of ns){const ok=(it.answers?.[n]??[]).some(a=>normalize(a)===normalize(given[n]??""));marks[n]=ok;total++;if(ok)correct++;const k=kinds[g.kind]??=[0,0];k[1]++;if(ok)k[0]++}}
 return {skill:it.skill,correct,total,marks,kinds};
}
export const countQ=(it:Item)=>Object.keys(it.answers??{}).length;
export const words=(t:string)=>(t.trim().match(/\S+/g)??[]).length;
