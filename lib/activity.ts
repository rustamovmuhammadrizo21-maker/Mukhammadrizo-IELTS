import "server-only"; import {q} from "./db";
export type Day={user_id:number;d:string;n:number};
/** Kunlik mashqlar. Bo'sh topshirilgan ish hisoblanmaydi, full mock 4 ta mashqqa teng (4 bo'lim), maqola 1 ta (bir kunda bitta maqola bir marta) */
export const activity=(user:number|null)=>q<Day>(`select user_id,d,sum(n)::int n from (
 select a.user_id,to_char(a.finished_at at time zone 'Asia/Tashkent','YYYY-MM-DD') d,case when a.kind='mock' then 4 else 1 end n from attempts a
  where a.finished_at is not null and ($1::int is null or a.user_id=$1) and (exists(select 1 from evals e where e.attempt_id=a.id and e.status<>'empty') or exists(select 1 from jsonb_each(a.answers) i,jsonb_each_text(i.value) v where v.key<>'text' and btrim(v.value)<>''))
 union all select user_id,d,1 from (select distinct user_id,slug,to_char(created_at at time zone 'Asia/Tashkent','YYYY-MM-DD') d from article_reads where $1::int is null or user_id=$1) r
) x group by 1,2 order by 2`,[user]);
