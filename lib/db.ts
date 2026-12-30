import "server-only"; import pg from "pg";
pg.types.setTypeParser(1700,v=>v);pg.types.setTypeParser(1082,v=>v);
const g=globalThis as unknown as {pool?:pg.Pool};
const pool=()=>g.pool??=new pg.Pool({connectionString:process.env.DATABASE_URL?.replace("sslmode=require","sslmode=verify-full"),max:5,idleTimeoutMillis:10000});
export async function q<T=any>(sql:string,p:unknown[]=[]):Promise<T[]>{return (await pool().query(sql,p)).rows as T[]}
export async function one<T=any>(sql:string,p:unknown[]=[]):Promise<T|undefined>{return (await q<T>(sql,p))[0]}
export type Tx={q:typeof q;one:typeof one};
/** Hammasi birga saqlanadi yoki hech biri saqlanmaydi */
export async function tx<T>(f:(t:Tx)=>Promise<T>):Promise<T>{const c=await pool().connect();const tq=async<R=any>(s:string,p:unknown[]=[])=>(await c.query(s,p)).rows as R[];
 try{await c.query("begin");const r=await f({q:tq,one:async<R=any>(s:string,p:unknown[]=[])=>(await tq<R>(s,p))[0]});await c.query("commit");return r}catch(e){await c.query("rollback").catch(()=>{});throw e}finally{c.release()}}
