import type {Item} from "@/lib/types";
const C=["var(--c1)","var(--c2)","var(--c3)"],D=["","7 5","2 5"];
export function Chart({c}:{c:NonNullable<Item["chart"]>}){const W=620,H=300,L=44,B=46,T=14;const max=Math.max(...c.series.flatMap(s=>s.v));const pw=Math.pow(10,Math.floor(Math.log10(max)));const step=[.2,.5,1,2].map(m=>m*pw).find(s=>max/s<=6)!;const top=Math.ceil(max/step)*step;
 const y=(v:number)=>T+(H-T-B)*(1-v/top),gw=(W-L-8)/c.x.length;const cx=(i:number)=>L+gw*(i+.5),bw=Math.min(38,gw*.72/c.series.length);
 return <figure className="chart"><figcaption>{c.unit}</figcaption><svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={c.series.map(s=>`${s.name}: ${c.x.map((x,i)=>`${x} ${s.v[i]}`).join(", ")}`).join("; ")}>
  {Array.from({length:Math.round(top/step)+1},(_,i)=>i*step).map(v=><g key={v}><line x1={L} x2={W-8} y1={y(v)} y2={y(v)} stroke="var(--line)"/><text x={L-8} y={y(v)+4} textAnchor="end">{+v.toFixed(2)}</text></g>)}
  {c.x.map((x,i)=><text key={x} x={cx(i)} y={H-B+20} textAnchor="middle">{x.length>12&&gw<130?x.split(" ").reduce<string[]>((a,w)=>{if(a.length&&(a[a.length-1]+" "+w).length<=11)a[a.length-1]+=" "+w;else a.push(w);return a},[]).map((w,k)=><tspan key={k} x={cx(i)} dy={k?15:0}>{w}</tspan>):x}</text>)}
  {c.series.map((s,k)=>c.type==="bar"?s.v.map((v,i)=><rect key={k+"-"+i} x={cx(i)-bw*c.series.length/2+bw*k+1} width={bw-2} y={y(v)} height={y(0)-y(v)} fill={C[k]}/>):<g key={k}><polyline points={s.v.map((v,i)=>`${cx(i)},${y(v)}`).join(" ")} fill="none" stroke={C[k]} strokeWidth="3" strokeDasharray={D[k]}/>{s.v.map((v,i)=><circle key={i} cx={cx(i)} cy={y(v)} r="4" fill={C[k]}/>)}</g>)}
 </svg><div className="legend">{c.series.map((s,k)=><span key={k}><i style={{background:C[k]}}/>{s.name}</span>)}</div></figure>}
