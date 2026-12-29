import l from "./listening.mjs"; import r from "./reading.mjs"; import ws from "./writing_speaking.mjs";
const uz=t=>t.replace(/([oOgG])'/g,"$1‘").replace(/'(?=[a-z])/g,"’");
const fix=x=>x.explain?{...x,explain:Object.fromEntries(Object.entries(x.explain).map(([k,v])=>[k,uz(v)]))}:x;
export const items=[...l,...r,...ws].map(fix).map(({script,...x})=>script?{...x,audio:`/audio/${x.id}.mp3`,transcript:script.filter(s=>s[0]!=="pause"&&s[0]!=="N").map(s=>[{F:"Woman",F2:"Woman",M:"Man",M2:"Man"}[s[0]],s[1]])}:x);
export const scripts=l.map(x=>({id:x.id,script:x.script}));
export const mocks=[{id:"mock-1",exam:"IELTS Academic",title:"Full Mock 1",sections:[
 {skill:"listening",minutes:0,items:["m1-l1","m1-l2","m1-l3","m1-l4"]},
 {skill:"reading",minutes:60,items:["m1-r1","m1-r2","m1-r3"]},
 {skill:"writing",minutes:60,items:["m1-w1","m1-w2"]},
 {skill:"speaking",minutes:0,items:["m1-s1","m1-s2","m1-s3"]}]}];
