import Link from "next/link"; import {BRAND} from "@/lib/types"; import {FOUNDER} from "@/lib/founder"; import {Logo} from "./ui"; import {Icon} from "./Icon";
const NOTE=`${BRAND} is an independent project. It is not connected with the British Council, IDP or Cambridge. All bands are estimates.`;
const links=()=>[["Reason LC",process.env.NEXT_PUBLIC_REASON_URL],["NeuroVortexEdu",process.env.NEXT_PUBLIC_NEUROVORTEX_URL]].filter((x):x is [string,string]=>!!x[1]);
/** Ichki sahifalar uchun qisqa pastki qism */
export function Footer(){return <footer className="foot"><p>{NOTE}</p><nav aria-label="Links"><Link href="/#founder">Founder</Link>{links().map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav></footer>}
/** Bosh sahifaning to'liq pastki qismi */
export function BigFooter({signedIn}:{signedIn:boolean}){return <footer className="night bigfoot"><div className="wrap"><div className="cols"><div><Logo/><p>IELTS practice, full mocks and articles, with explanations for Listening and Reading answers.</p><ul className="contacts"><li><a href={`https://t.me/${FOUNDER.channel}`}><Icon n="send"/>@{FOUNDER.channel}</a></li><li><a href={FOUNDER.telegram}><Icon n="send"/>@{FOUNDER.telegram.split("/").pop()}</a></li></ul><Link className="btn" href={signedIn?"/dashboard":"/signup"}>{signedIn?"Dashboard":"Get started"}<Icon n="arrow"/></Link></div>
  <nav aria-label="Practice"><h2>Practice</h2><Link href="/practice?section=listening">Listening</Link><Link href="/practice?section=reading">Reading</Link><Link href="/practice?section=writing">Writing</Link><Link href="/practice?section=speaking">Speaking</Link></nav>
  <nav aria-label="Platform"><h2>Platform</h2><Link href="/mock">Full mock</Link><Link href="/guides">Guides</Link><Link href="/articles">Articles</Link><Link href="/dashboard">Dashboard</Link>{!signedIn&&<Link href="/login">Log in</Link>}</nav>
  <nav aria-label="About"><h2>About</h2><Link href="/#founder">Founder</Link><a href={FOUNDER.portfolio}>Portfolio</a>{links().map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav></div>
  <div className="legal"><p>{NOTE}</p><p>© {new Date().getFullYear()} {BRAND}</p></div></div></footer>}
