import test from "node:test"; import assert from "node:assert/strict"; import {addDays,dow,streaks,weeks} from "../lib/streak.ts";
const N="2027-01-02",b=(...k)=>k.map(x=>addDays(N,-x));
test("bugun va oldingi kunlar",()=>assert.deepEqual(streaks(b(0,1,2),N),{current:3,best:3,todayDone:true}));
test("bugun hali yo'q, kecha bor: streak saqlanadi",()=>assert.deepEqual(streaks(b(1,2),N),{current:2,best:2,todayDone:false}));
test("bir kun tashlansa uziladi, eng uzuni qoladi",()=>assert.deepEqual(streaks(b(2,3,4,5),N),{current:0,best:4,todayDone:false}));
test("uzilishdan keyin yangidan",()=>assert.deepEqual(streaks(b(0,2,3,4),N),{current:1,best:3,todayDone:true}));
test("bo'sh, takror va tartibsiz",()=>{assert.deepEqual(streaks([],N),{current:0,best:0,todayDone:false});assert.equal(streaks([...b(1,0),...b(0,1)],N).current,2)});
test("yil almashishi va hafta",()=>{assert.equal(addDays("2026-12-31",1),"2027-01-01");assert.equal(dow("2027-01-02"),6);const w=weeks(16,N);assert.equal(w.length,16);assert.equal(w[15][0],"2026-12-28");assert.equal(w[15][5],N);assert.equal(w[15][6],null)});
