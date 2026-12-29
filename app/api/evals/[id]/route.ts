import {getUser} from "@/lib/auth"; import {one} from "@/lib/db"; import {runEval} from "@/lib/ai"; import {json} from "@/lib/api"; import type {Eval} from "@/lib/types";
export const maxDuration=60;
export async function POST(req:Request,{params}:{params:Promise<{id:string}>}){const o=req.headers.get("origin");if(o&&new URL(o).host!==req.headers.get("host"))return json({},403);const u=await getUser();const id=Number((await params).id);if(!u||!Number.isInteger(id))return json({},401);
 const e=await one<Eval>("select * from evals where id=$1 and user_id=$2",[id,u.id]);if(!e)return json({},404);if(e.status==="done"||e.status==="empty")return json({status:"done"});return json({status:await runEval(e)})}
