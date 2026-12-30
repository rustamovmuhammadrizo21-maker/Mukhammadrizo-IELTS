import "server-only"; import {cookies,headers} from "next/headers"; import {redirect} from "next/navigation"; import {createHash,randomBytes} from "node:crypto"; import {cache} from "react"; import {one,q} from "./db";
export type Role="admin"|"head"|"teacher"|"student"|"parent";
export type User={id:number;username:string;name:string;roles:Role[];target:string;phone:string};
export const is=(u:Pick<User,"roles">,...r:Role[])=>r.some(x=>u.roles.includes(x));
/** Kirgandan keyin ochiladigan sahifa */
export const homeOf=(u:Pick<User,"roles">)=>is(u,"admin","head","teacher")?"/bugun":is(u,"student")?"/dashboard":"/farzandlar";
const h=(t:string)=>createHash("sha256").update(t).digest("hex"); const C="daraja_sid";
export async function createSession(uid:number){const t=randomBytes(32).toString("hex");
 await q("delete from sessions where expires_at<now()");
 await q("insert into sessions values($1,$2,now()+interval '30 days')",[h(t),uid]);
 (await cookies()).set(C,t,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production"&&!process.env.INSECURE_COOKIE,path:"/",maxAge:2592000})}
export async function destroySession(){const c=await cookies();const t=c.get(C)?.value;if(t)await q("delete from sessions where token_hash=$1",[h(t)]);c.delete(C)}
export const getUser=cache(async():Promise<User|null>=>{const t=(await cookies()).get(C)?.value;if(!t)return null;
 return (await one<User>("select u.id,u.username,u.name,u.roles,u.target,u.phone from sessions s join users u on u.id=s.user_id where s.token_hash=$1 and s.expires_at>now() and u.active",[h(t)]))??null});
export async function requireUser(){const u=await getUser();if(!u)redirect("/kirish");return u}
export async function requireRole(...r:Role[]){const u=await requireUser();if(!is(u,...r))redirect(homeOf(u));return u}
export const requireAdmin=()=>requireRole("admin");
export async function clientIp(){return (await headers()).get("x-forwarded-for")?.split(",")[0].trim()||"local"}
/** true = ruxsat bor */
export async function allow(key:string,max:number,minutes:number){
 await q("delete from hits where at<now()-interval '1 day'");
 const r=await one<{n:number}>("select count(*)::int n from hits where key=$1 and at>now()-make_interval(mins=>$2)",[key,minutes]);
 if(r!.n>=max)return false;await q("insert into hits(key) values($1)",[key]);return true}
