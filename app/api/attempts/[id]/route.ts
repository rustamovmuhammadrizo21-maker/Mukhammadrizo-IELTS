import {json,own} from "@/lib/api"; import {saveAnswers} from "@/lib/attempts";
type P={params:Promise<{id:string}>};
export async function PATCH(req:Request,{params}:P){const r=await own(req,params);if(r.err)return r.err;const b=await req.json().catch(()=>null);if(r.a.finished_at||b?.section!==r.a.section)return json({stale:true},409);await saveAnswers(r.a,b.answers);return json({ok:true})}
