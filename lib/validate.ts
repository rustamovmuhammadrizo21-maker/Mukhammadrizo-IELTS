import type {Item} from "./types";
const S=(x:unknown,max=5000):x is string=>typeof x==="string"&&x.trim().length>0&&x.length<=max;
/** Xato bo'lsa matn, to'g'ri bo'lsa mashq qaytaradi */
export function validateItem(r:unknown):Item|string{
 if(!r||typeof r!=="object"||Array.isArray(r))return "Provide one exercise object.";const x=r as Item;
 if(!S(x.id,40)||!/^[a-z0-9-]+$/.test(x.id))return "id: use lowercase letters, numbers and hyphens.";
 if(!["listening","reading","writing","speaking"].includes(x.skill))return "skill: use listening, reading, writing or speaking.";
 if(!S(x.title,120)||!S(x.topic,60))return "Fill in title and topic.";if(!(x.minutes>0&&x.minutes<=90))return "minutes: use a number from 1 to 90.";
 if(x.skill==="writing"){if(!S(x.prompt)||![1,2].includes(x.task!)||!x.minWords)return "Writing needs task (1 or 2), prompt and minWords.";return {...x,pool:"practice"}}
 if(x.skill==="speaking"){if(!Array.isArray(x.questions)||!x.questions.length||!x.questions.every(q=>S(q,300))||!x.answerSec||![1,2,3].includes(x.part!))return "Speaking needs part (1–3), questions and answerSec.";return {...x,pool:"practice"}}
 if(x.skill==="listening"&&(!S(x.audio)||!/^(\/audio\/|https:\/\/)/.test(x.audio)))return "audio: use a link that starts with https://.";
 if(x.skill==="reading"&&(!Array.isArray(x.passage)||!x.passage.length||!x.passage.every(p=>S(p?.t,8000))))return "passage: use the form [{\"t\":\"...\"}].";
 if(!Array.isArray(x.groups)||!x.groups.length||!x.answers)return "groups and answers are required.";const ns:string[]=[];
 for(const g of x.groups){if(!["gaps","choice","match","tfng"].includes(g.kind)||!S(g.head))return "Every group needs kind and head.";
  if(g.kind==="gaps"){if(!Array.isArray(g.lines)||!g.lines.every(l=>typeof l==="string"))return "gaps: a lines list is required.";for(const l of g.lines)for(const m of l.matchAll(/\[\[(\d+)\]\]/g))ns.push(m[1])}
  else{if(!Array.isArray(g.items)||!g.items.every(i=>i&&i.n>0&&S(i.q)))return g.kind+": an items list is required.";if(g.kind==="match"&&!Array.isArray(g.options))return "match: options are required.";if(g.kind==="tfng"&&!Array.isArray(g.labels))return "tfng: labels are required.";if(g.kind==="choice"&&!g.items.every(i=>Array.isArray(i.o)))return "choice: every question needs o (options).";ns.push(...g.items.map(i=>String(i.n)))}}
 for(const n of ns)if(!Array.isArray(x.answers[n])||!x.answers[n].length||!x.answers[n].every(a=>typeof a==="string"))return `Question ${n} has no answer. Use "${n}": ["answer"].`;
 if(new Set(ns).size!==ns.length)return "Question numbers are repeated.";
 return {...x,pool:"practice"}}
