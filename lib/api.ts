import "server-only"; import {getUser} from "./auth"; import {getAttempt} from "./attempts";
export const json=(x:unknown,status=200)=>Response.json(x,{status});
export async function own(req:Request,params:Promise<{id:string}>){
 const o=req.headers.get("origin");if(o&&new URL(o).host!==req.headers.get("host"))return {err:json({error:"origin"},403)};
 const u=await getUser();if(!u)return {err:json({error:"auth"},401)};const a=await getAttempt((await params).id);if(!a||a.user_id!==u.id)return {err:json({error:"not found"},404)};return {a,u}}
