// Ko'rib chiqish nusxasi: Postgres o'rniga brauzer xotirasi
import {items,mocks} from "../../content/index.mjs";
type R=Record<string,any>;const K="mielts-demo-1";
const S:{attempts:R[];evals:R[];extra:R[];hidden:string[];target:string}={attempts:[],evals:[],extra:[],hidden:[],target:"6.5"};
try{Object.assign(S,JSON.parse(localStorage.getItem(K)||"{}"))}catch{}
export const store=S;export const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{}};
const its=()=>[...items,...S.extra].map((x:any)=>x.audio?{...x,audio:x.audio.replace(/^\//,"")}:x);const pub=(x:R)=>!S.hidden.includes(x.id);const cp=<T,>(x:T):T=>structuredClone(x);
const n0=()=>new Date().toISOString();const day=(d:string)=>new Date(+new Date(d)+5*36e5).toISOString().slice(0,10);
const title=(e:R)=>({...e,name:"Mukhammadrizo",title:S.attempts.find(a=>a.id===e.attempt_id)?.title});
export async function q<T=any>(sql:string,p:any[]=[]):Promise<T[]>{const has=(s:string)=>sql.includes(s);const A=S.attempts,E=S.evals;const r=((): R[]=>{
 if(has("insert into attempts")){const a={id:crypto.randomUUID(),user_id:p[0],kind:p[1],ref:p[2],title:p[3],sections:JSON.parse(p[4]),section:0,section_started:null,answers:{},result:null,created_at:n0(),finished_at:null};A.push(a);return [a]}
 if(has("insert into evals")){E.push({id:E.length+1,attempt_id:p[0],user_id:p[1],item_id:p[2],skill:p[3],status:p[4],band:p[3]==="speaking"?null:p[5],source:null,scores:null,feedback:null,created_at:n0()});return []}
 if(has("update attempts")){const a=A.find(a=>a.id===p[0]&&!a.finished_at);if(!a)return [];if(has("answers=answers"))Object.assign(a.answers,cp(p[1]));else if(has("section=section+1")){a.section++;a.section_started=null}else if(has("section_started=now()"))a.section_started??=n0();else{a.finished_at=n0();a.result=cp(p[1])}return [a]}
 if(has("from recordings"))return has("count(*)")?[{n:0}]:[];
 if(has("select * from attempts where id"))return A.filter(a=>a.id===p[0]);
 if(has("select data from items where id=any"))return its().filter(i=>p[0].includes(i.id)).map(data=>({data}));
 if(has("select data from items where id=$1"))return its().filter(i=>i.id===p[0]&&pub(i)&&i.pool==="practice").map(data=>({data}));
 if(has("select data from items where skill"))return its().filter(i=>i.skill===p[0]&&pub(i)&&i.pool==="practice").sort((a,b)=>(a.part??a.task)-(b.part??b.task)).map(data=>({data}));
 if(has("select data from mocks"))return mocks.filter((m:any)=>pub(m)&&(!p.length||m.id===p[0])).map((data:any)=>({data}));
 if(has("select id from attempts where user_id"))return A.filter(a=>a.kind===p[1]&&a.ref===p[2]&&!a.finished_at&&Date.now()-+new Date(a.created_at)<1728e5).reverse();
 if(has("'{}'::jsonb answers"))return [...A].reverse();
 if(has("select id,ref,section"))return A.filter(a=>a.kind==="mock").reverse();
 if(has("select distinct to_char"))return [...new Set(A.filter(a=>a.finished_at).map(a=>day(a.finished_at)))].sort().reverse().map(d=>({d}));
 if(has("select ref,count(*)")){const o:Record<string,R>={};for(const a of A.filter(a=>a.kind==="practice"&&a.finished_at)){const x=o[a.ref]??={ref:a.ref,n:0,best:0};x.n++;x.best=Math.max(x.best,a.result?.items?.[a.ref]?.correct??0)}return Object.values(o)}
 if(has("select * from evals where user_id"))return [...E].reverse();if(has("select * from evals where attempt_id"))return E.filter(e=>e.attempt_id===p[0]);if(has("select * from evals where id"))return E.filter(e=>e.id===p[0]);
 if(has("e.status in('pending'"))return E.filter(e=>e.status==="pending").map(title);if(has("e.status='done'"))return E.filter(e=>e.status==="done").reverse().map(title);
 const cnt=(id:string)=>A.filter(a=>a.ref===id).length;
 if(has("from items i where pool"))return its().filter(i=>i.pool==="practice").sort((a,b)=>a.skill.localeCompare(b.skill)).map(i=>({id:i.id,skill:i.skill,title:i.title,published:pub(i),n:cnt(i.id)}));
 if(has("from mocks m"))return mocks.map((m:any)=>({id:m.id,title:m.title,published:pub(m),n:cnt(m.id)}));
 if(has("from users u where role"))return [];
 throw new Error("demo sql: "+sql)})();save();return cp(r) as T[]}
export async function one<T=any>(s:string,p:any[]=[]):Promise<T|undefined>{return (await q<T>(s,p))[0]}
