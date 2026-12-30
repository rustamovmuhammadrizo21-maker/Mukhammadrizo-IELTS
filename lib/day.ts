/** Sanalar hamma joyda "YYYY-MM-DD" matn, kun esa Toshkent vaqti bo'yicha */
export const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tashkent",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
export const isDate=(s:string)=>/^20\d\d-\d\d-\d\d$/.test(s)&&!Number.isNaN(Date.parse(s+"T00:00:00Z"))&&new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;
export const isMonth=(s:string)=>/^20\d\d-(0[1-9]|1[0-2])$/.test(s);
export const addDays=(s:string,n:number)=>new Date(Date.parse(s+"T00:00:00Z")+n*864e5).toISOString().slice(0,10);
export const addMonths=(m:string,n:number)=>{const [y,k]=m.split("-").map(Number);return new Date(Date.UTC(y,k-1+n,1)).toISOString().slice(0,7)};
export const dow=(s:string)=>new Date(s+"T00:00:00Z").getUTCDay()||7;
export const DAYS=["","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba","Yakshanba"],DAY=["","Du","Se","Ch","Pa","Ju","Sh","Ya"];
const MON=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];
export const monthName=(m:string)=>`${m.slice(0,4)}-yil ${MON[Number(m.slice(5,7))-1]}`;
export const dayText=(s:string)=>`${s.slice(8,10)}.${s.slice(5,7)}.${s.slice(0,4)}`;
export const dayShort=(s:string)=>`${s.slice(8,10)}.${s.slice(5,7)}`;
export const daysText=(d:number[])=>[...d].sort((a,b)=>a-b).map(x=>DAY[x]).join(", ");
export const som=(n:number)=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")+"\u00a0so‘m";
