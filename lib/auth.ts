import "server-only"; import {cookies,headers} from "next/headers"; import {redirect} from "next/navigation"; import {createHash,randomBytes} from "node:crypto"; import {cache} from "react"; import {one,q} from "./db";
export type User={id:number;username:string;name:string;role:"student"|"admin";target:string;daily_goal:number};
const h=(t:string)=>createHash("sha256").update(t).digest("hex"); const C="daraja_sid";
export async function createSession(uid:number){const t=randomBytes(32).toString("hex");
 await q("delete from sessions where expires_at<now()");
 await q("insert into sessions values($1,$2,now()+interval '30 days')",[h(t),uid]);
 (await cookies()).set(C,t,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production"&&!process.env.INSECURE_COOKIE,path:"/",maxAge:2592000})}
export async function destroySession(){const c=await cookies();const t=c.get(C)?.value;if(t)await q("delete from sessions where token_hash=$1",[h(t)]);c.delete(C)}
export const getUser=cache(async():Promise<User|null>=>{const t=(await cookies()).get(C)?.value;if(!t)return null;
 return (await one<User>("select u.id,u.username,u.name,u.role,u.target,u.daily_goal from sessions s join users u on u.id=s.user_id where s.token_hash=$1 and s.expires_at>now()",[h(t)]))??null});
export async function requireUser(){const u=await getUser();if(!u)redirect("/kirish");return u}
export async function requireAdmin(){const u=await requireUser();if(u.role!=="admin")redirect("/dashboard");return u}
export async function clientIp(){return (await headers()).get("x-forwarded-for")?.split(",")[0].trim()||"local"}
/** true = ruxsat bor */
export async function allow(key:string,max:number,minutes:number){
 await q("delete from hits where at<now()-interval '1 day'");
 const r=await one<{n:number}>("select count(*)::int n from hits where key=$1 and at>now()-make_interval(mins=>$2)",[key,minutes]);
 if(r!.n>=max)return false;await q("insert into hits(key) values($1)",[key]);return true}
