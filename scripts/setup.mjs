// Bazani tayyorlaydi. Qayta ishga tushirish xavfsiz: mavjud ma'lumot o'chirilmaydi.
import fs from "node:fs"; import pg from "pg"; import {items,mocks} from "../content/index.mjs"; import {hashPassword} from "../lib/password.mjs";
try{process.loadEnvFile(".env.local")}catch{}
if(!process.env.DATABASE_URL){console.error("DATABASE_URL topilmadi. .env.example fayliga qarang.");process.exit(1)}
const c=new pg.Client({connectionString:process.env.DATABASE_URL});await c.connect();
await c.query("begin");await c.query("select pg_advisory_xact_lock(4815)");
await c.query(fs.readFileSync(new URL("./schema.sql",import.meta.url),"utf8"));
for(const it of items)await c.query("insert into items(id,skill,pool,data) values($1,$2,$3,$4) on conflict(id) do update set skill=excluded.skill,pool=excluded.pool,data=excluded.data",[it.id,it.skill,it.pool,it]);
for(const m of mocks)await c.query("insert into mocks(id,data) values($1,$2) on conflict(id) do update set data=excluded.data",[m.id,m]);
const {ADMIN_USERNAME:u,ADMIN_PASSWORD:p}=process.env;
if(u&&p){if(p.length<10){console.error("ADMIN_PASSWORD kamida 10 belgi bo'lsin");process.exit(1)}
 await c.query("insert into users(username,name,pass,role,roles) values($1,'Admin',$2,'admin','{admin}') on conflict(username) do nothing",[u.toLowerCase(),await hashPassword(p)])}
await c.query("commit");await c.end();console.log(`Baza tayyor: ${items.length} ta mashq, ${mocks.length} ta mock`);
