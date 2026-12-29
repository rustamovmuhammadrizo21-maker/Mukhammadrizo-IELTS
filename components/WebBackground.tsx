"use client";
import {useEffect,useState} from "react"; import Particles from "./Particles"; import {Web2D} from "./Web2D"; import {useMode} from "./ThemeToggle"; import {usePathname} from "next/navigation";
// NeuroVortexEdu fonidagi sozlamalar, butun ekran uchun
const DARK=["#10b981","#34d399","#6ee7b7","#ffffff"],LIGHT=["#047857","#059669","#10b981"],HALF=20*Math.tan(7.5*Math.PI/180);
export function WebBackground(){const light=useMode()==="light",p=usePathname();const [a,setA]=useState<number|null>(null);const [gl,setGl]=useState(true);
 useEffect(()=>{try{const g=document.createElement("canvas").getContext("webgl2");setGl(!!g);g?.getExtension("WEBGL_lose_context")?.loseContext()}catch{setGl(false)}const f=()=>setA(Math.round(innerWidth/innerHeight*4)/4);f();addEventListener("resize",f);return()=>removeEventListener("resize",f)},[]);
 const test=p.startsWith("/test/");
 const spread=Math.max(4,HALF*Math.max(a??1,1)*1.35),vis=Math.min(1,HALF/spread*(HALF*(a??1)/spread)*1.3),count=Math.min(900,Math.round(Math.min(110,Math.max(46,28*(a??1)))/Math.max(vis,.05)));const small=(a??2)<1;
 return <div className={"web"+(test?" calm":"")} aria-hidden>{a!==null&&!gl&&<Web2D key={String(light)} colors={light?LIGHT:DARK} paused={test}/>}{a!==null&&gl&&<Particles key={`${light}-${a}`} particleCount={count} particleSpread={spread} speed={.08} particleColors={light?LIGHT:DARK} lightMode={light} alphaParticles particleBaseSize={small?80:95} sizeRandomness={.9} glow={light?.35:.65} twinkle={.35} connections connectionDistance={small?80:110} moveParticlesOnHover particleHoverFactor={.6} hoverEffect="repel" hoverRadius={120} clickBurst={false} opacity={light?.6:.85} paused={test} pixelRatio={Math.min(window.devicePixelRatio||1,1.5)}/>}</div>}
