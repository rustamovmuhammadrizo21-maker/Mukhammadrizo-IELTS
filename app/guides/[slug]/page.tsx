import Link from "next/link"; import {notFound} from "next/navigation"; import {Fragment} from "react"; import {GUIDES,type Block} from "@/content/guides"; import {GuideCheck} from "@/components/GuideCheck"; import {ParkMap} from "@/components/ParkMap"; import {Icon} from "@/components/Icon"; import {SKILL_NAME} from "@/lib/types";
type P={params:Promise<{slug:string}>}; const find=(s:string)=>GUIDES.find(g=>g.slug===s);
export async function generateMetadata({params}:P){const g=find((await params).slug);return {title:g?.title??"Guide",description:g?.lead}}
const T=({t}:{t:string})=><>{t.split("**").map((x,i)=>i%2?<strong key={i}>{x}</strong>:<Fragment key={i}>{x}</Fragment>)}</>;
function B({b,id}:{b:Block;id:string}){if(typeof b==="string")return <p><T t={b}/></p>;
 if("ul" in b)return <ul>{b.ul.map(x=><li key={x}><T t={x}/></li>)}</ul>; if("ol" in b)return <ol>{b.ol.map(x=><li key={x}><T t={x}/></li>)}</ol>;
 if("table" in b)return <div className="tw gtable"><table><thead><tr>{b.table[0].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{b.table.slice(1).map((r,i)=><tr key={i}>{r.map((x,k)=><td key={k}><T t={x}/></td>)}</tr>)}</tbody></table></div>;
 if("text" in b)return <blockquote>{b.text}</blockquote>; if("note" in b)return <p className="anote"><T t={b.note}/></p>;
 if("audio" in b)return <figure className="clip"><figcaption><b>{b.title}</b></figcaption><audio controls preload="none" src={`/audio/guide/${b.audio}.mp3`}/><details className="sub"><summary>Show transcript</summary>{b.script.map(([w,x],i)=><p key={i}><b>{w}:</b> {x}</p>)}</details></figure>;
 if("check" in b)return <GuideCheck c={b.check} id={id}/>; if("map" in b)return <ParkMap/>;
 return <p><Link className="btn ghost" href={b.go[0]}>{b.go[1]}<Icon n="arrow"/></Link></p>}
export default async function G({params}:P){const g=find((await params).slug);if(!g)notFound();const other=GUIDES.find(x=>x!==g)!;const toc=<ol>{g.sections.map(s=><li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}</ol>;
 return <><p className="eyebrow"><Link href="/guides">Guides</Link></p><div className="gwrap"><article className="panel guide"><header><h1>{g.title}</h1><p className="lead muted">{g.lead}</p><p className="meta"><span>{g.min} minutes</span><span>{g.sections.length} short sections</span></p></header>
  <details className="gtoc-m"><summary>Contents</summary>{toc}</details>
  {g.sections.map(s=><section key={s.id} id={s.id}><h2>{s.h}</h2>{s.b.map((b,i)=><B key={i} b={b} id={`${s.id}-${i}`}/>)}</section>)}
  <footer className="btns"><Link className="btn" href={`/practice?section=${g.slug}`}>Practise {SKILL_NAME[g.slug]}<Icon n="arrow"/></Link><Link className="btn ghost" href={`/guides/${other.slug}`}>{other.title}</Link></footer></article>
  <nav className="gtoc" aria-label="Contents"><h2>Contents</h2>{toc}</nav></div></>}
