import "server-only"; import pg from "pg";
pg.types.setTypeParser(1700,v=>v);
const g=globalThis as unknown as {pool?:pg.Pool};
const pool=()=>g.pool??=new pg.Pool({connectionString:process.env.DATABASE_URL?.replace("sslmode=require","sslmode=verify-full"),max:5,idleTimeoutMillis:10000});
export async function q<T=any>(sql:string,p:unknown[]=[]):Promise<T[]>{return (await pool().query(sql,p)).rows as T[]}
export async function one<T=any>(sql:string,p:unknown[]=[]):Promise<T|undefined>{return (await q<T>(sql,p))[0]}
