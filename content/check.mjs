import {items,mocks,scripts} from "./index.mjs"; import fs from "fs";
let bad=0;const e=(...a)=>{bad++;console.log("XATO",...a)};
for(const it of items.filter(x=>x.groups)){const ns=[];
 for(const g of it.groups){ if(g.kind==="gaps")for(const l of g.lines)for(const m of l.matchAll(/\[\[(\d+)\]\]/g))ns.push(+m[1]); else for(const q of g.items){ns.push(q.n);const a=it.answers[q.n]?.[0];const ok=g.kind==="tfng"?g.labels.includes(a):a&&a.charCodeAt(0)-65<(g.options||q.o).length;if(!ok)e(it.id,q.n,a)}}
 const k=Object.keys(it.answers).map(Number);if(ns.join()!==k.join())e(it.id,ns,k);for(const n of k)if(!it.explain[n])e(it.id,"izoh",n);
 if(it.passage){const t=it.passage.map(p=>p.t).join(" ");console.log(it.id,t.split(/\s+/).length,"so'z");for(const g of it.groups)if(g.kind==="gaps")for(const l of g.lines)for(const m of l.matchAll(/\[\[(\d+)\]\]/g))if(!t.toLowerCase().includes(it.answers[m[1]][0].toLowerCase()))e(it.id,m[1])}}
for(const m of mocks)for(const s of m.sections){let c=0;for(const i of s.items){const it=items.find(x=>x.id===i);if(!it)e(i);c+=Object.keys(it.answers||{}).length}console.log(m.id,s.skill,c)}
if(process.env.TTS_OUT)fs.writeFileSync(process.env.TTS_OUT,JSON.stringify(scripts));
console.log(bad?bad+" xato":"OK");
