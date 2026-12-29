import type {Item} from "./types";
const S=(x:unknown,max=5000):x is string=>typeof x==="string"&&x.trim().length>0&&x.length<=max;
/** Xato bo'lsa matn, to'g'ri bo'lsa mashq qaytaradi */
export function validateItem(r:unknown):Item|string{
 if(!r||typeof r!=="object"||Array.isArray(r))return "Bitta mashq obyekti kerak.";const x=r as Item;
 if(!S(x.id,40)||!/^[a-z0-9-]+$/.test(x.id))return "id: kichik lotin harflari, raqam va chiziqcha.";
 if(!["listening","reading","writing","speaking"].includes(x.skill))return "skill: listening, reading, writing yoki speaking.";
 if(!S(x.title,120)||!S(x.topic,60))return "title va topic to‘ldirilsin.";if(!(x.minutes>0&&x.minutes<=90))return "minutes: 1 dan 90 gacha.";
 if(x.skill==="writing"){if(!S(x.prompt)||![1,2].includes(x.task!)||!x.minWords)return "Writing uchun task (1 yoki 2), prompt va minWords kerak.";return {...x,pool:"practice"}}
 if(x.skill==="speaking"){if(!Array.isArray(x.questions)||!x.questions.length||!x.questions.every(q=>S(q,300))||!x.answerSec||![1,2,3].includes(x.part!))return "Speaking uchun part (1–3), questions va answerSec kerak.";return {...x,pool:"practice"}}
 if(x.skill==="listening"&&(!S(x.audio)||!/^(\/audio\/|https:\/\/)/.test(x.audio)))return "audio: https:// bilan boshlanadigan havola kerak.";
 if(x.skill==="reading"&&(!Array.isArray(x.passage)||!x.passage.length||!x.passage.every(p=>S(p?.t,8000))))return "passage: [{\"t\":\"...\"}] ko‘rinishida bo‘lsin.";
 if(!Array.isArray(x.groups)||!x.groups.length||!x.answers)return "groups va answers kerak.";const ns:string[]=[];
 for(const g of x.groups){if(!["gaps","choice","match","tfng"].includes(g.kind)||!S(g.head))return "Har bir guruhda kind va head bo‘lsin.";
  if(g.kind==="gaps"){if(!Array.isArray(g.lines)||!g.lines.every(l=>typeof l==="string"))return "gaps: lines ro‘yxati kerak.";for(const l of g.lines)for(const m of l.matchAll(/\[\[(\d+)\]\]/g))ns.push(m[1])}
  else{if(!Array.isArray(g.items)||!g.items.every(i=>i&&i.n>0&&S(i.q)))return g.kind+": items ro‘yxati kerak.";if(g.kind==="match"&&!Array.isArray(g.options))return "match: options kerak.";if(g.kind==="tfng"&&!Array.isArray(g.labels))return "tfng: labels kerak.";if(g.kind==="choice"&&!g.items.every(i=>Array.isArray(i.o)))return "choice: har savolda o (variantlar) kerak.";ns.push(...g.items.map(i=>String(i.n)))}}
 for(const n of ns)if(!Array.isArray(x.answers[n])||!x.answers[n].length||!x.answers[n].every(a=>typeof a==="string"))return `${n}-savol javobi yo‘q. Ko‘rinishi: "${n}": ["javob"].`;
 if(new Set(ns).size!==ns.length)return "Savol raqamlari takrorlangan.";
 return {...x,pool:"practice"}}
