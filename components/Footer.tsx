import {BRAND} from "@/lib/types";
export function Footer(){const r=process.env.NEXT_PUBLIC_REASON_URL,n=process.env.NEXT_PUBLIC_NEUROVORTEX_URL;return <footer className="foot"><p>{BRAND} mustaqil loyiha. IELTS egalari (British Council, IDP, Cambridge) bilan bog‘liq emas. Ballar taxminiy.</p>{(r||n)&&<nav>{r&&<a href={r}>Reason LC</a>}{n&&<a href={n}>NeuroVortexEdu</a>}</nav>}</footer>}
