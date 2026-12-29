import {json,own} from "@/lib/api"; import {q} from "@/lib/db"; import {getItems} from "@/lib/attempts";
type P={params:Promise<{id:string}>};
export async function POST(req:Request,{params}:P){const r=await own(req,params);if(r.err)return r.err;const a=r.a,s=a.sections[a.section];if(a.finished_at||s.skill!=="speaking"||!a.section_started)return json({stale:true},409);
 if(Number(req.headers.get("content-length"))>4.2e6)return json({error:"size"},413);
 const f=await req.formData();const item=String(f.get("item")),n=Number(f.get("q")),file=f.get("audio");const [it]=s.items.includes(item)?await getItems([item]):[];
 if(!it||!Number.isInteger(n)||n<0||n>=(it.questions?.length??0)||!(file instanceof File)||file.size>4e6)return json({error:"bad"},400);
 const mime=/^audio\/(webm|mp4|ogg)/.exec(file.type)?.[0]??"audio/webm";
 await q("insert into recordings values($1,$2,$3,$4,$5,$6) on conflict(attempt_id,item_id,q) do update set mime=excluded.mime,data=excluded.data,transcript=excluded.transcript",[a.id,item,n,mime,Buffer.from(await file.arrayBuffer()),String(f.get("transcript")??"").slice(0,5000)]);return json({ok:true})}
