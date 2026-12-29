import {json,own} from "@/lib/api"; import {one,q} from "@/lib/db"; import {getItems,publicItem} from "@/lib/attempts";
type P={params:Promise<{id:string}>};
export async function POST(req:Request,{params}:P){const r=await own(req,params);if(r.err)return r.err;const a=r.a;if(a.finished_at)return json({stale:true},409);
 await q("update attempts set section_started=now() where id=$1 and section=$2 and section_started is null",[a.id,a.section]);
 const t=await one<{e:number}>("select extract(epoch from now()-section_started)::float e from attempts where id=$1",[a.id]);
 return json({elapsed:t!.e,items:(await getItems(a.sections[a.section].items)).map(publicItem)})}
