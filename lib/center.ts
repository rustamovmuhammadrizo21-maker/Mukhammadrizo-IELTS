import "server-only"; import {one,q} from "./db"; import {is,type User} from "./auth"; import {addDays,today} from "./day"; import {ledger,type Charge,type Ledger} from "./ledger";
export type Status="present"|"late"|"absent";
export const STATUS:Record<Status,string>={present:"Keldi",late:"Kechikdi",absent:"Kelmadi"};
export const ROLE:Record<string,string>={admin:"Admin",head:"Bosh o‘qituvchi",teacher:"O‘qituvchi",student:"O‘quvchi",parent:"Ota-ona"};
export const EDIT_DAYS=2;
export type Group={id:number;name:string;course_id:number;course:string;teacher_id:number;teacher:string;days:number[];time:string;room:string;price:number;start_on:string;active:boolean;n:number};
export type Settings={name:string;phone:string;address:string;due_day:number};
export const settings=async()=>(await one<Settings>("select name,phone,address,due_day from settings where id=1"))!;
const G=`select g.id,g.name,g.course_id,c.name course,g.teacher_id,t.name teacher,g.days,g.time,g.room,g.price,g.start_on,g.active,(select count(*)::int from enrollments e where e.group_id=g.id and e.left_on is null) n from groups g join courses c on c.id=g.course_id join users t on t.id=g.teacher_id`;
/** Admin va bosh o'qituvchi hammasini, o'qituvchi faqat o'z guruhlarini ko'radi */
export const groupsOf=(u:User,active=true)=>q<Group>(`${G} where g.active=$1 and ($2 or g.teacher_id=$3) order by g.time,g.name,g.id`,[active,is(u,"admin","head"),is(u,"teacher")?u.id:0]);
export async function getGroup(u:User,id:number){if(!Number.isInteger(id)||id>2**31-1)return;return (await q<Group>(`${G} where g.id=$1 and ($2 or g.teacher_id=$3)`,[id,is(u,"admin","head"),is(u,"teacher")?u.id:0]))[0]}
export const runsGroup=(u:User,g:Pick<Group,"teacher_id">)=>is(u,"admin")||(is(u,"teacher")&&g.teacher_id===u.id);
/** Davomat: o'qituvchi shu kun va undan keyingi 2 kun ichida, admin istalgan payt */
export function whyLocked(u:User,g:Pick<Group,"teacher_id"|"start_on"|"active">,date:string):string|null{const t=today();
 if(!runsGroup(u,g))return "Davomatni guruh o‘qituvchisi yoki admin belgilaydi.";if(!g.active)return "Guruh arxivda.";
 if(date>t)return "Bu dars hali bo‘lmagan.";if(date<g.start_on)return "Guruh bu sanada hali ochilmagan edi.";
 if(!is(u,"admin")&&date<addDays(t,-EDIT_DAYS))return `Davomatni ${EDIT_DAYS} kun ichida tuzatish mumkin. Endi uni faqat admin o‘zgartiradi.`;return null}
export const members=(g:number,date:string)=>q<{id:number;name:string;status:Status|null}>("select u.id,u.name,a.status from users u left join attendance a on a.student_id=u.id and a.group_id=$1 and a.date=$2 where a.status is not null or exists(select 1 from enrollments e where e.group_id=$1 and e.student_id=u.id and e.joined<=$2 and (e.left_on is null or e.left_on>=$2)) order by u.name,u.id",[g,date]);
/** Jadval bo'yicha darslar: belgilanmagani, qisman belgilangani va belgilangani. Jadval o'zgarsa, eski kunlar eski jadval bilan hisoblanadi */
export const lessons=(u:User,from:string,to:string,group?:number)=>q<{group_id:number;name:string;time:string;room:string;teacher:string;date:string;total:number;marked:number}>(`
 select g.id group_id,g.name,g.time,g.room,t.name teacher,d.d::date date,count(distinct e.student_id)::int total,count(distinct a.student_id)::int marked
 from groups g join users t on t.id=g.teacher_id
 cross join lateral generate_series(greatest(g.start_on,coalesce(g.resumed_on,g.start_on),$1::date)::timestamp,$2::date::timestamp,interval '1 day') d(d)
 cross join lateral (select days from group_days s where s.group_id=g.id order by (s.since<=d.d) desc, case when s.since<=d.d then s.since end desc nulls last, s.since limit 1) s
 join enrollments e on e.group_id=g.id and e.joined<=d.d and (e.left_on is null or e.left_on>=d.d)
 left join attendance a on a.group_id=g.id and a.date=d.d and a.student_id=e.student_id
 where g.active and extract(isodow from d.d)::int=any(s.days) and ($3 or g.teacher_id=$4) and ($5::int is null or g.id=$5)
 and not exists(select 1 from lesson_off o where o.group_id=g.id and o.date=d.d)
 group by g.id,g.name,g.time,g.room,t.name,d.d order by d.d desc,g.time,g.name`,[from,to,is(u,"admin","head"),is(u,"teacher")?u.id:0,group??null]);
/** O'quvchi ma'lumotini kim ko'ra oladi: o'zi, admin, bosh o'qituvchi, ota-onasi, hozirgi guruhining o'qituvchisi */
export async function canSee(u:User,student:number){if(u.id===student||is(u,"admin","head"))return true;
 if(is(u,"parent")&&await one("select 1 from guardians where parent_id=$1 and student_id=$2",[u.id,student]))return true;return teaches(u,student)}
export const teaches=async(u:User,student:number)=>is(u,"teacher")&&!!await one("select 1 from enrollments e join groups g on g.id=e.group_id where g.teacher_id=$1 and g.active and e.student_id=$2 and e.left_on is null",[u.id,student]);
/** Writing va Speakingni admin yoki o'quvchining o'qituvchisi baholaydi */
export const canGrade=async(u:User,student:number)=>is(u,"admin")||teaches(u,student);
export async function ledgers(ids?:number[]):Promise<Map<number,Ledger>>{const t=today(),{due_day}=await settings();
 const c=await q<Charge&{student_id:number}>("select student_id,to_char(date,'YYYY-MM') m,count(*)::int lessons,sum(price)::float8 amount from attendance where status<>'absent' and ($1::int[] is null or student_id=any($1)) group by 1,2",[ids??null]);
 const p=await q<{student_id:number;s:number}>("select student_id,sum(amount)::float8 s from payments where voided_at is null and ($1::int[] is null or student_id=any($1)) group by 1",[ids??null]);
 const all=new Set([...(ids??[]),...c.map(x=>x.student_id),...p.map(x=>x.student_id)]);
 return new Map([...all].map(id=>[id,ledger(c.filter(x=>x.student_id===id).map(({m,lessons,amount})=>({m,lessons,amount})),p.find(x=>x.student_id===id)?.s??0,t,due_day)]))}
export const studentGroups=(id:number)=>q<Group&{joined:string}>(`select x.*,e.joined from (${G}) x join enrollments e on e.group_id=x.id where e.student_id=$1 and e.left_on is null and x.active order by x.time`,[id]);
export type Homework={id:number;group_id:number;group:string;kind:"practice"|"mock";ref:string;title:string;due_on:string;created_at:Date;available:boolean};
const HW=`select h.id,h.group_id,g.name "group",h.kind,h.ref,h.title,h.due_on,h.created_at,case h.kind when 'mock' then exists(select 1 from mocks m where m.id=h.ref and m.published) else exists(select 1 from items i where i.id=h.ref and i.published) end available from assignments h join groups g on g.id=h.group_id`;
export const groupHomework=(g:number)=>q<Homework>(`${HW} where h.group_id=$1 order by h.created_at desc limit 20`,[g]);
/** Vazifa berilgandan keyin tugatilgan birinchi emas, oxirgi urinish hisobga olinadi */
export const studentHomework=(s:number)=>q<Homework&{attempt:string|null}>(`select x.*,(select a.id from attempts a where a.user_id=$1 and a.kind=x.kind and a.ref=x.ref and a.finished_at>=x.created_at order by a.finished_at desc limit 1) attempt from (${HW}) x join groups g on g.id=x.group_id join enrollments e on e.group_id=x.group_id and e.student_id=$1 and e.left_on is null where g.active order by x.due_on desc limit 30`,[s]);
export const homeworkDone=(g:number)=>q<{id:number;student_id:number;name:string;attempt:string|null}>("select h.id,u.id student_id,u.name,(select a.id from attempts a where a.user_id=u.id and a.kind=h.kind and a.ref=h.ref and a.finished_at>=h.created_at order by a.finished_at desc limit 1) attempt from assignments h join enrollments e on e.group_id=h.group_id and e.left_on is null join users u on u.id=e.student_id where h.group_id=$1 order by u.name",[g]);
