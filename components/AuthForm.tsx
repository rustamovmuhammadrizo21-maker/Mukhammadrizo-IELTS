"use client"; import {useActionState} from "react"; import Link from "next/link"; import {GoogleButton} from "./GoogleButton"; import {login,register} from "@/app/actions";
export function AuthForm({mode,googleId}:{mode:"login"|"register";googleId?:string}){const reg=mode==="register";const [s,act,pend]=useActionState(reg?register:login,null);
 return <form action={act} className="auth"><h1>{reg?"Hisob ochish":"Kirish"}</h1>{googleId&&<GoogleButton clientId={googleId}/>}{s?.error&&<p className="error" role="alert">{s.error}</p>}
  {reg&&<label>Ismingiz<input name="name" defaultValue={s?.name} required autoComplete="name" maxLength={60}/></label>}
  <label>Login<input name="username" defaultValue={s?.username} required autoComplete="username" autoCapitalize="none" spellCheck={false}/>{reg&&<small>Lotin harflari, raqam va pastki chiziq</small>}</label>
  <label>Parol<input type="password" name="password" required minLength={reg?8:1} autoComplete={reg?"new-password":"current-password"}/>{reg&&<small>Kamida 8 belgi. Email so‘ralmaydi, shuning uchun parolni eslab qoling</small>}</label>
  {reg&&<label>Maqsad ball<select name="target" defaultValue="6.5">{["5","5.5","6","6.5","7","7.5","8","8.5","9"].map(x=><option key={x} value={x}>{Number(x).toFixed(1)}</option>)}</select></label>}
  <button className="btn" disabled={pend}>{reg?"Hisob ochish":"Kirish"}</button><p>{reg?<>Hisobingiz bormi? <Link href="/kirish">Kirish</Link></>:<>Hisobingiz yo‘qmi? <Link href="/royxat">Hisob ochish</Link></>}</p></form>}
