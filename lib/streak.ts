/** Sanalar "YYYY-MM-DD", kun Toshkent vaqti bo'yicha */
export const today=()=>new Date(Date.now()+5*36e5).toISOString().slice(0,10);
export const addDays=(s:string,n:number)=>new Date(Date.parse(s+"T00:00:00Z")+n*864e5).toISOString().slice(0,10);
/** 1 = dushanba ... 7 = yakshanba */
export const dow=(s:string)=>new Date(s+"T00:00:00Z").getUTCDay()||7;
/** Kechagi mashq streakni bugun kun oxirigacha ushlab turadi */
export function streaks(days:string[],now:string){const has=new Set(days.filter(d=>d<=now));let current=0,best=0,run=0,prev="";
 for(const d of [...has].sort()){run=prev&&addDays(prev,1)===d?run+1:1;best=Math.max(best,run);prev=d}
 for(let d=has.has(now)?now:addDays(now,-1);has.has(d);d=addDays(d,-1))current++;
 return {current,best,todayDone:has.has(now)}}
/** Oxirgi n hafta, har biri dushanbadan. Kelajak kunlari null */
export function weeks(n:number,now:string){const mon=addDays(now,1-dow(now)-7*(n-1));return Array.from({length:n},(_,w)=>Array.from({length:7},(_,d)=>{const x=addDays(mon,w*7+d);return x>now?null:x}))}
