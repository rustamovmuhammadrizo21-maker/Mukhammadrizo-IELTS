import Link from "next/link"; import {BRAND} from "@/lib/types"; import {FOUNDER} from "@/lib/founder"; import {Logo} from "./ui";
const NOTE=`${BRAND} mustaqil loyiha. British Council, IDP va Cambridge bilan bog‘liq emas. Ballar taxminiy.`;
const links=()=>[["Reason LC",process.env.NEXT_PUBLIC_REASON_URL],["NeuroVortexEdu",process.env.NEXT_PUBLIC_NEUROVORTEX_URL]].filter((x):x is [string,string]=>!!x[1]);
/** Ichki sahifalar uchun qisqa pastki qism */
export function Footer(){return <footer className="foot"><p>{NOTE}</p><nav aria-label="Havolalar"><Link href="/#asoschi">Asoschi</Link>{links().map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav></footer>}
/** Bosh sahifaning to'liq pastki qismi */
export function BigFooter(){return <footer className="navy bigfoot"><div className="wrap"><div className="cols"><div><Logo/><p>IELTS’ga o‘zbekcha izohlar bilan mustaqil tayyorlanish uchun sayt.</p></div>
  <nav aria-label="Mashqlar"><h3>Mashqlar</h3><Link href="/mashq?bolim=listening">Listening</Link><Link href="/mashq?bolim=reading">Reading</Link><Link href="/mashq?bolim=writing">Writing</Link><Link href="/mashq?bolim=speaking">Speaking</Link></nav>
  <nav aria-label="Sayt"><h3>Sayt</h3><Link href="/mock">Full mock</Link><Link href="/maqolalar">Maqolalar</Link><Link href="/#asoschi">Asoschi</Link><Link href="/kirish">Kirish</Link></nav>
  <nav aria-label="Aloqa"><h3>Aloqa</h3><a href={FOUNDER.telegram}>Telegram</a><a href={`https://t.me/${FOUNDER.channel}`}>@{FOUNDER.channel}</a><a href={FOUNDER.portfolio}>Portfolio</a>{links().map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav></div>
  <div className="legal"><p>{NOTE}</p><p>© {new Date().getFullYear()} {BRAND}</p></div></div></footer>}
