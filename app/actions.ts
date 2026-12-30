"use server";
import {redirect} from "next/navigation"; import {revalidatePath} from "next/cache"; import {randomBytes} from "node:crypto";
import {allow,clientIp,createSession,destroySession,requireAdmin,requireUser} from "@/lib/auth"; import {one,q} from "@/lib/db"; import {hashPassword,verifyPassword} from "@/lib/password.mjs"; import {startAttempt} from "@/lib/attempts"; import {verifyGoogle} from "@/lib/google"; import {roundBand} from "@/lib/score"; import {validateItem} from "@/lib/validate";
export type FormState={error?:string;ok?:string;username?:string;name?:string}|null;
const s=(f:FormData,k:string)=>String(f.get(k)??"").trim();
export async function register(_:FormState,f:FormData):Promise<FormState>{
 const username=s(f,"username").toLowerCase(),name=s(f,"name").slice(0,60),pass=String(f.get("password")??""),target=Number(f.get("target"));const back={username,name};
 if(name.length<2)return {...back,error:"Ismingizni yozing."};
 if(!/^[a-z0-9_]{3,20}$/.test(username))return {...back,error:"Login 3–20 belgi bo‘lsin: lotin harflari, raqam va pastki chiziq."};
 if(pass.length<8||pass.length>200)return {...back,error:"Parol kamida 8 belgi bo‘lsin."};
 if(!(target>=4&&target<=9&&target*2%1===0))return {...back,error:"Maqsad ballni tanlang."};
 if(!await allow("reg:"+await clientIp(),20,60))return {...back,error:"Juda ko‘p urinish bo‘ldi. Bir soatdan keyin qayta urinib ko‘ring."};
 const u=await one<{id:number}>("insert into users(username,name,pass,target) values($1,$2,$3,$4) on conflict do nothing returning id",[username,name,await hashPassword(pass),target]);
 if(!u)return {...back,error:"Bu login band. Boshqasini tanlang."};
 await createSession(u.id);redirect("/dashboard")}
export async function login(_:FormState,f:FormData):Promise<FormState>{
 const username=s(f,"username").toLowerCase(),pass=String(f.get("password")??"").slice(0,200);
 if(!await allow(`login:${await clientIp()}:${username.slice(0,30)}`,12,15))return {username,error:"Juda ko‘p urinish bo‘ldi. 15 daqiqadan keyin qayta urinib ko‘ring."};
 const u=await one<{id:number;pass:string|null}>("select id,pass from users where username=$1",[username]);
 if(!u?.pass||!await verifyPassword(pass,u.pass))return {username,error:"Login yoki parol mos kelmadi."};
 await createSession(u.id);redirect("/dashboard")}
export async function googleLogin(credential:string):Promise<{error:string}|null>{
 const cid=process.env.GOOGLE_CLIENT_ID;if(!cid||typeof credential!=="string"||credential.length>5000)return {error:"Google bilan kirish hozir yoqilmagan."};
 if(!await allow("google:"+await clientIp(),40,15))return {error:"Juda ko‘p urinish bo‘ldi. 15 daqiqadan keyin qayta urinib ko‘ring."};
 const g=await verifyGoogle(credential,cid);if(!g)return {error:"Google hisobingiz tasdiqlanmadi. Qayta urinib ko‘ring."};
 let u=await one<{id:number}>("update users set email=$2 where google_sub=$1 returning id",[g.sub,g.email]);
 const base=(g.email.split("@")[0].replace(/[^a-z0-9_]/g,"_").slice(0,14)||"user").padEnd(3,"_");
 for(let i=0;!u&&i<5;i++){const username=i?`${base}_${randomBytes(2).toString("hex")}`:base;
  u=await one<{id:number}>("insert into users(username,name,google_sub,email) values($1,$2,$3,$4) on conflict do nothing returning id",[username,g.name,g.sub,g.email])??await one<{id:number}>("select id from users where google_sub=$1",[g.sub])}
 if(!u)return {error:"Hisob ochilmadi. Qayta urinib ko‘ring."};
 await createSession(u.id);redirect("/dashboard")}
export async function logout(){await destroySession();redirect("/")}
export async function start(f:FormData){const u=await requireUser();const id=await startAttempt(u.id,s(f,"kind"),s(f,"ref"),f.get("timed")==="1");redirect(id?`/test/${id}`:"/dashboard")}
export async function setTarget(f:FormData){const u=await requireUser();const t=Number(f.get("target"));if(t>=4&&t<=9&&t*2%1===0)await q("update users set target=$2 where id=$1",[u.id,t]);revalidatePath("/dashboard")}
export async function setGoal(f:FormData){const u=await requireUser();const n=Number(f.get("goal"));if(Number.isInteger(n)&&n>=1&&n<=10)await q("update users set daily_goal=$2 where id=$1",[u.id,n]);revalidatePath("/dashboard")}
export async function togglePublish(f:FormData){await requireAdmin();const t=s(f,"table")==="mocks"?"mocks":"items";await q(`update ${t} set published=not published where id=$1`,[s(f,"id")]);revalidatePath("/admin")}
export async function addItem(_:FormState,f:FormData):Promise<FormState>{await requireAdmin();let raw:unknown;
 try{raw=JSON.parse(s(f,"json"))}catch{return {error:"JSON o‘qilmadi. Vergul va qavslarni tekshiring."}}
 const v=validateItem(raw);if(typeof v==="string")return {error:v};
 const r=await one("insert into items(id,skill,pool,data) values($1,$2,'practice',$3) on conflict do nothing returning id",[v.id,v.skill,v]);
 if(!r)return {error:`“${v.id}” id band. Boshqa id bering.`};revalidatePath("/admin");return {ok:`“${v.title}” mashqlarga qo‘shildi.`}}
export async function resetPassword(_:FormState,f:FormData):Promise<FormState>{await requireAdmin();const username=s(f,"username").toLowerCase();const p=randomBytes(6).toString("base64url");
 const u=await one<{id:number}>("update users set pass=$2 where username=$1 and role='student' returning id",[username,await hashPassword(p)]);if(!u)return {error:"Bunday o‘quvchi topilmadi."};
 await q("delete from sessions where user_id=$1",[u.id]);return {ok:`${username} uchun yangi parol: ${p}`}}
export async function gradeEval(f:FormData){await requireAdmin();const id=Number(f.get("id"));const e=await one<{skill:string;attempt_id:string}>("select skill,attempt_id from evals where id=$1",[id]);if(!e)return;
 const crit=e.skill==="writing"?["task","coherence","lexical","grammar"]:["fluency","lexical","grammar","pronunciation"];const scores:Record<string,number>={};
 for(const c of crit){const n=Number(f.get(c));if(!(n>=0&&n<=9))return;scores[c]=n}
 const v=Object.values(scores);await q("update evals set status='done',source='teacher',scores=$2,band=$3,feedback=$4 where id=$1",[id,scores,roundBand(v.reduce((a,b)=>a+b,0)/v.length),{summary:s(f,"summary").slice(0,3000)}]);
 revalidatePath("/admin");redirect("/admin")}
