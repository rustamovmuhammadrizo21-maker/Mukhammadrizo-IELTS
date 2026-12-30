import {addMonths} from "./day.ts";
export type Charge={m:string;lessons:number;amount:number};
export type MonthBill=Charge&{paid:number;left:number;due:string;state:"open"|"paid"|"due"|"overdue"};
export type Ledger={months:MonthBill[];debt:number;overdue:number;current:number;credit:number;paid:number};
/** To'lov = qatnashgan darslar × narx. Pul eng eski oydan boshlab yopiladi. Muddat: keyingi oyning dueDay sanasi */
export function ledger(charges:Charge[],paid:number,today:string,dueDay:number):Ledger{
 const cur=today.slice(0,7);let pool=paid;
 const months=[...charges].sort((a,b)=>a.m<b.m?-1:1).map(c=>{const p=Math.min(pool,c.amount);pool-=p;const left=c.amount-p,due=`${addMonths(c.m,1)}-${String(dueDay).padStart(2,"0")}`;
  return {...c,paid:p,left,due,state:(c.m>=cur?"open":left===0?"paid":today>due?"overdue":"due") as MonthBill["state"]}});
 const sum=(f:(m:MonthBill)=>boolean)=>months.filter(f).reduce((n,m)=>n+m.left,0);
 return {months,debt:sum(m=>m.m<cur),overdue:sum(m=>m.state==="overdue"),current:sum(m=>m.m>=cur),credit:pool,paid}}
