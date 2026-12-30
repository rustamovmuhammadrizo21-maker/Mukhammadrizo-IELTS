"use client";
import {useEffect,useRef} from "react";
/** WebGL yo'q qurilmalar uchun oddiy zaxira: nuqtalar va ularni ulovchi chiziqlar */
export function Web2D({colors,paused}:{colors:string[];paused:boolean}){const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const c=ref.current!,x=c.getContext("2d");if(!x)return;const still=paused||matchMedia("(prefers-reduced-motion: reduce)").matches;let W=0,H=0,raf=0,last=0;
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};size();
  const n=Math.min(80,Math.max(34,Math.round(W*H/15000)));const P=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:1+Math.random()*2.4,c:colors[i%colors.length]}));
  const draw=()=>{x.clearRect(0,0,W,H);for(let i=0;i<n;i++){const a=P[i];for(let j=i+1;j<n;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.globalAlpha=(1-d/130)*.4;x.strokeStyle=a.c;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}x.globalAlpha=.75;x.fillStyle=a.c;x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill()}};
  const step=(t:number)=>{raf=requestAnimationFrame(step);if(t-last<32)return;last=t;for(const p of P){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H}draw()};draw();if(!still)raf=requestAnimationFrame(step);
  const rs=()=>{size();draw()};addEventListener("resize",rs);return()=>{cancelAnimationFrame(raf);removeEventListener("resize",rs)}},[colors,paused]);
 return <canvas ref={ref} style={{position:"absolute",inset:0,width:"100%",height:"100%"}}/>}
