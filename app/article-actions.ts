"use server";
import {revalidatePath} from "next/cache"; import {requireUser} from "@/lib/auth"; import {q} from "@/lib/db"; import {getArticle} from "@/lib/articles";
export type ArticleResult={correct:number;res:{a:number;quote?:string;why:string}[]}|{error:string};
/** Javoblar faqat serverda tekshiriladi, to'g'ri javoblar topshirilgandan keyin qaytadi */
export async function submitArticle(slug:string,answers:number[]):Promise<ArticleResult>{const u=await requireUser();const a=typeof slug==="string"?getArticle(slug):null;
 if(!a||!Array.isArray(answers)||answers.length!==a.qs.length||answers.some((x,i)=>!Number.isInteger(x)||x<0||x>=a.qs[i].o.length))return {error:"Hamma savolga javob bering."};
 const correct=a.qs.filter((x,i)=>x.a===answers[i]).length;
 await q("insert into article_reads(user_id,slug,answers,correct,total) values($1,$2,$3,$4,$5)",[u.id,a.slug,answers,correct,a.qs.length]);
 revalidatePath("/maqolalar");revalidatePath("/dashboard");return {correct,res:a.qs.map(({a,quote,why})=>({a,quote,why}))}}
