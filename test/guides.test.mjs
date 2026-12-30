import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import {GUIDES,GUIDE_FOR} from "../content/guides.ts";
test("qo'llanmalar: bo'lim, savol, audio va havolalar joyida",()=>{for(const g of GUIDES){const ids=g.sections.map(s=>s.id);assert.equal(new Set(ids).size,ids.length);for(const s of g.sections)for(const b of s.b){if(typeof b==="string"){assert.equal(b.split("**").length%2,1,b);continue}
 if("check" in b){assert.ok(b.check.o[b.check.a]&&b.check.why);assert.equal(new Set(b.check.o).size,b.check.o.length)}
 if("audio" in b)assert.ok(fs.existsSync(new URL(`../public/audio/guide/${b.audio}.mp3`,import.meta.url)),b.audio);
 if("table" in b)for(const r of b.table)assert.equal(r.length,b.table[0].length,b.table[0].join())}}
 for(const h of Object.values(GUIDE_FOR)){const [p,id]=h.split("#");assert.ok(GUIDES.find(g=>p==="/guides/"+g.slug)?.sections.some(s=>s.id===id),h)}});
