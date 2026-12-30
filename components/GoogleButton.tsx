"use client";
import {useEffect,useRef,useState} from "react"; import {googleLogin} from "@/app/actions";
type G={accounts:{id:{initialize(o:object):void;renderButton(e:HTMLElement,o:object):void}}};
export function GoogleButton({clientId,code}:{clientId:string;code?:string}){const box=useRef<HTMLDivElement>(null);const [msg,setMsg]=useState("");
 useEffect(()=>{let on=true;const draw=()=>{const g=(window as unknown as {google?:G}).google;if(!on||!g||!box.current)return;
   g.accounts.id.initialize({client_id:clientId,callback:async(r:{credential:string})=>{setMsg("Kirilmoqda…");try{const x=await googleLogin(r.credential,code);setMsg(x?.error??"")}catch(e){if(String((e as {digest?:string})?.digest).startsWith("NEXT_REDIRECT"))throw e;setMsg("Ulanib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.")}}});
   box.current.replaceChildren();g.accounts.id.renderButton(box.current,{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:"uz",width:Math.min(360,Math.max(200,box.current.clientWidth))})};
  const s=document.createElement("script");s.src="https://accounts.google.com/gsi/client";s.async=true;s.onload=draw;s.onerror=()=>on&&setMsg("Google tugmasi yuklanmadi. Login va parol bilan kirishingiz mumkin.");document.head.append(s);return()=>{on=false;s.remove()}},[clientId,code]);
 return <div className="google"><div ref={box} className="gbox"/>{msg&&<p role="status">{msg}</p>}<p className="or"><span>yoki</span></p></div>}
