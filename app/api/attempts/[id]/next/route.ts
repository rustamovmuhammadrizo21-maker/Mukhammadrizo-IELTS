import {json,own} from "@/lib/api"; import {advance,saveAnswers} from "@/lib/attempts";
type P={params:Promise<{id:string}>};
export async function POST(req:Request,{params}:P){const r=await own(req,params);if(r.err)return r.err;const b=await req.json().catch(()=>null);
 if(r.a.finished_at)return json({finished:true});if(b?.section!==r.a.section||!r.a.section_started)return json({finished:false});
 await saveAnswers(r.a,b.answers);return json({finished:await advance(r.a)})}
