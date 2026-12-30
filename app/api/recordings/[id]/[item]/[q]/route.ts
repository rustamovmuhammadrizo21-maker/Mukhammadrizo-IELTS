import {getUser} from "@/lib/auth"; import {canSee} from "@/lib/center"; import {one} from "@/lib/db";
export async function GET(_:Request,{params}:{params:Promise<{id:string;item:string;q:string}>}){const p=await params,u=await getUser();if(!u||!/^[0-9a-f-]{36}$/.test(p.id)||!/^\d{1,2}$/.test(p.q))return new Response(null,{status:404});
 const r=await one<{mime:string;data:Buffer;user_id:number}>("select r.mime,r.data,a.user_id from recordings r join attempts a on a.id=r.attempt_id where r.attempt_id=$1 and r.item_id=$2 and r.q=$3",[p.id,p.item,Number(p.q)]);
 if(!r||!await canSee(u,r.user_id))return new Response(null,{status:404});return new Response(new Uint8Array(r.data),{headers:{"content-type":r.mime,"cache-control":"private, max-age=3600"}})}
